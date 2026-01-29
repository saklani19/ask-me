import { useAtomValue } from "jotai";
import AssistantResponse from "./AssistantResponse";
import UserBubble from "./UserBubble";
import { messagesAtom, toolCallStatusAtom } from "@/store/chat-messages";

function Chat() {
  const chatMessages = useAtomValue(messagesAtom);
  const toolCallStatus = useAtomValue(toolCallStatusAtom);

  return (
    <>
      {toolCallStatus.active && (
        <AssistantResponse isLoading>
          <div className="flex items-center gap-2 text-neutral-300">
            <div className="inline-block w-4 h-4 border-2 border-neutral-400 border-t-transparent rounded-full animate-spin" />
            <span>{toolCallStatus.name === "webSearch" ? "Searching the web..." : "Processing..."}</span>
          </div>
        </AssistantResponse>
      )}
      {chatMessages.map((msg, i) => {
        if (msg.role === "user") {
          return <UserBubble key={i}>{ msg.content }</UserBubble>;
        } else if (msg.role === "assistant") {
          return <AssistantResponse key={i} isLoading={msg.isStreaming}>{ msg.content }</AssistantResponse>;
        }
      })
      }
    </>
  );
}

export default Chat;