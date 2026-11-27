export function Logo({ className = "h-9", light = false }: { className?: string; light?: boolean }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 42 42" className="h-9 w-9 shrink-0" aria-hidden>
        <circle cx="14" cy="16" r="9" fill="#315EFB" />
        <circle cx="28" cy="16" r="9" fill="#7657F6" fillOpacity="0.92" />
        <circle cx="21" cy="27" r="9" fill="#60A5FA" fillOpacity="0.95" />
      </svg>
      <div className="leading-tight">
        <div className={`text-[15px] font-extrabold tracking-tight ${light ? "text-white" : "text-navy"}`}>
          VentureBridge
        </div>
        <div className={`text-[10px] ${light ? "text-white/70" : "text-muted"}`}>Ideas · Capital · Business</div>
      </div>
    </div>
  );
}
