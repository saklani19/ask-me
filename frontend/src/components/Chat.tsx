import { useAtomValue } from "jotai";
import AssistantResponse from "./AssistantResponse";
import UserBubble from "./UserBubble";
import { messagesAtom } from "@/store/chat-messages";

function Chat() {
  // hard coded values for now
  // const [chatMessages, setChatMessages] = [
  //   {
  //     role: "user",
  //     message: "Hi"
  //   },
  //   {
  //     role: "user",
  //     message: "What can you do for me?"
  //   },
  //   {
  //     role: "user",
  //     message: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat."
  //   },
  //   {
  //     role: "assistant",
  //     message: "Hello I am Assistant! Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat.Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat.Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat."
  //   },
  //   {
  //     role: "user",
  //     message: "Hi"
  //   },
  //   {
  //     role: "user",
  //     message: "What can you do for me?"
  //   },
  //   {
  //     role: "user",
  //     message: "What can you do for me?"
  //   },
  //   {
  //     role: "user",
  //     message: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat."
  //   },
  //   {
  //     role: "assistant",
  //     message: "Hello I am Assistant! Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat.Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat.Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat."
  //   },
  //   {
  //     role: "user",
  //     message: "Hi"
  //   },
  //   {
  //     role: "user",
  //     message: "What can you do for me?"
  //   },
  //   {
  //     role: "user",
  //     message: "What can you do for me?"
  //   },
  //   {
  //     role: "user",
  //     message: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat."
  //   },
  //   {
  //     role: "assistant",
  //     message: "Hello I am Assistant! Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat.Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat.Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat."
  //   },
  // ];
  const chatMessages = useAtomValue(messagesAtom);
  
  return (
    <>
    {chatMessages.map((msg, i) => {
        if (msg.role === "user") {
          return <UserBubble key={i}>{ msg.content }</UserBubble>;
        } else if (msg.role === "assistant") {
          return <AssistantResponse key={i}>{ msg.content }</AssistantResponse>;
        }
      })
    }
    </>
  );
}

export default Chat;