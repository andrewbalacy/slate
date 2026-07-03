"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isDemoUrl, exitDemo } from "@/lib/demoMode";

export default function DemoBanner() {
  const [isDemo, setIsDemo] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsDemo(isDemoUrl());
  }, []);

  if (!isDemo) return null;

  function handleExit() {
    exitDemo();
    router.push("/");
  }

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-1 pointer-events-auto">
      <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-white/[0.10]"
        style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(12px)" }}>
        <span className="text-[9px] font-medium tracking-[0.22em] uppercase text-white/40">
          demo mode
        </span>
        <span className="w-px h-3 bg-white/[0.10]" />
        <button
          onClick={handleExit}
          className="text-[9px] font-medium tracking-[0.18em] uppercase text-white/30 hover:text-white/60 transition-colors duration-150"
        >
          exit demo
        </button>
      </div>
      <p className="text-[8px] font-mono text-white/18 tracking-wide">
        sample data only · your saved slate data is untouched
      </p>
    </div>
  );
}
