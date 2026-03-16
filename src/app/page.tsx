"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PromptInput } from "@/components/prompt-input";
import { DiagnosisDisplay } from "@/components/diagnosis-display";
import { useDiagnosis } from "@/hooks/use-diagnosis";

export default function Home() {
  const { state, rawText, error, submit, reset } = useDiagnosis();

  const showInput = state === "idle";
  const showDiagnosis = state === "streaming" || state === "complete" || state === "error";

  return (
    <div className="flex min-h-screen flex-col items-center px-4 sm:px-6">
      <Header />

      <main className="flex-1 w-full flex flex-col items-center justify-start py-8">
        {showInput && (
          <div className="w-full animate-in fade-in duration-300">
            <PromptInput onSubmit={submit} disabled={state !== "idle"} />
          </div>
        )}

        {showDiagnosis && (
          <DiagnosisDisplay
            state={state}
            rawText={rawText}
            error={error}
            onReset={reset}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
