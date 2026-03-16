export type DiagnosisState = "idle" | "streaming" | "complete" | "error";

export interface IntakeFormData {
  model: string;
  modelOther: string;
  goal: string;
  prompt: string;
  output: string;
  issues: string[];
  issueOther: string;
  urgency: string;
}
