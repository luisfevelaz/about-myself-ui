import { ChatMessage, SendMessageResponse } from "@/models/message";

const CHAT_ENDPOINT = "/api/chat";

export async function sendMessage(
  message: string,
  history: ChatMessage[],
  userReference: string
): Promise<SendMessageResponse> {
  const response = await fetch(CHAT_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history, userReference }),
  });

  if (!response.ok) {
    throw new Error(`Chat request failed with status ${response.status}`);
  }

  return response.json();
}
