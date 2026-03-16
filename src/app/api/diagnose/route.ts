import { streamText } from "ai";
import { anthropic } from "@ai-sdk/anthropic";
import { SYSTEM_PROMPT } from "@/lib/system-prompt";
import {
  CLAUDE_MODEL,
  MAX_INPUT_CHARS,
  RATE_LIMIT_MAX_REQUESTS,
  RATE_LIMIT_WINDOW_MS,
} from "@/lib/constants";
import { IntakeFormData } from "@/types";

export const maxDuration = 60;

// Simple in-memory rate limiter
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = ipRequests.get(ip) ?? [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  recent.push(now);
  ipRequests.set(ip, recent);
  return false;
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return new Response(
      JSON.stringify({
        error: "Too many requests. Please wait a minute and try again.",
      }),
      { status: 429, headers: { "Content-Type": "application/json" } }
    );
  }

  let body: Partial<IntakeFormData>;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request body." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { model, modelOther, goal, prompt, output, issues, issueOther, urgency } = body;

  // Validate required fields
  if (
    !goal || typeof goal !== "string" || !goal.trim() ||
    !prompt || typeof prompt !== "string" || !prompt.trim() ||
    !output || typeof output !== "string" || !output.trim()
  ) {
    return new Response(
      JSON.stringify({ error: "Goal, prompt, and output are all required." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  if (!Array.isArray(issues) || issues.length === 0) {
    return new Response(
      JSON.stringify({ error: "Please select at least one issue." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  if (!urgency || typeof urgency !== "string" || !urgency.trim()) {
    return new Response(
      JSON.stringify({ error: "Please select an urgency level." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  if (prompt.length > MAX_INPUT_CHARS || output.length > MAX_INPUT_CHARS) {
    return new Response(
      JSON.stringify({
        error: `Each input must be under ${MAX_INPUT_CHARS.toLocaleString()} characters.`,
      }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  // Build model display name
  let modelDisplay = "Not specified";
  if (model === "other" && modelOther) {
    modelDisplay = modelOther;
  } else if (model) {
    const modelLabels: Record<string, string> = {
      chatgpt: "ChatGPT",
      claude: "Claude",
      gemini: "Gemini",
      copilot: "Copilot",
    };
    modelDisplay = modelLabels[model] ?? model;
  }

  // Build reported issues string
  const reportedIssues = issues
    .map((issue) => (issue === "Other" && issueOther ? `Other: ${issueOther}` : issue))
    .join(", ");

  const userMessage = `INTAKE TICKET
Model: ${modelDisplay}
Goal: ${goal.trim()}
User's prompt: ${prompt.trim()}
AI's output: ${output.trim()}
Reported issues: ${reportedIssues}
Urgency: ${urgency}`;

  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response(
      JSON.stringify({ error: "API key not configured. Please set ANTHROPIC_API_KEY." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  const result = streamText({
    model: anthropic(CLAUDE_MODEL),
    system: SYSTEM_PROMPT,
    prompt: userMessage,
  });

  return result.toTextStreamResponse();
}
