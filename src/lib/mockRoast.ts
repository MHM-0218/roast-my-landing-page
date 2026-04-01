import { RoastInput, RoastResult } from "./types";

const roastVariants = [
  {
    score: 23,
    roastLines: [
      "Your headline has the energy of a LinkedIn post written at 2am after one too many 'mindset' podcasts.",
      "This subheadline is technically a sentence, existentially a void — it says everything and communicates nothing.",
      "Your CTA says 'Get Started For Free.' Congrats, so does every other SaaS launched this decade, including the ones that are dead now.",
    ],
    improvements: [
      "Lead with the transformation, not the technology. 'AI-powered' is table stakes in 2024 — tell me what my life looks like after I use this.",
      "Your subheadline needs one specific, concrete number. 'Boost efficiency' is a promise a fortune cookie could make.",
      "Give your CTA a verb that implies momentum: 'Get My First Win →' or 'Fix That Now →' converts 2–3x better than 'Get Started'.",
    ],
    rewrittenHeadline: "Stop Dropping Balls. The Task Manager That Keeps Up With You.",
    rewrittenCTA: "Get Organized in 60 Seconds →",
  },
  {
    score: 31,
    roastLines: [
      "Calling your product 'revolutionary' is the copywriting equivalent of calling yourself 'humble' in a bio. Doesn't land.",
      "This headline is trying to say six things at once and succeeding at none of them. Pick one lane. Commit.",
      "Your CTA has the urgency of a government form. Were you trying? Did you want this to work?",
    ],
    improvements: [
      "Chop your headline in half. If you can't explain your value in 8 words, your reader won't try either — they'll just leave.",
      "Remove every adjective that can't be proven: 'powerful', 'easy', 'simple', 'smart'. Replace with evidence or delete them entirely.",
      "Your CTA needs to make the reader feel something. Curiosity, relief, or just the satisfaction of clicking a clearly-labeled button.",
    ],
    rewrittenHeadline: "The Only Tool Your Team Will Actually Use Twice.",
    rewrittenCTA: "See It Work in 2 Minutes (Free) →",
  },
  {
    score: 41,
    roastLines: [
      "This has the bones of a decent pitch, but someone buried it under an avalanche of adjectives. Excavate it.",
      "You said 'seamless' and 'intuitive' in the same breath. Drink some water. Those words are meaningless now.",
      "The headline reads like it was written by a committee of people who've never spoken to an actual customer.",
    ],
    improvements: [
      "Talk to one specific person, not 'teams and individuals and businesses.' The more you're for everyone, the more you're for no one.",
      "Test your copy: read it aloud to a stranger. If they nod politely but look confused, rewrite it. If they lean in, you're onto something.",
      "Add social proof immediately below the fold — a logo wall, a number, anything real. Trust is currency and your page is broke right now.",
    ],
    rewrittenHeadline: "Ship Faster. Sleep Better. Your Team Stays in Sync.",
    rewrittenCTA: "Start Your Free Team Trial →",
  },
];

function getScoreLabel(score: number): { label: string; color: string } {
  if (score <= 20) return { label: "Digital Dumpster Fire", color: "text-red-500" };
  if (score <= 40) return { label: "Hot Garbage", color: "text-orange-500" };
  if (score <= 60) return { label: "Mildly Embarrassing", color: "text-amber-500" };
  if (score <= 80) return { label: "Actually Okay", color: "text-yellow-400" };
  return { label: "Suspiciously Good", color: "text-green-400" };
}

export function generateMockRoast(input: RoastInput): RoastResult {
  // Pick variant based on input to give some variety
  const idx = (input.headline.length + input.cta.length) % roastVariants.length;
  const variant = roastVariants[idx];
  const { label, color } = getScoreLabel(variant.score);

  return {
    score: variant.score,
    scoreLabel: label,
    scoreLabelColor: color,
    roastLines: variant.roastLines,
    improvements: variant.improvements,
    rewrittenHeadline: variant.rewrittenHeadline,
    rewrittenCTA: variant.rewrittenCTA,
  };
}

export const DEMO_INPUT: RoastInput = {
  headline: "The World's First AI-Powered Productivity Suite",
  subheadline:
    "Boost your team's efficiency by leveraging cutting-edge AI technology to streamline workflows and maximize output.",
  cta: "Get Started For Free",
  description:
    "ProFlow AI helps teams of all sizes work smarter, not harder, with intelligent task management, automated reporting, and real-time collaboration tools.",
};
