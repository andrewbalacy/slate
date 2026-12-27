"use client";
import { useMemo, useSyncExternalStore } from "react";
import { parseLogs, readRawLogs } from "@/lib/slateStorage";
import type { SlateLog } from "@/types/logs";

const subscribe = () => () => {};

// The snapshot is the raw string, not the parsed array, so React can compare
// it by value. React rechecks it after effects run, which picks up the demo
// data that useDemoMode seeds on mount. Call this hook after useDemoMode.
export function useLogs(storageKey: string): SlateLog[] {
  const raw = useSyncExternalStore(subscribe, () => readRawLogs(storageKey), () => null);
  return useMemo(() => parseLogs(raw), [raw]);
}
