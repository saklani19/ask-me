import React, { useRef } from "react";
import TextInput from "./TextInput";
import { Button } from "./ui/button";
import { messagesAtom, isStreamingAtom, toolCallStatusAtom } from "@/store/chat-messages";
import { useSetAtom, useAtom } from "jotai";
import { streamChatResponse } from "@/lib/stream-chat";

function InputBar(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const setChatMessages = useSetAtom(messagesAtom);
  const [isStreaming, setIsStreaming] = useAtom(isStreamingAtom);
  const [, setToolCallStatus] = useAtom(toolCallStatusAtom);

  async function handleSubmit() {
    const inputEl = inputRef.current;
    if (!inputEl || isStreaming) return;

    const inputVal = inputEl.value.trim();
    if (!inputVal) return;

    inputEl.value = "";

    setChatMessages((prev) => [...prev, { role: "user", content: inputVal }]);
    setChatMessages((prev) => [...prev, { role: "assistant", content: "", isStreaming: true }]);

    setIsStreaming(true);

    let currentContent = "";

    try {
      for await (const event of streamChatResponse(inputVal)) {
        switch (event.type) {
          case "text":
            currentContent += event.content || "";
            setChatMessages((prev) => {
              const updated = [...prev];
              const lastMsg = updated[updated.length - 1];
              if (lastMsg?.role === "assistant") {
                lastMsg.content = currentContent;
              }
              return updated;
            });
            break;

          case "tool_call":
            setToolCallStatus({ active: true, name: event.name });
            break;

          case "tool_result":
            setToolCallStatus({ active: false });
            break;

          case "done":
            setIsStreaming(false);
            setChatMessages((prev) => {
              const updated = [...prev];
              const lastMsg = updated[updated.length - 1];
              if (lastMsg?.role === "assistant") {
                delete lastMsg.isStreaming;
              }
              return updated;
            });
            break;

          case "error":
            setChatMessages((prev) => {
              const updated = [...prev];
              const lastMsg = updated[updated.length - 1];
              if (lastMsg?.role === "assistant") {
                lastMsg.content = event.message || "Something went wrong.";
                delete lastMsg.isStreaming;
              }
              return updated;
            });
            setIsStreaming(false);
            setToolCallStatus({ active: false });
            break;
        }
      }
    } catch (error) {
      setChatMessages((prev) => {
        const updated = [...prev];
        const lastMsg = updated[updated.length - 1];
        if (lastMsg?.role === "assistant") {
          lastMsg.content = "Connection error. Please try again.";
          delete lastMsg.isStreaming;
        }
        return updated;
      });
      setIsStreaming(false);
      setToolCallStatus({ active: false });
    }
  }

  async function handleInputKey(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key !== "Enter") return;
    e.preventDefault();
    handleSubmit();
  }

  async function handleButtonPress(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    handleSubmit();
  }
  
  return (
    <div className="bg-neutral-700 flex justify-center items-center gap-4 p-4 rounded-3xl">
      <TextInput
        className="bg-neutral-800 rounded-xl p-2 w-full outline-0"
        placeholder="AskMe anything"
        ref={inputRef}
        onKeyUp={handleInputKey}
        {...props}
      />
      <Button className="rounded-full p-2.5" onClick={handleButtonPress}>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24" 
          strokeWidth={1.5} 
          stroke="currentColor"   
          className="size-6"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
        </svg>
      </Button>
    </div>
  );
}

export default InputBar;