import { atom } from "jotai";

type MessageObject = {
  role: string;
  content: string;
}

export const messagesAtom = atom<MessageObject[]>([]);
