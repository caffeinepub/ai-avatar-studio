import { ArrowRight, Brain, HelpCircle, Sparkles, Star, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const TOUR_STORAGE_KEY = "aiStudio_tourComplete";

// ─── useTourState hook ───────────────────────────────────────────────────────

export function useTourState() {
  function shouldShow(): boolean {
    try {
      return localStorage.getItem(TOUR_STORAGE_KEY) !== "true";
    } catch {
      return false;
    }
  }

  function completeTour() {
    try {
      localStorage.setItem(TOUR_STORAGE_KEY, "true");
    } catch {
      // ignore
    }
  }

  function skipTour() {
    completeTour();
  }

  return { shouldShow, completeTour, skipTour };
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface OnboardingTourProps {
  isVisible: boolean;
  onComplete: () => void;
  onSkip: () => void;
}

interface StepConfig {
  title: string;
  description: string;
  icon: React.ElementType;
  position: "center" | "top-left" | "bottom-right" | "top-center";
}

const STEPS: StepConfig[] = [
  {
    title: "Welcome to AI Avatar Studio! 🎬",
    description:
      "Create stunning AI avatar videos with custom voices, immersive backgrounds, VFX effects, and viral social content — all in one studio. Let's take a quick tour to get you started.",
    icon: Star,
    position: "center",
  },
  {
    title: "Create Your First Project",
    description:
      'Click the "New Project" button to create your first AI video project. Give it a name and you\'ll be taken straight into the editor.',
    icon: Sparkles,
    position: "top-left",
  },
  {
    title: "Editor Tabs",
    description:
      "The sidebar tabs control different parts of your video — Avatar, Voice, Background, Sounds, Images, Video Composer, Social Media, Anime Converter, Wizard, and Avatar Creator.",
    icon: HelpCircle,
    position: "top-left",
  },
  {
    title: "AI Assistant",
    description:
      'Your AI assistant can update any setting just by chatting. Say things like "make the avatar anime style" or "add ambient music" and watch it configure your project instantly.',
    icon: Brain,
    position: "bottom-right",
  },
  {
    title: "The Wizard Tab",
    description:
      "The Wizard tab is the fastest way to configure your entire video. Answer 8 guided questions in Hindi or English and all tabs are auto-configured in one click!",
    icon: Sparkles,
    position: "top-left",
  },
];

// ─── Highlight positions (approximations) ────────────────────────────────────

const HIGHLIGHT_BOXES: Record<
  number,
  { top: string; left: string; width: string; height: string } | null
> = {
  0: null, // center modal, no highlight
  1: { top: "180px", left: "48px", width: "160px", height: "52px" },
  2: { top: "52px", left: "0px", width: "72px", height: "calc(100vh - 52px)" },
  3: {
    top: "calc(100vh - 96px)",
    left: "calc(100vw - 96px)",
    width: "56px",
    height: "56px",
  },
  4: {
    top: "calc(52px + 8 * 76px - 10px)",
    left: "4px",
    width: "64px",
    height: "60px",
  },
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function OnboardingTour({
  isVisible,
  onComplete,
  onSkip,
}: OnboardingTourProps) {
  // Use a local step tracker via ref since we don't need re-renders for everything
  const [step, setStep] = React.useState(0);

  function handleNext() {
    if (step < STEPS.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      onComplete();
    }
  }

  function handlePrev() {
    if (step > 0) {
      setStep((prev) => prev - 1);
    }
  }

  const current = STEPS[step];
  const Icon = current.icon;
  const highlight = HIGHLIGHT_BOXES[step];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[300]"
          style={{ background: "oklch(0 0 0 / 0.7)" }}
        >
          {/* Pulsing highlight ring */}
          {highlight && (
            <motion.div
              key={`highlight-${step}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="absolute pointer-events-none rounded-xl"
              style={{
                top: highlight.top,
                left: highlight.left,
                width: highlight.width,
                height: highlight.height,
                border: "2px solid oklch(0.72 0.28 330)",
                boxShadow:
                  "0 0 0 4px oklch(0.72 0.28 330 / 0.2), 0 0 20px oklch(0.72 0.28 330 / 0.4)",
                animation: "pulse-ring 2s ease-in-out infinite",
              }}
            />
          )}

          <style>{`
            @keyframes pulse-ring {
              0%, 100% { box-shadow: 0 0 0 4px oklch(0.72 0.28 330 / 0.2), 0 0 20px oklch(0.72 0.28 330 / 0.4); }
              50% { box-shadow: 0 0 0 8px oklch(0.72 0.28 330 / 0.1), 0 0 32px oklch(0.72 0.28 330 / 0.6); }
            }
          `}</style>

          {/* Tour Card */}
          <div
            className="absolute"
            style={
              current.position === "center"
                ? {
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                  }
                : current.position === "bottom-right"
                  ? { bottom: "100px", right: "80px" }
                  : current.position === "top-left"
                    ? { top: "280px", left: "90px" }
                    : {
                        top: "80px",
                        left: "50%",
                        transform: "translateX(-50%)",
                      }
            }
          >
            <motion.div
              key={`card-${step}`}
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border overflow-hidden"
              style={{
                width: "340px",
                background: "oklch(0.12 0.015 260)",
                borderColor: "oklch(0.72 0.28 330 / 0.4)",
                boxShadow:
                  "0 16px 60px oklch(0 0 0 / 0.7), 0 0 0 1px oklch(0.72 0.28 330 / 0.15), 0 0 40px oklch(0.72 0.28 330 / 0.1)",
              }}
            >
              {/* Accent line */}
              <div
                className="h-[2px]"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.72 0.28 330), oklch(0.68 0.25 200))",
                }}
              />

              <div className="p-5">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.72 0.28 330 / 0.2), oklch(0.6 0.28 290 / 0.15))",
                        border: "1px solid oklch(0.72 0.28 330 / 0.4)",
                      }}
                    >
                      <Icon
                        size={16}
                        style={{ color: "oklch(0.82 0.22 330)" }}
                      />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-muted-foreground mb-0.5">
                        Step {step + 1} of {STEPS.length}
                      </div>
                      <h3 className="font-display font-bold text-sm text-foreground leading-tight">
                        {current.title}
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onSkip}
                    className="w-6 h-6 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors flex-shrink-0"
                    aria-label="Skip tour"
                  >
                    <X size={12} />
                  </button>
                </div>

                {/* Description */}
                <p className="text-xs text-muted-foreground leading-relaxed mb-5">
                  {current.description}
                </p>

                {/* Progress dots */}
                <div className="flex items-center gap-1.5 mb-4">
                  {STEPS.map((tourStep, i) => (
                    <div
                      key={tourStep.title}
                      className="rounded-full transition-all duration-300"
                      style={{
                        width: i === step ? "16px" : "6px",
                        height: "6px",
                        background:
                          i === step
                            ? "oklch(0.72 0.28 330)"
                            : "oklch(0.3 0.04 265)",
                      }}
                    />
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-2">
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium border text-muted-foreground hover:text-foreground transition-colors"
                      style={{
                        borderColor: "oklch(0.28 0.04 265)",
                        background: "oklch(0.16 0.02 260)",
                      }}
                    >
                      Back
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onSkip}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1.5"
                  >
                    Skip tour
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="ml-auto flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-all hover:scale-105"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.72 0.28 330), oklch(0.6 0.28 290))",
                      color: "oklch(0.98 0 0)",
                      boxShadow: "0 0 16px oklch(0.72 0.28 330 / 0.3)",
                    }}
                  >
                    {step === 0
                      ? "Start Tour"
                      : step === STEPS.length - 1
                        ? "Finish!"
                        : "Next"}
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Need to import React for useState
import React from "react";
