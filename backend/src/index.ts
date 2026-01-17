import express from "express";
import cors from "cors";
import { runChat } from "./inference-loop.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("Hello");
});

app.post("/chat", async (req, res) => {
  const { message } = req.body;
  const response = await runChat(message);

  res.status(200).json({ message: response });
});

app.listen(PORT || 3001, () => {
  console.log(`server is running on port ${PORT}`);
});
