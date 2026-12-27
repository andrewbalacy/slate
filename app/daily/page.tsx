"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { generateSlatePlan } from "@/lib/slateEngine";
import type { SlatePlan, CognitiveLoad, YesNo, TrainingToday, SlateInput } from "@/types/slate";
import { saveLog } from "@/lib/slateStorage";
import { useDemoMode } from "@/lib/useDemoMode";
import { useHydrated } from "@/lib/useHydrated";
import { useToast } from "@/components/shell/ToastProvider";
import { DailyExecutionForm, type DailyFormState } from "@/components/daily/DailyExecutionForm";
import { GeneratedPlan } from "@/components/daily/GeneratedPlan";

const EMPTY_FORM: DailyFormState = {
  date: "",
  day: "",
  energy: null,
  cognitiveLoad: "",
  workToday: "",
  constraint: "",
  trainingToday: "",
};

function getToday() {
  const days = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];
  const now = new Date();
  return { date: now.toISOString().slice(0, 10), day: days[now.getDay()] };
}

export default function DailyExecution() {
  // Today's date is only known in the browser, so it fills in after hydration.
  // Edits are kept separately and always win over the defaults.
  const hydrated = useHydrated();
  const today = useMemo(() => (hydrated ? getToday() : null), [hydrated]);
  const [edits, setEdits] = useState<Partial<DailyFormState>>({});
  const form: DailyFormState = { ...EMPTY_FORM, ...today, ...edits };

  const { toast } = useToast();
  const { isDemo, storageKey } = useDemoMode();
  const [plan, setPlan] = useState<SlatePlan | null>(null);
  const [lastInput, setLastInput] = useState<SlateInput | null>(null);
  const [saved, setSaved] = useState(false);

  function handleGenerate() {
    if (!form.date || !form.day || !form.energy || !form.cognitiveLoad || !form.workToday) return;
    const input: SlateInput = {
      date: form.date,
      day: form.day,
      energy: form.energy,
      cognitiveLoad: form.cognitiveLoad as CognitiveLoad,
      workToday: form.workToday as YesNo,
      constraint: form.constraint || undefined,
      trainingToday: (form.trainingToday as TrainingToday) || undefined,
    };
    const result = generateSlatePlan(input);
    setPlan(result);
    setLastInput(input);
    setSaved(false);
    toast("Plan generated.");
  }

  function handleSave() {
    if (!lastInput || !plan) return;
    saveLog(lastInput, plan, storageKey);
    setSaved(true);
    toast("Execution memory updated.");
  }

  return (
    <main className="relative min-h-screen bg-[#080808] text-white px-6 py-8 flex flex-col overflow-hidden">

      <div aria-hidden className="pointer-events-none absolute inset-0" style={{
        background: "radial-gradient(ellipse 70% 55% at 50% 20%, rgba(255,255,255,0.032) 0%, transparent 70%)",
      }} />

      <Link href={isDemo ? "/?demo=true" : "/"} className="relative z-10 text-sm font-semibold tracking-tight text-white/40 hover:text-white/70 transition-colors duration-200 w-fit">
        slate.
      </Link>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center gap-14 py-12">

        <div className="flex flex-col items-center text-center gap-3 animate-slide-up">
          <h1 className="text-3xl sm:text-[2.25rem] font-semibold tracking-[-0.02em] text-white/90">
            daily execution
          </h1>
          <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-white/22">
            system configuration
          </p>
        </div>

        <DailyExecutionForm
          form={form}
          onChange={updates => setEdits(e => ({ ...e, ...updates }))}
          onGenerate={handleGenerate}
        />

        {plan && lastInput && (
          <GeneratedPlan
            key={plan.title + plan.closingLine}
            plan={plan}
            input={lastInput}
            saved={saved}
            onSave={handleSave}
          />
        )}

        <Link href={isDemo ? "/?demo=true" : "/"} className="text-xs text-white/22 hover:text-white/50 transition-colors duration-200 tracking-wide">
          ← back
        </Link>
      </div>
    </main>
  );
}
