"use client";

import { useState, useEffect } from "react";
import RouteStep from "./RouteStep";
import TimingStep from "./TimingStep";
import LoadingStep from "./LoadingStep";
import ResultStep from "./ResultStep";
import { getRouteResult, RouteResult } from "@/lib/getRouteResult";
import { ROUTES } from "@/data/routes";

type Step = "route" | "timing" | "loading" | "result";

interface TravelConciergeProps {
  open?: boolean;
}

export default function TravelConcierge({ open = false }: TravelConciergeProps) {
  const [isOpen, setIsOpen] = useState(open);
  const [step, setStep] = useState<Step>("route");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [season, setSeason] = useState("");
  const [result, setResult] = useState<RouteResult | null>(null);

  // Allow parent to open the widget
  useEffect(() => {
    if (open) setIsOpen(true);
  }, [open]);

  const originCity = ROUTES.find((r) => r.origin === origin)?.originCity ?? origin;
  const destinationCity = ROUTES.find((r) => r.destination === destination)?.destinationCity ?? destination;

  useEffect(() => {
    if (step === "timing" && season) {
      const timer = setTimeout(() => setStep("loading"), 400);
      return () => clearTimeout(timer);
    }
  }, [season, step]);

  useEffect(() => {
    if (step === "loading") {
      const timer = setTimeout(() => {
        setResult(getRouteResult(origin, destination));
        setStep("result");
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [step, origin, destination]);

  return (
    <div className="mt-8 max-w-[480px] mx-auto animate-slide-up">

      {/* ── COLLAPSED: concierge widget ── */}
      {!isOpen && (
        <div
          className="rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.18)] cursor-pointer group"
          onClick={() => setIsOpen(true)}
        >
          {/* Gold accent bar */}
          <div className="h-[3px] bg-gradient-to-r from-amber-400 to-yellow-300" />

          {/* Navy body */}
          <div className="bg-[#1B2A4A] px-5 py-4 flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-amber-300 text-[13px]">🔔</span>
                <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-amber-300">
                  Concierge
                </span>
              </div>
              <p className="text-white text-[14px] font-semibold leading-snug">
                Check if your route qualifies
              </p>
              <p className="text-[#8B9BB4] text-[12px] mt-0.5">
                Personalized savings found in 30 seconds
              </p>
            </div>
            <button
              className="shrink-0 bg-amber-400 group-hover:bg-amber-300 text-[#1B2A4A] font-bold text-[13px] px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
              onClick={(e) => { e.stopPropagation(); setIsOpen(true); }}
            >
              Begin →
            </button>
          </div>
        </div>
      )}

      {/* ── EXPANDED: full concierge flow ── */}
      {isOpen && (
        <div className="rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.12)]">
          {/* Header */}
          <div className="bg-[#1B2A4A]">
            <div className="h-[3px] bg-gradient-to-r from-amber-400 to-yellow-300" />
            <div className="px-5 py-3 flex items-center gap-2">
              <span className="text-amber-300 text-[13px]">🔔</span>
              <span className="text-white text-[14px] font-semibold tracking-wide">
                Concierge
              </span>
            </div>
          </div>

          {/* Chat body */}
          <div className="bg-white px-5 py-5">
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
        </div>
      )}

    </div>
  );
}
