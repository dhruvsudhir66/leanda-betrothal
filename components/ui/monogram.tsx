export function Monogram({ light = false }: { light?: boolean }) {
  return (
    <div
      aria-label="Leanda and Anjo"
      className={`relative flex h-14 w-14 items-center justify-center rounded-full border ${light ? "border-white/55 text-white" : "border-[var(--sage)]/60 text-[var(--sage-dark)]"}`}
    >
      <span className="font-italiana text-[22px] tracking-tight">
        L<span className="mx-0.5 text-[12px] italic">&</span>A
      </span>
      <span className="absolute -bottom-1 h-2 w-2 rotate-45 border-b border-r border-current bg-inherit" />
    </div>
  );
}
