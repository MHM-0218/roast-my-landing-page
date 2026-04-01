const steps = [
  {
    number: "01",
    emoji: "📋",
    title: "Paste Your Copy",
    description:
      "Drop in your headline, subheadline, CTA, and an optional product description. The more honest you are, the more useful the roast.",
  },
  {
    number: "02",
    emoji: "🔥",
    title: "Get Roasted",
    description:
      "Our AI channels the spirit of a no-BS copywriter who's had three coffees and zero patience. Expect funny, honest, and slightly painful feedback.",
  },
  {
    number: "03",
    emoji: "🚀",
    title: "Actually Improve",
    description:
      "Get a roast score, 3 improvement tips, a rewritten headline, and a better CTA. Go from embarrassing to converting.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 px-4 border-t border-zinc-900">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-orange-500 uppercase tracking-widest mb-3">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Three steps from cringe to converting
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors duration-200 group"
            >
              <div className="absolute top-6 right-6 text-5xl font-black text-zinc-800 group-hover:text-zinc-700 transition-colors select-none">
                {step.number}
              </div>
              <div className="text-4xl mb-4">{step.emoji}</div>
              <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
