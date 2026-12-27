"use client";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// False on the server and during hydration, true afterwards. Lets components
// read browser-only values without a setState inside an effect.
export function useHydrated(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
