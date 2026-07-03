"use client";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { DEMO_KEY, REAL_KEY } from "@/lib/slateStorage";
import { seedDemoLogsIfEmpty } from "@/lib/demoMode";

export function useDemoMode() {
  const searchParams = useSearchParams();
  const isDemo = searchParams.get("demo") === "true";
  const storageKey = isDemo ? DEMO_KEY : REAL_KEY;

  // Seed demo data before any page reads localStorage — effects registered
  // inside hooks run before effects declared below the hook call in the
  // same component, so storageKey is seeded before page useEffects read it.
  useEffect(() => {
    if (isDemo) seedDemoLogsIfEmpty();
  }, [isDemo]);

  return { isDemo, storageKey };
}
