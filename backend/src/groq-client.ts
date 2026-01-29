import Groq from "groq-sdk";
import requireEnv from "./environment-variable-check.js";
import { ApiError } from "./errors.js";

const groq = new Groq({ apiKey: requireEnv("GROQ_API_KEY") });

export default async function getChatCompletion(
  messages: Groq.Chat.ChatCompletionMessageParam[]
) {
  try {
    return await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0,
      messages,
      tools: [
        {
          type: "function",
          function: {
            name: "webSearch",
            description:
              "Search the latest and verified information and real-time data on the internet.",
            parameters: {
              type: "object",
              properties: {
                query: {
                  type: "string",
                  description: "The search query to perform the web search on.",
                },
              },
              required: ["query"],
            },
          },
        },
      ],
      tool_choice: "auto",
    });
  } catch (error) {
    throw new ApiError(
      `Groq API error: ${error instanceof Error ? error.message : "Unknown error"}`,
      "Groq",
      error instanceof Error ? { originalError: error.message } : undefined
    );
  }
}

export async function* getChatCompletionStream(
  messages: Groq.Chat.ChatCompletionMessageParam[]
): AsyncGenerator<Groq.Chat.Completions.ChatCompletionChunk, void, unknown> {
  try {
    const stream = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0,
      messages,
      tools: [
        {
          type: "function",
          function: {
            name: "webSearch",
            description:
              "Search the latest and verified information and real-time data on the internet.",
            parameters: {
              type: "object",
              properties: {
                query: {
                  type: "string",
                  description: "The search query to perform the web search on.",
                },
              },
              required: ["query"],
            },
          },
        },
      ],
      tool_choice: "auto",
      stream: true,
    });

    for await (const chunk of stream) {
      yield chunk;
    }
  } catch (error) {
    throw new ApiError(
      `Groq API error: ${error instanceof Error ? error.message : "Unknown error"}`,
      "Groq",
      error instanceof Error ? { originalError: error.message } : undefined
    );
  }
}
