export const CLAUDE_MODEL = "claude-sonnet-4-20250514";
export const MAX_INPUT_CHARS = 10_000;
export const RATE_LIMIT_WINDOW_MS = 60_000;
export const RATE_LIMIT_MAX_REQUESTS = 10;
export const STREAM_MAX_DURATION = 60;

export const MODEL_OPTIONS = [
  { value: "chatgpt", label: "ChatGPT" },
  { value: "claude", label: "Claude" },
  { value: "gemini", label: "Gemini" },
  { value: "copilot", label: "Copilot" },
  { value: "other", label: "Other" },
] as const;

export const ISSUE_OPTIONS = [
  "Too vague or generic",
  "Too long / too much fluff",
  "Wrong tone (too formal, too casual, too weird)",
  "Factually wrong or made stuff up",
  "It refused or added a bunch of disclaimers",
  "It just agreed with me instead of actually helping",
  "It went in circles / kept repeating itself",
  "It gave me the wrong format (essay when I wanted a list, etc.)",
  "It's fine but not what I actually wanted",
  "I don't know, it's just... off",
  "Other",
] as const;

export const URGENCY_OPTIONS = [
  "Just curious",
  "Would be nice to fix",
  "This is blocking my work",
  "I'm about to throw my laptop",
] as const;
