"use client";

import { useState } from "react";
import { IntakeFormData } from "@/types";
import {
  MODEL_OPTIONS,
  ISSUE_OPTIONS,
  URGENCY_OPTIONS,
  MAX_INPUT_CHARS,
} from "@/lib/constants";

interface PromptInputProps {
  onSubmit: (data: IntakeFormData) => void;
  disabled?: boolean;
}

export function PromptInput({ onSubmit, disabled }: PromptInputProps) {
  const [model, setModel] = useState("");
  const [modelOther, setModelOther] = useState("");
  const [goal, setGoal] = useState("");
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState("");
  const [issues, setIssues] = useState<string[]>([]);
  const [issueOther, setIssueOther] = useState("");
  const [urgency, setUrgency] = useState("");

  const toggleIssue = (issue: string) => {
    setIssues((prev) =>
      prev.includes(issue) ? prev.filter((i) => i !== issue) : [...prev, issue]
    );
  };

  const canSubmit =
    goal.trim().length > 0 &&
    prompt.trim().length > 0 &&
    output.trim().length > 0 &&
    issues.length > 0 &&
    !(model === "other" && !modelOther.trim()) &&
    !(issues.includes("Other") && !issueOther.trim()) &&
    urgency.length > 0 &&
    !disabled;

  const handleSubmit = () => {
    if (!canSubmit) return;
    onSubmit({
      model,
      modelOther: modelOther.trim(),
      goal: goal.trim(),
      prompt: prompt.trim(),
      output: output.trim(),
      issues,
      issueOther: issueOther.trim(),
      urgency,
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && canSubmit) {
      handleSubmit();
    }
  };

  return (
    <div
      className="w-full max-w-3xl mx-auto space-y-8"
      onKeyDown={handleKeyDown}
    >
      {/* Model dropdown */}
      <div className="space-y-2">
        <label
          htmlFor="model"
          className="block text-sm font-medium text-warm-muted"
        >
          What AI are you using?
        </label>
        <select
          id="model"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          disabled={disabled}
          className="w-full rounded-xl border border-warm-border bg-warm-card px-4 py-3 text-warm-white focus:border-warm-accent/50 focus:outline-none focus:ring-1 focus:ring-warm-accent/30 transition-colors disabled:opacity-50 text-[16px]"
        >
          <option value="">Select one...</option>
          {MODEL_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {model === "other" && (
          <input
            type="text"
            value={modelOther}
            onChange={(e) => setModelOther(e.target.value)}
            placeholder="Which AI?"
            disabled={disabled}
            className="w-full rounded-xl border border-warm-border bg-warm-card px-4 py-3 text-warm-white placeholder:text-warm-muted/40 focus:border-warm-accent/50 focus:outline-none focus:ring-1 focus:ring-warm-accent/30 transition-colors disabled:opacity-50 text-[16px] mt-2"
          />
        )}
      </div>

      {/* Goal field */}
      <div className="space-y-2">
        <label
          htmlFor="goal"
          className="block text-sm font-medium text-warm-muted"
        >
          What were you trying to do?
        </label>
        <p className="text-xs text-warm-muted/50">
          In plain English, what did you want the AI to do for you?
        </p>
        <input
          id="goal"
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="e.g. Write a cold email for my design business"
          disabled={disabled}
          className="w-full rounded-xl border border-warm-border bg-warm-card px-4 py-3 text-warm-white placeholder:text-warm-muted/40 focus:border-warm-accent/50 focus:outline-none focus:ring-1 focus:ring-warm-accent/30 transition-colors disabled:opacity-50 text-[16px]"
        />
      </div>

      {/* Prompt textarea */}
      <div className="space-y-2">
        <label
          htmlFor="prompt"
          className="block text-sm font-medium text-warm-muted"
        >
          Paste what you said to it
        </label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="The actual prompt or conversation you sent..."
          maxLength={MAX_INPUT_CHARS}
          disabled={disabled}
          className="w-full h-40 resize-none rounded-xl border border-warm-border bg-warm-card p-4 text-warm-white placeholder:text-warm-muted/40 focus:border-warm-accent/50 focus:outline-none focus:ring-1 focus:ring-warm-accent/30 transition-colors disabled:opacity-50 text-[16px]"
        />
        <div className="text-right text-xs text-warm-muted/40">
          {prompt.length.toLocaleString()} / {MAX_INPUT_CHARS.toLocaleString()}
        </div>
      </div>

      {/* Output textarea */}
      <div className="space-y-2">
        <label
          htmlFor="output"
          className="block text-sm font-medium text-warm-muted"
        >
          Paste what it said back
        </label>
        <textarea
          id="output"
          value={output}
          onChange={(e) => setOutput(e.target.value)}
          placeholder="The output you got..."
          maxLength={MAX_INPUT_CHARS}
          disabled={disabled}
          className="w-full h-40 resize-none rounded-xl border border-warm-border bg-warm-card p-4 text-warm-white placeholder:text-warm-muted/40 focus:border-warm-accent/50 focus:outline-none focus:ring-1 focus:ring-warm-accent/30 transition-colors disabled:opacity-50 text-[16px]"
        />
        <div className="text-right text-xs text-warm-muted/40">
          {output.length.toLocaleString()} / {MAX_INPUT_CHARS.toLocaleString()}
        </div>
      </div>

      {/* Issue checkboxes */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-warm-muted">
          What&apos;s wrong with the output?
        </label>
        <p className="text-xs text-warm-muted/50">Pick all that apply</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {ISSUE_OPTIONS.map((issue) => (
            <label
              key={issue}
              className={`flex items-start gap-3 rounded-lg border px-4 py-3 cursor-pointer transition-colors ${
                issues.includes(issue)
                  ? "border-warm-accent/50 bg-warm-accent/5"
                  : "border-warm-border bg-warm-card hover:border-warm-border/80"
              } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <input
                type="checkbox"
                checked={issues.includes(issue)}
                onChange={() => toggleIssue(issue)}
                disabled={disabled}
                className="mt-0.5 shrink-0 accent-warm-accent"
              />
              <span className="text-sm text-warm-white/85">{issue}</span>
            </label>
          ))}
        </div>
        {issues.includes("Other") && (
          <input
            type="text"
            value={issueOther}
            onChange={(e) => setIssueOther(e.target.value)}
            placeholder="Describe what's wrong..."
            disabled={disabled}
            className="w-full rounded-xl border border-warm-border bg-warm-card px-4 py-3 text-warm-white placeholder:text-warm-muted/40 focus:border-warm-accent/50 focus:outline-none focus:ring-1 focus:ring-warm-accent/30 transition-colors disabled:opacity-50 text-[16px]"
          />
        )}
      </div>

      {/* Urgency radio buttons */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-warm-muted">
          How important is this?
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          {URGENCY_OPTIONS.map((option) => (
            <label
              key={option}
              className={`flex items-center gap-2 rounded-lg border px-4 py-3 cursor-pointer transition-colors ${
                urgency === option
                  ? "border-warm-accent/50 bg-warm-accent/5"
                  : "border-warm-border bg-warm-card hover:border-warm-border/80"
              } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <input
                type="radio"
                name="urgency"
                value={option}
                checked={urgency === option}
                onChange={() => setUrgency(option)}
                disabled={disabled}
                className="shrink-0 accent-warm-accent"
              />
              <span className="text-sm text-warm-white/85">{option}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Submit */}
      <div className="flex flex-col items-center gap-3 pt-2">
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="w-full sm:w-auto rounded-xl bg-warm-accent px-10 py-3.5 text-base font-semibold text-warm-bg transition-all duration-200 hover:bg-warm-accent-hover disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-warm-accent/20"
        >
          Diagnose this
        </button>
        <p className="text-xs text-warm-muted/30">Ctrl+Enter to submit</p>
      </div>
    </div>
  );
}
