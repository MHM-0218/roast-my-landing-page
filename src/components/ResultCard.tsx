"use client";

import { useState } from "react";
import { RoastResult } from "@/lib/types";

interface ResultCardProps {
  result: RoastResult;
  onReset: () => void;
}

const circumference = 2 * Math.PI * 50;

function ScoreRing({ score }: { score: number }) {
  const dashOffset = circumference * (1 - score / 100);

  const strokeColor =
    score <= 20
      ? "#ef4444"
      : score <= 40
      ? "#f97316"
      : score <= 60
      ? "#f59e0b"
      : score <= 80
      ? "#eab308"
      : "#22c55e";

  return (
    <div className="flex flex-col items-center gap-3">
      <svg viewBox="0 0 120 120" className="w-36 h-36 -rotate-90">
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
        </defs>
        {/* Track */}
        <circle cx="60" cy="60" r="50" fill="none" stroke="#27272a" strokeWidth="10" />
        {/* Progress */}
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke={strokeColor}
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          className="score-ring-progress"
        />
      </svg>
      <div className="text-center -mt-32 mb-20 pointer-events-none">
        <div className="text-5xl font-black text-white">{score}</div>
        <div className="text-zinc-500 text-sm">/100</div>
      </div>
    </div>
  );
}

export default function ResultCard({ result, onReset }: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = [
      `🔥 Landing Page Roast Score: ${result.score}/100 — "${result.scoreLabel}"`,
      "",
      "THE ROAST:",
      ...result.roastLines.map((l, i) => `${i + 1}. ${l}`),
      "",
      "HOW TO NOT SUCK:",
      ...result.improvements.map((l, i) => `${i + 1}. ${l}`),
      "",
      `✨ Rewritten Headline: ${result.rewrittenHeadline}`,
      `✨ Rewritten CTA: ${result.rewrittenCTA}`,
    ].join("\n");

    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tweetText = encodeURIComponent(
    `My landing page just scored ${result.score}/100 — "${result.scoreLabel}" 🔥\n\nGet yours roasted at roastmylandingpage.com`
  );
  const tweetUrl = `https://twitter.com/intent/tweet?text=${tweetText}`;

  return (
    <section id="result-section" className="py-16 px-4">
      <div className="max-w-2xl mx-auto space-y-5 animate-fade-in-up">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-sm font-semibold text-orange-500 uppercase tracking-widest mb-2">
            The Verdict Is In
          </p>
          <h2 className="text-3xl font-bold text-white">Your Roast Report</h2>
        </div>

        {/* Score Card */}
        <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-8 flex flex-col sm:flex-row items-center gap-8">
          <div className="relative">
            <ScoreRing score={result.score} />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-xs text-zinc-500 uppercase tracking-widest font-semibold mb-1">
              Roast Score
            </p>
            <p className={`text-3xl font-black mb-2 ${result.scoreLabelColor}`}>
              {result.scoreLabel}
            </p>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
              Your landing page copy has been analyzed, judged, and found wanting. The full breakdown is below.
            </p>
          </div>
        </div>

        {/* Roast Lines */}
        <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 sm:p-8">
          <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-5 flex items-center gap-2">
            <span>🔥</span> The Roast
          </h3>
          <div className="space-y-4">
            {result.roastLines.map((line, i) => (
              <div key={i} className="flex gap-3">
                <span className="text-orange-500 font-black text-sm mt-0.5 flex-shrink-0">
                  {i + 1}.
                </span>
                <p className="text-zinc-300 text-sm leading-relaxed">&ldquo;{line}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>

        {/* Improvements */}
        <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 sm:p-8">
          <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-5 flex items-center gap-2">
            <span>💡</span> How To Not Suck
          </h3>
          <div className="space-y-4">
            {result.improvements.map((tip, i) => (
              <div key={i} className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-green-500/15 text-green-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <p className="text-zinc-300 text-sm leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Rewrites */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <RewriteCard label="✨ Rewritten Headline" value={result.rewrittenHeadline} />
          <RewriteCard label="✨ Rewritten CTA" value={result.rewrittenCTA} cta />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={handleCopy}
            className="flex-1 py-3.5 px-5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white font-semibold text-sm rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
          >
            {copied ? (
              <>
                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy Result
              </>
            )}
          </button>

          <a
            href={tweetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3.5 px-5 bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.736-8.845L1.254 2.25H8.08l4.258 5.63 5.906-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            Tweet This
          </a>

          <button
            onClick={onReset}
            className="sm:w-auto py-3.5 px-5 text-zinc-500 hover:text-zinc-300 font-semibold text-sm rounded-xl transition-all duration-200"
          >
            Roast Again
          </button>
        </div>
      </div>
    </section>
  );
}

function RewriteCard({ label, value, cta }: { label: string; value: string; cta?: boolean }) {
  return (
    <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
      <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">{label}</p>
      <p className={`text-white font-semibold leading-snug ${cta ? "text-base" : "text-lg"}`}>
        {value}
      </p>
    </div>
  );
}
