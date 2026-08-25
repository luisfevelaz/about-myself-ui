export function RobotAvatarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="4" y="7" width="16" height="13" rx="4" fill="#0f1b3d" />
      <rect x="10" y="2" width="4" height="4" rx="2" fill="#0f1b3d" />
      <circle cx="8" cy="13" r="1.6" fill="#7ec8ff" />
      <circle cx="16" cy="13" r="1.6" fill="#7ec8ff" />
      <path
        d="M9 16.5c1.8 1.2 4.2 1.2 6 0"
        stroke="#7ec8ff"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PersonAvatarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="8.5" r="3.5" fill="white" />
      <path d="M4.5 20c1.6-4 4.4-6 7.5-6s5.9 2 7.5 6" fill="white" />
    </svg>
  );
}

export function SendIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M3 11.5L20.5 4l-6.7 17.5-3.1-6.8-6.7-2.2z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}

export function EmojiIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="9" cy="10" r="1" fill="currentColor" />
      <circle cx="15" cy="10" r="1" fill="currentColor" />
      <path
        d="M8.5 14c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
