import { RobotAvatarIcon } from "./icons";

export function ChatHeader() {
  return (
    <div className="relative z-10 flex items-start justify-between gap-4 rounded-t-3xl bg-blue-100 px-8 pb-6 pt-8 shadow-md">
      <div className="flex items-start gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white/80 shadow-md ring-4 ring-white/40">
          <RobotAvatarIcon className="h-9 w-9" />
        </div>
        <div>
          <h1 className="text-2xl font-serif font-bold text-slate-900 sm:text-3xl">
            Hi i&apos;m Casey, Luis&apos; best friend
          </h1>
          <p className="mt-1 text-slate-600">
            Ask me anything about him. I&apos;m here to help!
          </p>
        </div>
      </div>

      <span className="flex shrink-0 items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-sm font-medium text-slate-700 shadow-sm">
        <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
        Online
      </span>
    </div>
  );
}
