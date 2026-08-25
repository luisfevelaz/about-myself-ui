import { ReactNode, useEffect, useRef } from "react";
import { ChatMessage } from "@/models/message";
import { PersonAvatarIcon, RobotAvatarIcon } from "./icons";

function formatTime(timestamp: number) {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

const LINK_CLASSNAME = "underline underline-offset-2 hover:text-blue-700";
// Matches either a markdown link or a **bold** span, so both can be resolved
// in a single left-to-right pass over the message.
const MARKDOWN_LINK_OR_BOLD_RE =
  /\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^\s)]+)\)|\*\*(.+?)\*\*/g;
const BARE_URL_RE = /(https?:\/\/[^\s]+)/g;

function linkifyPlainText(text: string, keyPrefix: string): ReactNode[] {
  return text.split(BARE_URL_RE).map((part, i) =>
    i % 2 === 1 ? (
      <a key={`${keyPrefix}-${i}`} href={part} target="_blank" rel="noopener noreferrer" className={LINK_CLASSNAME}>
        {part}
      </a>
    ) : (
      part
    )
  );
}

function renderMessageContent(content: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let matchIndex = 0;

  MARKDOWN_LINK_OR_BOLD_RE.lastIndex = 0;
  while ((match = MARKDOWN_LINK_OR_BOLD_RE.exec(content)) !== null) {
    const [full, label, url, bold] = match;
    if (match.index > lastIndex) {
      nodes.push(...linkifyPlainText(content.slice(lastIndex, match.index), `text-${matchIndex}`));
    }
    if (url) {
      nodes.push(
        <a key={`link-${matchIndex}`} href={url} target="_blank" rel="noopener noreferrer" className={LINK_CLASSNAME}>
          {label}
        </a>
      );
    } else {
      nodes.push(<strong key={`bold-${matchIndex}`}>{bold}</strong>);
    }
    lastIndex = match.index + full.length;
    matchIndex += 1;
  }
  if (lastIndex < content.length) {
    nodes.push(...linkifyPlainText(content.slice(lastIndex), `text-${matchIndex}`));
  }

  return nodes;
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex items-end gap-3 ${isUser ? "flex-row-reverse" : ""}`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-sm ${
          isUser ? "bg-blue-800" : "bg-white ring-2 ring-blue-100"
        }`}
      >
        {isUser ? (
          <PersonAvatarIcon className="h-5 w-5" />
        ) : (
          <RobotAvatarIcon className="h-6 w-6" />
        )}
      </div>

      <div className={`flex max-w-[70%] flex-col ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`rounded-2xl px-6 py-4 text-slate-800 shadow-sm ${
            isUser
              ? "rounded-br-sm bg-slate-100"
              : "rounded-bl-sm bg-blue-50/80"
          }`}
        >
          <p className="whitespace-pre-wrap leading-relaxed">
            {renderMessageContent(message.content)}
          </p>
        </div>
        <span className="mt-1 px-1 text-xs text-slate-400">
          {formatTime(message.createdAt)}
        </span>
      </div>
    </div>
  );
}

interface MessageViewerProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

export function MessageViewer({ messages, isLoading }: MessageViewerProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Keep the newest message (or the typing indicator) in view without
  // requiring the user to scroll manually after each reply.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 space-y-6 overflow-y-auto px-8 py-6">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}

      {isLoading && (
        <div className="flex items-end gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-2 ring-blue-100">
            <RobotAvatarIcon className="h-6 w-6" />
          </div>
          <div className="rounded-2xl rounded-bl-sm bg-blue-50/80 px-5 py-3 text-slate-400 shadow-sm">
            Casey is typing…
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
