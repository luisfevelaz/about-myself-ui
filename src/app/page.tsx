"use client";

import { ChatFooter } from "@/components/ChatFooter";
import { ChatHeader } from "@/components/ChatHeader";
import { ChatInput } from "@/components/ChatInput";
import { MessageViewer } from "@/components/MessageViewer";
import { SendButton } from "@/components/SendButton";
import { useChat } from "@/hooks/useChat";
import { Analytics } from "@vercel/analytics/next"

import background from "../assets/background.png";

export default function Home() {
  const { messages, inputValue, isLoading, onInputChange, onInputKeyDown, onSend } =
    useChat();

  return (
    <div
      className="flex min-h-screen flex-1 items-center justify-center"
      style={{ background: `url("${background.src}") center/cover no-repeat` }}
    >
      <Analytics />
      <div className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white/90 shadow-2xl backdrop-blur">
        <ChatHeader />

        <MessageViewer messages={messages} isLoading={isLoading} />

        <div className="border-t border-slate-100 bg-white/60 px-8 py-4">
          <div className="flex items-center gap-3">
            <ChatInput
              value={inputValue}
              disabled={isLoading}
              onChange={onInputChange}
              onKeyDown={onInputKeyDown}
            />
            <SendButton disabled={isLoading} onClick={onSend} />
          </div>
          <ChatFooter />
        </div>
      </div>
    </div>
  );
}
