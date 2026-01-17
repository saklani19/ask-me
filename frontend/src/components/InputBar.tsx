import React, { useEffect, useRef } from "react";
import TextInput from "./TextInput";
import { Button } from "./ui/button";
import { messagesAtom } from "@/store/chat-messages";
import { useSetAtom } from "jotai";
import axios from "axios";

function InputBar(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const setChatMessages = useSetAtom(messagesAtom);
  
  async function getData(input_message: string) {
    const obj = {
      role: "assistant",
      content: ""
    }
    
    try {
      const response = await axios.post("http://localhost:3001/chat", {
        message: input_message
      });
      obj.content = response.data.message;
    } catch (err) {
      obj.content = "Something went wrong."
    }
    return obj;
  }
  
  async function handleSubmit() {
    const inputEl = inputRef.current;
    if (!inputEl) return;

    const inputVal = inputEl.value.trim();
    if (!inputVal) return;

    inputEl.value = "";
    
    setChatMessages((prev) => [...prev,
      {
        role: "user",
        content: inputVal
      }
    ]);
    
    const assistantResponse = await getData(inputVal);
    
    setChatMessages((prev) => [...prev, assistantResponse])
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