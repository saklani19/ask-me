import express from "express";
import cors from "cors";
import { runChat, runChatStream } from "./inference-loop.js";
import { errorHandler } from "./middleware/error-handler.js";
import { asyncHandler } from "./middleware/async-handler.js";
import { ValidationError } from "./errors.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).send("Hello");
});

app.post(
  "/chat",
  asyncHandler(async (req, res) => {
    const { message } = req.body;

    if (!message) {
      throw new ValidationError("Request body must contain 'message' field");
    }

    if (typeof message !== "string") {
      throw new ValidationError("Message must be a string");
    }

    const response = await runChat(message);

    res.status(200).json({ message: response });
  })
);

app.post(
  "/streamchat",
  asyncHandler(async (req, res) => {
    const { message } = req.body;

    if (!message) {
      throw new ValidationError("Request body must contain 'message' field");
    }

    if (typeof message !== "string") {
      throw new ValidationError("Message must be a string");
    }

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    try {
      const stream = runChatStream(message);

      for await (const event of stream) {
        res.write(`data: ${JSON.stringify(event)}\n\n`);
      }

      res.write("data: [DONE]\n\n");
      res.end();
    } catch (error) {
      const errorEvent = {
        type: "error",
        message: error instanceof Error ? error.message : "Unknown error",
      };
      res.write(`data: ${JSON.stringify(errorEvent)}\n\n`);
      res.end();
    }
  })
);

app.use(errorHandler);

app.listen(PORT || 3001, () => {
  console.log(`server is running on port ${PORT}`);
});
