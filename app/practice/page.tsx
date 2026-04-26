"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Link from "next/link";

type Phase = "inhale" | "hold" | "exhale";
type BreathingMode = "calm" | "focus" | "sleep";

interface ModeConfig {
  name: string;
  description: string;
  durations: Record<Phase, number>;
}

const MODES: Record<BreathingMode, ModeConfig> = {
  calm: {
    name: "Calm",
    description: "Inhale 4s · Hold 4s · Exhale 6s",
    durations: { inhale: 4, hold: 4, exhale: 6 },
  },
  focus: {
    name: "Focus",
    description: "Inhale 4s · Hold 2s · Exhale 4s",
    durations: { inhale: 4, hold: 2, exhale: 4 },
  },
  sleep: {
    name: "Sleep",
    description: "Inhale 4s · Hold 7s · Exhale 8s",
    durations: { inhale: 4, hold: 7, exhale: 8 },
  },
};

export default function Practice() {
  const [isMounted, setIsMounted] = useState(false);
  const [selectedMode, setSelectedMode] = useState<BreathingMode>("calm");
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<Phase>("inhale");
  const [count, setCount] = useState(MODES.calm.durations.inhale);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [cycles, setCycles] = useState(0);

  const phaseRef = useRef<Phase>("inhale");
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setIsMounted(true);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const currentDurations = useMemo(() => MODES[selectedMode].durations, [selectedMode]);

  const getNextPhase = useCallback((currentPhase: Phase): Phase => {
    if (currentPhase === "inhale") return "hold";
    if (currentPhase === "hold") return "exhale";
    return "inhale";
  }, []);

  const transitionDuration = useMemo(() => currentDurations[phase] * 1000, [currentDurations, phase]);

  const startSession = useCallback(() => {
    setIsActive(true);
    setPhase("inhale");
    phaseRef.current = "inhale";
    setCount(currentDurations.inhale);
    setElapsedSeconds(0);
    setCycles(0);
  }, [currentDurations]);

  const endSession = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsActive(false);
  }, []);

  const resetSession = useCallback(() => {
    setIsActive(false);
    setPhase("inhale");
    phaseRef.current = "inhale";
    setCount(currentDurations.inhale);
    setElapsedSeconds(0);
    setCycles(0);
  }, [currentDurations]);

  useEffect(() => {
    if (!isActive) return;

    timerRef.current = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          const nextPhase = getNextPhase(phaseRef.current);
          if (phaseRef.current === "exhale") {
            setCycles((c) => c + 1);
          }
          phaseRef.current = nextPhase;
          setPhase(nextPhase);
          return currentDurations[nextPhase];
        }
        return prev - 1;
      });

      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isActive, getNextPhase, currentDurations]);

  const formatTime = useCallback((seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }, []);

  const phaseText = useMemo(() => ({
    inhale: "Breathe In",
    hold: "Hold",
    exhale: "Breathe Out",
  }), []);

  const scaleValue = useMemo(() => {
    if (!isActive) return 1;
    if (phase === "inhale" || phase === "hold") return 1.1;
    return 0.9;
  }, [isActive, phase]);

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 via-teal-100/50 to-teal-200/30 flex flex-col">
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-8 md:py-12">
        <h1 className="text-3xl md:text-4xl font-light text-teal-900 mb-2">
          Breathing Practice
        </h1>
        <p className="text-teal-700 mb-6 text-center max-w-sm px-4">
          Follow the circle and breathe at your own pace.
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {(Object.keys(MODES) as BreathingMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setSelectedMode(mode)}
              disabled={isActive}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed
                ${selectedMode === mode
                  ? "bg-teal-600 text-white"
                  : "bg-white text-teal-700 border border-teal-200 hover:bg-teal-50"
                }`}
            >
              {MODES[mode].name}
            </button>
          ))}
        </div>
        <p className="text-xs text-teal-600 mb-6">
          {MODES[selectedMode].description}
        </p>

        <div className="relative mb-6 md:mb-8">
          <div
            className="w-48 h-48 md:w-64 md:h-64 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #ccfbf1 0%, #99f6e4 100%)",
              boxShadow: isActive
                ? "0 0 50px 15px rgba(45, 212, 191, 0.3), inset 0 0 25px rgba(255, 255, 255, 0.5)"
                : "0 0 25px 8px rgba(45, 212, 191, 0.1)",
              transition: `all ${transitionDuration}ms ease-in-out`,
              transform: `scale(${scaleValue})`,
            }}
          >
            <div
              className="w-36 h-36 md:w-48 md:h-48 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(180deg, #5eead4 0%, #2dd4bf 100%)",
                boxShadow: "inset 0 -6px 16px rgba(0, 0, 0, 0.1), inset 0 6px 16px rgba(255, 255, 255, 0.3)",
                transition: `all ${transitionDuration}ms ease-in-out`,
                transform: `scale(${scaleValue})`,
              }}
            >
              <div className="text-center w-28 md:w-36">
                <p className="text-4xl md:text-5xl font-light text-white mb-1 drop-shadow-sm">
                  {isActive && count ? count : ""}
                </p>
                <p className="text-base md:text-lg text-white/90 font-medium tracking-wide">
                  {isActive ? phaseText[phase] : !isActive && (elapsedSeconds > 0 || cycles > 0) ? "Paused" : "Ready?"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 mb-6">
          <div className="text-center">
            <p className="text-xl md:text-2xl font-light text-teal-800">{formatTime(elapsedSeconds)}</p>
            <p className="text-xs text-teal-600">Duration</p>
          </div>
          <div className="w-px h-8 bg-teal-200" />
          <div className="text-center">
            <p className="text-xl md:text-2xl font-light text-teal-800">{cycles}</p>
            <p className="text-xs text-teal-600">Cycles</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={startSession}
            disabled={isActive}
            aria-label="Start breathing session"
            className="bg-teal-600 text-white px-6 py-3.5 rounded-2xl text-lg font-medium hover:bg-teal-700 transition-all duration-200 hover:shadow-lg hover:shadow-teal-600/25 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
          >
            Start
          </button>
          <button
            onClick={endSession}
            disabled={!isActive}
            aria-label="End breathing session"
            className="bg-teal-100 text-teal-700 px-6 py-3.5 rounded-2xl text-lg font-medium hover:bg-teal-200 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            End
          </button>
          <button
            onClick={resetSession}
            aria-label="Reset breathing session"
            className="bg-white text-teal-700 border border-teal-300 px-6 py-3.5 rounded-2xl text-lg font-medium hover:bg-teal-50 transition-colors duration-200"
          >
            Reset
          </button>
        </div>
      </main>

      <div className="pb-5 md:pb-6 text-center">
        <Link
          href="/"
          className="text-teal-600 hover:text-teal-800 text-sm transition-colors duration-200"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}