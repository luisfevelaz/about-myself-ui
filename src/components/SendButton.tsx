import { SendIcon } from "./icons";

interface SendButtonProps {
  disabled?: boolean;
  onClick: () => void;
}

export function SendButton({ disabled, onClick }: SendButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label="Send"
      className="flex shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-blue-900 to-slate-900 p-3 text-white shadow-md transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
    >
      <SendIcon className="h-4 w-4" />
    </button>
  );
}
