import { DiagnosisState } from "@/types";
import { LoadingSkeleton } from "./loading-skeleton";

interface DiagnosisDisplayProps {
  state: DiagnosisState;
  rawText: string;
  error: string;
  onReset: () => void;
}

export function DiagnosisDisplay({
  state,
  rawText,
  error,
  onReset,
}: DiagnosisDisplayProps) {
  const isStreaming = state === "streaming";

  if (error) {
    return (
      <div className="w-full max-w-3xl mx-auto space-y-6">
        <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-6 text-center">
          <p className="text-red-400">{error}</p>
        </div>
        <div className="text-center">
          <button
            onClick={onReset}
            className="text-warm-accent hover:text-warm-accent-hover transition-colors text-sm underline underline-offset-4"
          >
            Try another prompt
          </button>
        </div>
      </div>
    );
  }

  if (isStreaming && !rawText) {
    return (
      <div className="w-full max-w-3xl mx-auto">
        <LoadingSkeleton />
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6 animate-in fade-in duration-500">
      {/* Streaming diagnosis text */}
      <div className="rounded-xl border border-warm-accent/20 bg-warm-card p-6">
        <p className="text-warm-white/85 leading-relaxed whitespace-pre-wrap">
          {rawText}
          {isStreaming && (
            <span className="inline-block w-0.5 h-4 bg-warm-accent animate-pulse ml-0.5 align-text-bottom" />
          )}
        </p>
      </div>

      {/* Actions */}
      {state === "complete" && (
        <div className="flex flex-col items-center gap-4 pt-4 animate-in fade-in duration-500">
          <button
            onClick={onReset}
            className="text-warm-accent hover:text-warm-accent-hover transition-colors text-sm underline underline-offset-4"
          >
            Try another prompt
          </button>
          <p className="text-xs text-warm-muted/40">
            Still not right?{" "}
            <span className="text-warm-accent/60">Chat with us</span>
          </p>
        </div>
      )}
    </div>
  );
}
