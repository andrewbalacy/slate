import { DEMO_KEY, getLogs, clearLogs } from "@/lib/slateStorage";
import { DEMO_LOGS } from "@/lib/demoLogs";

export { DEMO_KEY };

export function isDemoUrl(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("demo") === "true";
}

export function seedDemoLogsIfEmpty(): void {
  if (typeof window === "undefined") return;
  if (getLogs(DEMO_KEY).length === 0) {
    localStorage.setItem(DEMO_KEY, JSON.stringify(DEMO_LOGS));
  }
}

export function exitDemo(): void {
  clearLogs(DEMO_KEY);
}
