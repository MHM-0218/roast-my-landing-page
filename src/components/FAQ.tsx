"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Is this actually useful or just a gimmick?",
    a: "Both. The roast is real — it's based on proven copywriting principles about clarity, specificity, and emotional resonance. The sarcasm is just to make the medicine go down easier. Most people rewrite their headline within 10 minutes of getting their result.",
  },
  {
    q: "What makes a landing page score high vs. low?",
    a: "High-scoring pages are specific (concrete numbers, outcomes), empathetic (talk to one person's real problem), and clear (no jargon, no vague adjectives). Low-scoring pages use words like 'revolutionary', 'seamless', and 'powerful' without proving any of it.",
  },
  {
    q: "Will this work for my SaaS / agency / e-commerce / newsletter?",
    a: "Yes. Good copy follows the same rules regardless of industry: lead with the outcome, be specific, make the next step obvious. Bad copy looks remarkably similar across every niche.",
  },
  {
    q: "Is my data stored anywhere?",
    a: "No. Your input is used only to generate the roast and is never stored, logged, or used for training. Once you close the tab, it's gone.",
  },
  {
    q: "How do I add real AI later?",
    a: "See the README. The mock response lives in src/lib/mockRoast.ts and the API route is at src/app/api/roast/route.ts. Drop in your OpenAI or Anthropic call and you're live.",
  },
  {
    q: "My roast was too savage. Can I appeal?",
    a: "No. But you can rewrite your headline, paste it again, and see if the score improves. That's kind of the point.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-zinc-800 last:border-none">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
      >
        <span className="text-white font-medium group-hover:text-orange-400 transition-colors duration-150">
          {q}
        </span>
        <span className={`text-zinc-500 transition-transform duration-200 flex-shrink-0 ${open ? "rotate-45" : ""}`}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>
      {open && (
        <p className="pb-5 text-zinc-400 text-sm leading-relaxed animate-fade-in">{a}</p>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="py-24 px-4 border-t border-zinc-900">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-orange-500 uppercase tracking-widest mb-3">FAQ</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Good questions.</h2>
        </div>
        <div className="rounded-2xl bg-zinc-900 border border-zinc-800 px-6 sm:px-8">
          {faqs.map((item) => (
            <FAQItem key={item.q} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
