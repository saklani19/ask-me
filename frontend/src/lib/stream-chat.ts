type StreamEventType =
  | "text"
  | "tool_call"
  | "tool_result"
  | "done"
  | "error";

export type StreamEvent = {
  type: StreamEventType;
  content?: string;
  name?: string;
  args?: string;
  message?: string;
};

export async function* streamChatResponse(
  message: string
): AsyncGenerator<StreamEvent, void, unknown> {
  const response = await fetch("http://localhost:3001/streamchat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error("Response body is not readable");
  }

  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();

    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n\n");
    buffer = lines.pop() || "";

    for (const line of lines) {
      if (line.startsWith("data: [DONE]")) return;

      const match = line.match(/^data: (.+)$/);
      if (match) {
        try {
          const event = JSON.parse(match[1]) as StreamEvent;
          yield event;
        } catch (e) {
          console.error("Failed to parse SSE event:", e);
        }
      }
    }
  }
}
