"use client";

interface HeroProps {
  onTryDemo: () => void;
}

export default function Hero({ onTryDemo }: HeroProps) {
  const scrollToForm = () => {
    document.getElementById("roast-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden dot-grid px-4">
      {/* Gradient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-orange-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/80 text-sm text-zinc-400 mb-8 backdrop-blur-sm animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse-slow" />
          1,337 landing pages roasted this week
        </div>

        {/* Main headline */}
        <h1 className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tight leading-none mb-6 animate-fade-in-up">
          <span className="gradient-text">Roast My</span>
          <br />
          <span className="text-white">Landing Page</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          Paste your headline, subheadline, and CTA. Get a{" "}
          <span className="text-white font-medium">witty, savage, and genuinely useful</span>{" "}
          AI critique of your copy — in seconds.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <button
            onClick={scrollToForm}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white font-bold text-base rounded-xl transition-all duration-200 shadow-lg shadow-orange-900/40 hover:shadow-orange-900/60 hover:scale-[1.02] active:scale-[0.98]"
          >
            🔥 Roast My Page
          </button>
          <button
            onClick={onTryDemo}
            className="w-full sm:w-auto px-8 py-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-600 text-white font-semibold text-base rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            ✨ Try Demo
          </button>
        </div>

        {/* Social proof */}
        <p className="mt-10 text-zinc-600 text-sm animate-fade-in" style={{ animationDelay: "0.4s" }}>
          No sign-up. No payment. Just pain and growth.
        </p>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600 text-xs animate-bounce">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
