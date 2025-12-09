import getChatCompletion from "./groq-client.js";
import webSearch from "./web-search.js";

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
  content: string | null; // model may send null
  tool_calls?: any;
};

type ToolMessage = {
  role: "tool";
  content: string; // MUST be string when sending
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
  messages.push({ role: "user", content: user_request });

  while (true) {
    const response = await getChatCompletion(messages);
    const choice = response.choices[0];

    if (!choice) {
      return "No response from the model.";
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
        const toolResult = await webSearch(JSON.parse(functionParams));
        messages.push({
          tool_call_id: tool.id,
          role: "tool",
          content: toolResult,
        });
      }
    }
  }
}
