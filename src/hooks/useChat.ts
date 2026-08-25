"use client";

import { useCallback, useRef, useState } from "react";
import { ChatMessage } from "@/models/message";
import { sendMessage } from "@/services/chatService";
import { getUserReference } from "@/lib/userReference";

// Fixed (not Date.now()) so this canned greeting renders identically on the
// server and the client — a wall-clock value here would drift between the
// two, since this module can be evaluated at very different real times on
// each side, causing a hydration mismatch and a permanently stale time.
const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hey there! I'm Casey 📷 Luis' best friend and personal assistant. What would you like to know about him?",
  createdAt: Date.UTC(2024, 0, 1, 9, 30),
};

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Holds the current user's stable identifier for the lifetime of the
  // session, and doubles as a guard against overlapping submissions so a
  // fast double Enter/click can't fire two requests and burn extra tokens.
  const userReferenceRef = useRef<string | null>(null);
  const isSendingRef = useRef(false);

  const submit = useCallback(async () => {
    const trimmed = inputValue.trim();

    // The hook must not run at all when there is nothing to send, or while
    // a previous request is still in flight.
    if (!trimmed || isSendingRef.current) return;

    if (!userReferenceRef.current) {
      userReferenceRef.current = getUserReference();
    }

    isSendingRef.current = true;
    setIsLoading(true);

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
      createdAt: Date.now(),
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setInputValue("");

    try {
      const response = await sendMessage(
        trimmed,
        nextHistory,
        userReferenceRef.current
      );

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response.message,
        createdAt: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const errorMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "Something went wrong reaching Casey. Please try again.",
        createdAt: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      isSendingRef.current = false;
    }
  }, [inputValue, messages]);

  const handleInputChange = useCallback((value: string) => {
    setInputValue(value);
  }, []);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Enter") {
        event.preventDefault();
        submit();
      }
    },
    [submit]
  );

  return {
    messages,
    inputValue,
    isLoading,
    onInputChange: handleInputChange,
    onInputKeyDown: handleKeyDown,
    onSend: submit,
  };
}
