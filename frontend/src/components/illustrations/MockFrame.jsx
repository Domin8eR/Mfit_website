export default function MockFrame({ children, className = "", label, dark = false }) {
  return (
    <div
      className={`relative border overflow-hidden ${
        dark ? "bg-ink border-zinc-800" : "bg-white border-zinc-200"
      } ${className}`}
    >
      <div
        className={`flex items-center justify-between px-4 py-3 border-b ${
          dark ? "border-zinc-800 bg-zinc-900/60" : "border-zinc-200 bg-zinc-50"
        }`}
      >
        <div className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${dark ? "bg-zinc-700" : "bg-zinc-300"}`} />
          <span className={`w-2 h-2 rounded-full ${dark ? "bg-zinc-700" : "bg-zinc-300"}`} />
          <span className={`w-2 h-2 rounded-full ${dark ? "bg-zinc-700" : "bg-zinc-300"}`} />
        </div>
        {label && (
          <span className={`text-[10px] font-mono uppercase tracking-wider ${dark ? "text-zinc-500" : "text-zinc-400"}`}>
            {label}
          </span>
        )}
      </div>
      <div className="p-6 sm:p-8">{children}</div>
    </div>
  );
}
