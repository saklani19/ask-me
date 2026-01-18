import { atomWithStorage } from "jotai/utils";

type MessageObject = {
  role: string;
  content: string;
};

export const messagesAtom = atomWithStorage<MessageObject[]>("chat-messages", []);
