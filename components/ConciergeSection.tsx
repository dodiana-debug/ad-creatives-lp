"use client";

import { useState, useEffect } from "react";
import RouteStep from "./TravelConcierge/RouteStep";
import TimingStep from "./TravelConcierge/TimingStep";
import LoadingStep from "./TravelConcierge/LoadingStep";
import ResultStep from "./TravelConcierge/ResultStep";
import { getRouteResult, RouteResult } from "@/lib/getRouteResult";
import { ROUTES } from "@/data/routes";

type Step = "route" | "timing" | "loading" | "result";

export default function ConciergeSection() {
  const [step, setStep]               = useState<Step>("route");
  const [origin, setOrigin]           = useState("");
  const [destination, setDestination] = useState("");
  const [season, setSeason]           = useState("");
  const [result, setResult]           = useState<RouteResult | null>(null);

  const originCity      = ROUTES.find((r) => r.origin === origin)?.originCity ?? origin;
  const destinationCity = ROUTES.find((r) => r.destination === destination)?.destinationCity ?? destination;

  // Auto-advance timing → loading
  useEffect(() => {
    if (step === "timing" && season) {
      const t = setTimeout(() => setStep("loading"), 400);
      return () => clearTimeout(t);
    }
  }, [season, step]);

  // Auto-advance loading → result
  useEffect(() => {
    if (step === "loading") {
      const t = setTimeout(() => {
        setResult(getRouteResult(origin, destination));
        setStep("result");
      }, 1500);
      return () => clearTimeout(t);
    }
  }, [step, origin, destination]);

  return (
    <section className="w-full bg-cream py-20 border-t border-dashed border-[#D4CEC6]">
      <div className="max-w-[1200px] mx-auto px-5 flex flex-col items-center text-center">

        {/* Section header */}
        <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-text-muted opacity-70 mb-4">
          Try it now
        </p>
        <h2 className="text-[42px] sm:text-[52px] font-bold text-text-primary leading-tight mb-4">
          What would you pay<br />on your route?
        </h2>
        <p className="text-[17px] text-text-muted leading-relaxed max-w-[540px] mb-10">
          Pick your route and we&apos;ll show you the coupon codes
          Capital One Shopping has available right now.
        </p>

        {/* Inline concierge card */}
        <div className="w-full max-w-[560px] bg-white rounded-2xl shadow-lg border border-[#E8E2D9] overflow-hidden">

          {/* Card header bar */}
          <div className="bg-[#1B2A4A]">
            <div className="h-[3px] bg-gradient-to-r from-amber-400 to-yellow-300" />
            <div className="px-5 py-3.5 flex items-center gap-2">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              <span className="text-white text-[14px] font-semibold tracking-wide">Route Concierge</span>

              {/* Progress dots */}
              <div className="ml-auto flex items-center gap-1.5">
                {(["route", "timing", "loading", "result"] as Step[]).map((s, i) => (
                  <span
                    key={s}
                    className={`block w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      s === step
                        ? "bg-amber-400 scale-125"
                        : i < (["route","timing","loading","result"] as Step[]).indexOf(step)
                        ? "bg-white/60"
                        : "bg-white/20"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Step content */}
          <div className="px-5 py-5 text-left">
            {step === "route" && (
              <RouteStep
                origin={origin}
                destination={destination}
                onOriginChange={setOrigin}
                onDestinationChange={setDestination}
                onNext={() => setStep("timing")}
              />
            )}
            {step === "timing" && (
              <TimingStep
                selected={season}
                onSelect={setSeason}
                originCity={originCity}
                destinationCity={destinationCity}
              />
            )}
            {step === "loading" && <LoadingStep />}
            {step === "result" && result && (
              <ResultStep result={result} season={season} />
            )}
          </div>

          {/* Start over — only on result */}
          {step === "result" && (
            <div className="px-5 pb-5 pt-0">
              <button
                onClick={() => {
                  setStep("route");
                  setOrigin("");
                  setDestination("");
                  setSeason("");
                  setResult(null);
                }}
                className="text-[12px] text-text-muted hover:text-text-primary transition-colors underline decoration-dotted underline-offset-2"
              >
                Check another route
              </button>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
