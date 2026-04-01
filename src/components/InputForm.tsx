"use client";

import { useState, useEffect } from "react";
import { RoastInput, RoastResult } from "@/lib/types";
import { DEMO_INPUT } from "@/lib/mockRoast";

interface InputFormProps {
  onResult: (result: RoastResult) => void;
  triggerDemo: boolean;
  onDemoHandled: () => void;
}

const LOADING_MESSAGES = [
  "Warming up the roasting pit...",
  "Analyzing your copywriting crimes...",
  "Consulting the sacred texts of good UX...",
  "Preparing your righteous destruction...",
  "Almost done finding every flaw...",
];

const CHAR_LIMITS = { headline: 100, subheadline: 200, cta: 60, description: 400 };

export default function InputForm({ onResult, triggerDemo, onDemoHandled }: InputFormProps) {
  const [form, setForm] = useState<RoastInput>({
    headline: "",
    subheadline: "",
    cta: "",
    description: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState(LOADING_MESSAGES[0]);
  const [error, setError] = useState<string | null>(null);

  // Handle demo trigger from parent
  useEffect(() => {
    if (triggerDemo) {
      setForm(DEMO_INPUT);
      onDemoHandled();
      setTimeout(() => {
        document.getElementById("roast-form")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [triggerDemo, onDemoHandled]);

  // Cycle loading messages
  useEffect(() => {
    if (!isLoading) return;
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % LOADING_MESSAGES.length;
      setLoadingMsg(LOADING_MESSAGES[i]);
    }, 700);
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleChange = (field: keyof RoastInput) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.headline.trim() || !form.subheadline.trim() || !form.cta.trim()) {
      setError("Please fill in the headline, subheadline, and CTA.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Server error");
      const data: RoastResult = await res.json();
      onResult(data);

      setTimeout(() => {
        document.getElementById("result-section")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemo = () => {
    setForm(DEMO_INPUT);
  };

  const handleReset = () => {
    setForm({ headline: "", subheadline: "", cta: "", description: "" });
    setError(null);
  };

  const isValid = form.headline.trim() && form.subheadline.trim() && form.cta.trim();

  return (
    <section id="roast-form" className="py-24 px-4 border-t border-zinc-900">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-orange-500 uppercase tracking-widest mb-3">
            The Roaster
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Paste your copy, brace yourself.
          </h2>
          <p className="text-zinc-400">
            Fill in what&apos;s on your landing page right now. Don&apos;t clean it up first — that defeats the point.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 sm:p-8 space-y-6"
        >
          {/* Headline */}
          <Field
            label="Headline"
            required
            hint="The big, bold first thing visitors read."
          >
            <input
              type="text"
              value={form.headline}
              onChange={handleChange("headline")}
              maxLength={CHAR_LIMITS.headline}
              placeholder="e.g. The World's First AI-Powered Productivity Suite"
              className="input-field"
              disabled={isLoading}
            />
            <CharCount current={form.headline.length} max={CHAR_LIMITS.headline} />
          </Field>

          {/* Subheadline */}
          <Field
            label="Subheadline"
            required
            hint="The sentence under your headline that explains what it is."
          >
            <input
              type="text"
              value={form.subheadline}
              onChange={handleChange("subheadline")}
              maxLength={CHAR_LIMITS.subheadline}
              placeholder="e.g. Boost your team's efficiency with cutting-edge AI technology."
              className="input-field"
              disabled={isLoading}
            />
            <CharCount current={form.subheadline.length} max={CHAR_LIMITS.subheadline} />
          </Field>

          {/* CTA */}
          <Field
            label="CTA Text"
            required
            hint="The text on your main button."
          >
            <input
              type="text"
              value={form.cta}
              onChange={handleChange("cta")}
              maxLength={CHAR_LIMITS.cta}
              placeholder="e.g. Get Started For Free"
              className="input-field"
              disabled={isLoading}
            />
            <CharCount current={form.cta.length} max={CHAR_LIMITS.cta} />
          </Field>

          {/* Description */}
          <Field
            label="Product Description"
            hint="Optional. A sentence or two about what your product does."
          >
            <textarea
              value={form.description}
              onChange={handleChange("description")}
              maxLength={CHAR_LIMITS.description}
              placeholder="e.g. ProFlow AI helps teams manage tasks, automate reporting, and collaborate in real time..."
              rows={3}
              className="input-field resize-none"
              disabled={isLoading}
            />
            <CharCount current={(form.description || "").length} max={CHAR_LIMITS.description} />
          </Field>

          {/* Error */}
          {error && (
            <p className="text-red-400 text-sm flex items-center gap-2">
              <span>⚠</span> {error}
            </p>
          )}

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              disabled={isLoading || !isValid}
              className="flex-1 py-4 px-6 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 disabled:from-zinc-700 disabled:to-zinc-700 disabled:cursor-not-allowed text-white font-bold text-base rounded-xl transition-all duration-200 shadow-lg shadow-orange-900/30 hover:shadow-orange-900/50 hover:scale-[1.01] active:scale-[0.99] disabled:shadow-none flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <LoadingDots />
                  <span className="text-sm font-medium">{loadingMsg}</span>
                </>
              ) : (
                "🔥 Roast My Page"
              )}
            </button>

            <button
              type="button"
              onClick={handleDemo}
              disabled={isLoading}
              className="sm:w-auto px-5 py-4 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 border border-zinc-700 text-zinc-300 font-semibold text-sm rounded-xl transition-all duration-200"
            >
              ✨ Demo
            </button>

            {(form.headline || form.subheadline || form.cta || form.description) && (
              <button
                type="button"
                onClick={handleReset}
                disabled={isLoading}
                className="sm:w-auto px-5 py-4 text-zinc-500 hover:text-zinc-300 font-semibold text-sm rounded-xl transition-all duration-200"
              >
                Reset
              </button>
            )}
          </div>
        </form>
      </div>

      <style jsx>{`
        .input-field {
          width: 100%;
          background: #09090b;
          border: 1px solid #3f3f46;
          border-radius: 10px;
          padding: 12px 14px;
          color: #fafafa;
          font-size: 14px;
          transition: border-color 0.15s, box-shadow 0.15s;
          outline: none;
        }
        .input-field::placeholder {
          color: #52525b;
        }
        .input-field:focus {
          border-color: #f97316;
          box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.12);
        }
        .input-field:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-zinc-300">
          {label}
          {required && <span className="text-orange-500 ml-1">*</span>}
        </label>
        {hint && <span className="text-xs text-zinc-600">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

function CharCount({ current, max }: { current: number; max: number }) {
  const pct = current / max;
  return (
    <p className={`text-xs text-right mt-1 ${pct > 0.85 ? "text-orange-500" : "text-zinc-700"}`}>
      {current}/{max}
    </p>
  );
}

function LoadingDots() {
  return (
    <span className="flex gap-1 items-center">
      <span className="bounce-dot" />
      <span className="bounce-dot" />
      <span className="bounce-dot" />
    </span>
  );
}
