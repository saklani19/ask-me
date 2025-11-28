import AssistantResponse from "./AssistantResponse";
import UserBubble from "./UserBubble";

function Chat() {
  // hard coded values for now
  const chat_messages = [
    {
      role: "user",
      message: "Hi"
    },
    {
      role: "user",
      message: "What can you do for me?"
    },
    {
      role: "user",
      message: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat."
    },
    {
      role: "assistant",
      message: "Hello I am Assistant! Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat.Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat.Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat."
    },
    {
      role: "user",
      message: "Hi"
    },
    {
      role: "user",
      message: "What can you do for me?"
    },
    {
      role: "user",
      message: "What can you do for me?"
    },
    {
      role: "user",
      message: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat."
    },
    {
      role: "assistant",
      message: "Hello I am Assistant! Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat.Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat.Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat."
    },
    {
      role: "user",
      message: "Hi"
    },
    {
      role: "user",
      message: "What can you do for me?"
    },
    {
      role: "user",
      message: "What can you do for me?"
    },
    {
      role: "user",
      message: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat."
    },
    {
      role: "assistant",
      message: "Hello I am Assistant! Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat.Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat.Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, eos officiis. Soluta ipsa et nam cumque, praesentium exercitationem modi in, accusantium pariatur deserunt iure sunt, assumenda quae deleniti? Sunt, repellat."
    },
  ];
  
  return (
    <>
    {chat_messages.map((msg, i) => {
        if (msg.role === "user") {
          return <UserBubble key={i}>{ msg.message }</UserBubble>;
        } else if (msg.role === "assistant") {
          return <AssistantResponse key={i}>{ msg.message }</AssistantResponse>;
        }
      })
    }
    </>
  );
}

export default Chat;