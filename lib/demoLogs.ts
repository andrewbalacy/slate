import type { SlateLog } from "@/types/logs";

const BASE = new Date("2026-07-03T07:30:00").getTime();
const DAY = 86_400_000;

export const DEMO_LOGS: SlateLog[] = [
  {
    id: "demo-0",
    timestamp: BASE,
    input: {
      date: "2026-07-03",
      day: "thursday",
      energy: 9.0,
      cognitiveLoad: "low",
      workToday: "yes",
      trainingToday: "yes",
    },
    plan: {
      title: "slate.",
      blocks: [
        "7:15–7:40 → python (25 min)",
        "7:50–8:15 → short aerobic (20–25 min)",
      ],
      closingLine: "Execute clean. Stop at 8:30. Sleep 12:15.",
    },
  },
  {
    id: "demo-1",
    timestamp: BASE - DAY,
    input: {
      date: "2026-07-02",
      day: "wednesday",
      energy: 7.5,
      cognitiveLoad: "medium",
      workToday: "yes",
      trainingToday: "auto",
    },
    plan: {
      title: "slate.",
      blocks: [
        "7:15–7:40 → python (25 min)",
        "7:50–8:15 → short aerobic (20–25 min)",
      ],
      closingLine: "Execute clean. Stop at 8:30. Sleep 12:15.",
    },
  },
  {
    id: "demo-2",
    timestamp: BASE - 2 * DAY,
    input: {
      date: "2026-07-01",
      day: "tuesday",
      energy: 8.4,
      cognitiveLoad: "medium",
      workToday: "yes",
      trainingToday: "yes",
    },
    plan: {
      title: "slate.",
      blocks: [
        "7:15–7:40 → python (25 min)",
        "7:50–8:15 → short aerobic (20–25 min)",
      ],
      closingLine: "Execute clean. Stop at 8:30. Sleep 12:15.",
    },
  },
  {
    id: "demo-3",
    timestamp: BASE - 3 * DAY,
    input: {
      date: "2026-06-30",
      day: "monday",
      energy: 7.1,
      cognitiveLoad: "high",
      workToday: "yes",
      trainingToday: "no",
      constraint: "deadline pressure",
    },
    plan: {
      title: "slate.",
      blocks: ["7:15–7:40 → python (25 min)"],
      closingLine: "Minimum only. Protect energy. Sleep 12:15.",
    },
  },
  {
    id: "demo-4",
    timestamp: BASE - 4 * DAY,
    input: {
      date: "2026-06-29",
      day: "sunday",
      energy: 6.8,
      cognitiveLoad: "low",
      workToday: "no",
      trainingToday: "auto",
      constraint: "poor sleep",
    },
    plan: {
      title: "slate.",
      blocks: [
        "1:30–3:30 PM → movement (30–40 min)",
        "Later → python (25 min)",
        "+ 10 min financial review",
      ],
      closingLine: "Front-load leverage. Free after.",
    },
  },
  {
    id: "demo-5",
    timestamp: BASE - 5 * DAY,
    input: {
      date: "2026-06-28",
      day: "saturday",
      energy: 7.9,
      cognitiveLoad: "low",
      workToday: "no",
      trainingToday: "yes",
    },
    plan: {
      title: "slate.",
      blocks: [
        "1:30–3:30 PM → movement (30–40 min)",
        "Later → python (25 min)",
        "+ 10–20 min admin",
      ],
      closingLine: "Front-load leverage. Free after.",
    },
  },
  {
    id: "demo-6",
    timestamp: BASE - 6 * DAY,
    input: {
      date: "2026-06-27",
      day: "friday",
      energy: 7.2,
      cognitiveLoad: "medium",
      workToday: "yes",
      trainingToday: "auto",
    },
    plan: {
      title: "slate.",
      blocks: [
        "7:15–7:40 → python (25 min)",
        "7:50–8:15 → short aerobic (20–25 min)",
      ],
      closingLine: "Execute clean. Stop at 8:30. Sleep 12:15.",
    },
  },
  {
    id: "demo-7",
    timestamp: BASE - 7 * DAY,
    input: {
      date: "2026-06-26",
      day: "thursday",
      energy: 6.4,
      cognitiveLoad: "high",
      workToday: "yes",
      trainingToday: "no",
      constraint: "deadline pressure",
    },
    plan: {
      title: "slate.",
      blocks: ["7:15–7:40 → python (25 min)"],
      closingLine: "Minimum only. Protect energy. Sleep 12:15.",
    },
  },
];
