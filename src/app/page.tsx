"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import InputForm from "@/components/InputForm";
import ResultCard from "@/components/ResultCard";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { RoastResult } from "@/lib/types";

export default function Home() {
  const [result, setResult] = useState<RoastResult | null>(null);
  const [triggerDemo, setTriggerDemo] = useState(false);

  const handleResult = (r: RoastResult) => {
    setResult(r);
  };

  const handleReset = () => {
    setResult(null);
    setTimeout(() => {
      document.getElementById("roast-form")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleTryDemo = () => {
    setTriggerDemo(true);
    setTimeout(() => {
      document.getElementById("roast-form")?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <main className="min-h-screen bg-[#09090b]">
      <Hero onTryDemo={handleTryDemo} />
      <HowItWorks />
      <InputForm
        onResult={handleResult}
        triggerDemo={triggerDemo}
        onDemoHandled={() => setTriggerDemo(false)}
      />
      {result && <ResultCard result={result} onReset={handleReset} />}
      <FAQ />
      <Footer />
    </main>
  );
}
