export type MessageRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: number;
}

export interface SendMessageRequest {
  message: string;
  history: ChatMessage[];
}

export interface SendMessageResponse {
  message: string;
}
