"use client";

import { useState, useEffect } from "react";
import RouteStep from "./TravelConcierge/RouteStep";
import TimingStep from "./TravelConcierge/TimingStep";
import LoadingStep from "./TravelConcierge/LoadingStep";
import ResultStep from "./TravelConcierge/ResultStep";
import { getRouteResult, RouteResult } from "@/lib/getRouteResult";
import { ROUTES } from "@/data/routes";

type Step = "route" | "timing" | "loading" | "result";

interface ConciergeWidgetProps {
  /** Increment this to imperatively open the panel (e.g. from the hero CTA) */
  openTrigger?: number;
}

export default function ConciergeWidget({ openTrigger = 0 }: ConciergeWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showNudge, setShowNudge] = useState(false);
  const [nudgeDismissed, setNudgeDismissed] = useState(false);

  // Concierge flow state (preserved across open/close)
  const [step, setStep] = useState<Step>("route");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [season, setSeason] = useState("");
  const [result, setResult] = useState<RouteResult | null>(null);

  const originCity = ROUTES.find((r) => r.origin === origin)?.originCity ?? origin;
  const destinationCity = ROUTES.find((r) => r.destination === destination)?.destinationCity ?? destination;

  // Open from hero CTA
  useEffect(() => {
    if (openTrigger > 0) setIsOpen(true);
  }, [openTrigger]);

  // Show nudge after 2s delay, auto-dismiss after 10s
  useEffect(() => {
    if (nudgeDismissed || isOpen) return;
    const show = setTimeout(() => setShowNudge(true), 2000);
    const hide = setTimeout(() => setShowNudge(false), 10000);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, [nudgeDismissed, isOpen]);

  // Hide nudge when panel opens
  useEffect(() => {
    if (isOpen) setShowNudge(false);
  }, [isOpen]);

  // Lock body scroll while panel is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Concierge step auto-advances
  useEffect(() => {
    if (step === "timing" && season) {
      const t = setTimeout(() => setStep("loading"), 400);
      return () => clearTimeout(t);
    }
  }, [season, step]);

  useEffect(() => {
    if (step === "loading") {
      const t = setTimeout(() => {
        setResult(getRouteResult(origin, destination));
        setStep("result");
      }, 1500);
      return () => clearTimeout(t);
    }
  }, [step, origin, destination]);

  function open() {
    setIsOpen(true);
    setShowNudge(false);
    setNudgeDismissed(true);
  }

  function close() {
    setIsOpen(false);
  }

  return (
    <>
      {/* ── BACKDROP ── */}
      <div
        className={`fixed inset-0 z-40 bg-black/30 transition-opacity duration-300
          ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={close}
        aria-hidden="true"
      />

      {/* ── PANEL ──
          Mobile  : slides up from bottom  (translate-y)
          Desktop : slides in from right   (translate-x) */}
      <div
        className={`fixed z-50 flex flex-col bg-white overflow-hidden
          shadow-[0_-4px_40px_rgba(0,0,0,0.18)]
          transition-transform duration-300 ease-out
          /* mobile bottom sheet */
          bottom-0 left-0 right-0 max-h-[88vh] rounded-t-2xl
          /* desktop right panel — inset-y-0 + h-screen ensures full viewport height */
          md:top-0 md:bottom-0 md:h-screen md:left-auto md:right-0 md:w-[420px] md:max-h-none md:rounded-l-2xl md:rounded-tr-none
          ${isOpen
            ? "translate-y-0 md:translate-x-0"
            : "translate-y-full md:translate-y-0 md:translate-x-full"
          }`}
        role="dialog"
        aria-modal="true"
        aria-label="Travel Concierge"
      >
        {/* Panel header */}
        <div className="shrink-0 bg-[#1B2A4A]">
          <div className="h-[3px] bg-gradient-to-r from-amber-400 to-yellow-300" />
          <div className="px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              <span className="text-white text-[15px] font-semibold tracking-wide">Concierge</span>
            </div>
            <button
              onClick={close}
              className="text-white/50 hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 text-[16px] leading-none"
              aria-label="Close concierge"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto bg-white px-5 py-5">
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

      {/* ── NUDGE BUBBLE ──
          Anchored above the floating button. Appears after 2s, auto-hides after 10s.
          Not a popup — no blocking, no modal, just a soft discoverable hint. */}
      <div
        className={`fixed bottom-[5.25rem] right-4 z-50 transition-all duration-300
          ${showNudge ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"}`}
      >
        <div className="relative bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.16)] border border-[#E8E2D9] px-4 py-3 pr-8 max-w-[210px]">
          {/* Amber accent bar */}
          <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-amber-400 to-yellow-300 rounded-t-xl" />
          {/* Dismiss */}
          <button
            onClick={() => { setShowNudge(false); setNudgeDismissed(true); }}
            className="absolute top-2 right-2 text-[#C9C0B4] hover:text-text-muted text-[11px] leading-none"
            aria-label="Dismiss"
          >
            ✕
          </button>
          <p className="text-[12px] font-medium text-text-primary leading-snug mt-0.5">
            Check if your route qualifies
          </p>
          {/* Speech bubble tail pointing down toward button */}
          <div className="absolute -bottom-[7px] right-[22px] w-3 h-3 bg-white border-r border-b border-[#E8E2D9] rotate-45" />
        </div>
      </div>

      {/* ── FLOATING BUTTON ── */}
      <div className="fixed bottom-4 right-4 z-50">
        {/* Soft pulse ring — fades when panel is open */}
        {!isOpen && (
          <span className="absolute inset-0 rounded-full bg-[#1B2A4A]/25 animate-ping-soft" />
        )}
        <button
          onClick={open}
          className="relative w-14 h-14 bg-[#1B2A4A] hover:bg-[#253A5E] rounded-full
            shadow-[0_4px_18px_rgba(0,0,0,0.28)]
            flex items-center justify-center
            transition-all duration-200 hover:scale-105 active:scale-95"
          aria-label="Open travel concierge"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
        </button>
      </div>
    </>
  );
}
