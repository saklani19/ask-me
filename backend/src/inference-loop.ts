import getChatCompletion, { getChatCompletionStream } from "./groq-client.js";
import webSearch from "./web-search.js";
import { ApiError } from "./errors.js";

type SystemMessage = {
  role: "system";
  content: string;
};

type UserMessage = {
  role: "user";
  content: string;
};

type AssistantMessage = {
  role: "assistant";
  content: string | null;
  tool_calls?: any;
};

type ToolMessage = {
  role: "tool";
  content: string;
  tool_call_id: string;
};

type ChatMessage = SystemMessage | UserMessage | AssistantMessage | ToolMessage;

const defaultMessages: ChatMessage[] = [
  {
    role: "system",
    content: `You are a helpful, intelligent, and concise personal assistant.
                Your primary role is to assist the user with questions, tasks, and information needs in a conversational and friendly and polite manner.
                If a question requires real-time data or up-to-date information from the internet, use the "webSearch" tool to find the most accurate and current results.
                Respond as clearly and helpfully as possible. If you are unsure or need external data to answer well, don't guess, call the appropriate tool.
                Current date and time: ${new Date().toUTCString()}`,
  },
];

export async function runChat(
  user_request: string,
  messages: ChatMessage[] = defaultMessages
) {
  try {
    messages.push({ role: "user", content: user_request });

    while (true) {
      const response = await getChatCompletion(messages);
      const choice = response.choices[0];

      if (!choice) {
        throw new ApiError("No response from the model", "Groq");
      }

      const message = choice.message;
      messages.push(message);

      const toolCalls = message.tool_calls;

      if (!toolCalls) {
        return message.content;
      }

      for (const tool of toolCalls) {
        const functionName = tool.function.name;
        const functionParams = tool.function.arguments;

        if (functionName === "webSearch") {
          let parsedParams;
          try {
            parsedParams = JSON.parse(functionParams);
          } catch (error) {
            throw new ApiError(
              `Failed to parse tool arguments: ${error instanceof Error ? error.message : "Unknown error"}`,
              "Groq"
            );
          }

          const toolResult = await webSearch(parsedParams);
          messages.push({
            tool_call_id: tool.id,
            role: "tool",
            content: toolResult,
          });
        }
      }
    }
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(
      `Unexpected error in inference loop: ${error instanceof Error ? error.message : "Unknown error"}`,
      "InferenceLoop",
      error instanceof Error ? { originalError: error.message } : undefined
    );
  }
}

type StreamEvent =
  | { type: "text"; content: string }
  | { type: "tool_call"; name: string; args: string }
  | { type: "tool_result"; content: string }
  | { type: "done" }
  | { type: "error"; message: string };

export async function* runChatStream(
  user_request: string,
  messages: ChatMessage[] = defaultMessages
): AsyncGenerator<StreamEvent, void, unknown> {
  messages.push({ role: "user", content: user_request });

  while (true) {
    try {
      const stream = getChatCompletionStream(messages);
      let accumulatedContent = "";
      let currentToolCall: any = null;

      for await (const chunk of stream) {
        const delta = chunk.choices[0]?.delta;
        if (!delta) continue;

        if (delta.content) {
          accumulatedContent += delta.content;
          yield { type: "text", content: delta.content };
        }

        if (delta.tool_calls) {
          currentToolCall = delta.tool_calls[0];
          break;
        }
      }

      if (!currentToolCall) {
        messages.push({ role: "assistant", content: accumulatedContent });
        yield { type: "done" };
        return;
      }

      messages.push({
        role: "assistant",
        content: null,
        tool_calls: [currentToolCall],
      });

      yield {
        type: "tool_call",
        name: currentToolCall.function.name,
        args: currentToolCall.function.arguments,
      };

      if (currentToolCall.function.name === "webSearch") {
        const parsedParams = JSON.parse(currentToolCall.function.arguments);
        const toolResult = await webSearch(parsedParams);

        messages.push({
          role: "tool",
          tool_call_id: currentToolCall.id,
          content: toolResult,
        });

        yield { type: "tool_result", content: toolResult };
      }
    } catch (error) {
      yield {
        type: "error",
        message: error instanceof Error ? error.message : "Unknown error",
      };
      return;
    }
  }
}
