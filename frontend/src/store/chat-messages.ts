import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

type MessageObject = {
  role: string;
  content: string;
  isStreaming?: boolean;
};

export const messagesAtom = atomWithStorage<MessageObject[]>("chat-messages", []);
export const isStreamingAtom = atom(false);
export const toolCallStatusAtom = atom<{ active: boolean; name?: string }>({ active: false });
