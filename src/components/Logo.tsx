export function Logo({ className = "h-14 sm:h-16", light = false }: { className?: string; light?: boolean }) {
  return (
    <div
      className={`inline-flex items-center ${
        light ? "rounded-xl bg-white px-3 py-2 shadow-xs" : ""
      }`}
    >
      <img
        src="/logo.jpg"
        alt="VentureBridge — Pitch, Connect, Grow"
        className={`${className} w-auto object-contain select-none`}
      />
    </div>
  );
}
