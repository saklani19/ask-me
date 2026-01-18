import express from "express";
import cors from "cors";
import { runChat } from "./inference-loop.js";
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

app.use(errorHandler);

app.listen(PORT || 3001, () => {
  console.log(`server is running on port ${PORT}`);
});
