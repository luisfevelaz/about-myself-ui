import { ShieldIcon } from "./icons";

export function ChatFooter() {
  return (
    <div className="flex items-center justify-center gap-2 pb-4 pt-3 text-xs text-slate-500">
      <ShieldIcon className="h-4 w-4" />
      Your questions are private and secure.
    </div>
  );
}
