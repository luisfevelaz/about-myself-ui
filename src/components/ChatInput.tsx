
interface ChatInputProps {
  value: string;
  disabled?: boolean;
  onChange: (value: string) => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
}

export function ChatInput({
  value,
  disabled,
  onChange,
  onKeyDown,
}: ChatInputProps) {
  return (
    <div className="flex flex-1 items-center gap-3 rounded-full bg-white px-3 py-2 shadow-sm ring-1 ring-slate-200">
      <input
        type="text"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={onKeyDown}
        placeholder="Ask me anything about Luis..."
        className="w-full bg-transparent text-slate-700 placeholder:text-slate-400 focus:outline-none disabled:opacity-60"
      />
    </div>
  );
}
