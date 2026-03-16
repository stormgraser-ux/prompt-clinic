"use client";

import { useState, useCallback, useRef } from "react";
import { DiagnosisState, IntakeFormData } from "@/types";

export function useDiagnosis() {
  const [state, setState] = useState<DiagnosisState>("idle");
  const [rawText, setRawText] = useState("");
  const [error, setError] = useState<string>("");
  const abortRef = useRef<AbortController | null>(null);

  const submit = useCallback(async (formData: IntakeFormData) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setState("streaming");
    setError("");
    setRawText("");

    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        signal: controller.signal,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({ error: "Something went wrong." }));
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error("No response stream available.");

      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        accumulated += decoder.decode(value, { stream: true });
        setRawText(accumulated);
      }

      accumulated += decoder.decode();
      setRawText(accumulated);

      if (!accumulated.trim()) {
        throw new Error("No diagnosis received. Please try again.");
      }

      setState("complete");
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }, []);

  const abort = useCallback(() => {
    abortRef.current?.abort();
    setState("idle");
  }, []);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setState("idle");
    setError("");
    setRawText("");
  }, []);

  return { state, rawText, error, submit, abort, reset };
}
