"use client";

export function SegmentedControl<T extends string>({
  id, options, value, onChange,
}: {
  id: string;
  options: { label: string; value: T }[];
  value: T | "";
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-labelledby={id} className="flex rounded-lg border border-white/[0.09] overflow-hidden">
      {options.map((opt, i) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={active}
            className={`flex-1 py-2.5 text-sm font-medium tracking-wide transition-all duration-150 ${
              !active ? "text-white/[0.28] hover:text-white/[0.48] hover:bg-white/[0.04] active:bg-white/[0.02]" : ""
            }`}
            style={{
              background: active
                ? "linear-gradient(160deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.06) 100%)"
                : undefined,
              color: active ? "rgba(255,255,255,0.88)" : undefined,
              borderRight: i < options.length - 1 ? "1px solid rgba(255,255,255,0.09)" : "none",
              boxShadow: active ? "0 1px 0 rgba(255,255,255,0.06) inset" : undefined,
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
