import type { SlateInput, SlatePlan } from "@/types/slate";
import type { SlateLog } from "@/types/logs";

export const REAL_KEY = "slate_logs";
export const DEMO_KEY = "slate-demo-logs";

export function readRawLogs(key = REAL_KEY): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function parseLogs(raw: string | null): SlateLog[] {
  try {
    return JSON.parse(raw ?? "[]") as SlateLog[];
  } catch {
    return [];
  }
}

export function getLogs(key = REAL_KEY): SlateLog[] {
  return parseLogs(readRawLogs(key));
}

function writeLogs(logs: SlateLog[], key: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(logs));
}

export function saveLog(input: SlateInput, plan: SlatePlan, key = REAL_KEY): void {
  const entry: SlateLog = {
    id: crypto.randomUUID(),
    timestamp: Date.now(),
    input,
    plan,
  };
  writeLogs([entry, ...getLogs(key)], key);
}

export function deleteLog(id: string, key = REAL_KEY): void {
  writeLogs(getLogs(key).filter((l) => l.id !== id), key);
}

export function clearLogs(key = REAL_KEY): void {
  writeLogs([], key);
}

export function exportLogs(key = REAL_KEY): string {
  return JSON.stringify(getLogs(key), null, 2);
}

export function importLogs(json: string, key = REAL_KEY): void {
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    throw new Error("Invalid JSON.");
  }
  if (!Array.isArray(parsed)) throw new Error("Expected an array.");
  for (const entry of parsed) {
    if (
      typeof entry !== "object" || entry === null ||
      typeof entry.id !== "string" ||
      typeof entry.timestamp !== "number" ||
      typeof entry.input !== "object" || entry.input === null ||
      typeof entry.plan !== "object" || entry.plan === null
    ) {
      throw new Error("Invalid log entry shape.");
    }
  }
  writeLogs(parsed as SlateLog[], key);
}
