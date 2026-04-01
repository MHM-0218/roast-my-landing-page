export interface RoastInput {
  headline: string;
  subheadline: string;
  cta: string;
  description?: string;
}

export interface RoastResult {
  score: number;
  scoreLabel: string;
  scoreLabelColor: string;
  roastLines: string[];
  improvements: string[];
  rewrittenHeadline: string;
  rewrittenCTA: string;
}
