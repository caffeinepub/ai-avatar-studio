import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { type SocialPost, useStudio } from "@/context/StudioContext";
import {
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  Loader2,
  RefreshCw,
  Rocket,
  TrendingUp,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

interface SocialMediaAutomationProps {
  projectId: string;
}

type Platform = "tiktok" | "instagram" | "youtube" | "facebook";
type NicheKey =
  | "Finance Tips"
  | "Fitness Motivation"
  | "Life Hacks"
  | "Tech Gadgets"
  | "Motivation / Mindset";

// ─── Data ─────────────────────────────────────────────────────────────────────

const PLATFORMS: Array<{
  id: Platform;
  name: string;
  emoji: string;
  color: string;
  bg: string;
  border: string;
}> = [
  {
    id: "tiktok",
    name: "TikTok",
    emoji: "🎵",
    color: "oklch(0.7 0.25 0)",
    bg: "oklch(0.7 0.25 0 / 0.1)",
    border: "oklch(0.7 0.25 0 / 0.35)",
  },
  {
    id: "instagram",
    name: "Instagram",
    emoji: "📸",
    color: "oklch(0.72 0.28 330)",
    bg: "oklch(0.72 0.28 330 / 0.1)",
    border: "oklch(0.72 0.28 330 / 0.35)",
  },
  {
    id: "youtube",
    name: "YouTube Shorts",
    emoji: "▶️",
    color: "oklch(0.68 0.28 25)",
    bg: "oklch(0.68 0.28 25 / 0.1)",
    border: "oklch(0.68 0.28 25 / 0.35)",
  },
  {
    id: "facebook",
    name: "Facebook Reels",
    emoji: "👥",
    color: "oklch(0.62 0.22 250)",
    bg: "oklch(0.62 0.22 250 / 0.1)",
    border: "oklch(0.62 0.22 250 / 0.35)",
  },
];

const NICHES: Array<{
  name: NicheKey;
  tags: string;
  reach: string;
  emoji: string;
  color: string;
}> = [
  {
    name: "Finance Tips",
    tags: "#moneyhacks #financetips",
    reach: "2.4M avg views",
    emoji: "💰",
    color: "oklch(0.8 0.2 60)",
  },
  {
    name: "Fitness Motivation",
    tags: "#fitnessmotivation #workout",
    reach: "3.1M avg views",
    emoji: "💪",
    color: "oklch(0.75 0.2 150)",
  },
  {
    name: "Life Hacks",
    tags: "#lifehacks #productivity",
    reach: "1.8M avg views",
    emoji: "⚡",
    color: "oklch(0.78 0.22 200)",
  },
  {
    name: "Tech Gadgets",
    tags: "#tech #gadgets",
    reach: "2.9M avg views",
    emoji: "🔧",
    color: "oklch(0.72 0.28 290)",
  },
  {
    name: "Motivation / Mindset",
    tags: "#mindset #motivation",
    reach: "4.2M avg views",
    emoji: "🧠",
    color: "oklch(0.72 0.28 330)",
  },
];

const HOOK_VARIANTS: Record<NicheKey, string[][]> = {
  "Finance Tips": [
    [
      "Stop wasting money on things you don't need! Here's the one trick millionaires use every day...",
      "If you made $0 profit last year, watch this entire video — it could change everything...",
      "The government doesn't want you to know this simple money trick...",
      "I turned $100 into $10,000 in 90 days using this exact method...",
    ],
    [
      "This one budgeting habit will save you $500 this month alone...",
      "Why 97% of people never build wealth — and the 3% who do know this...",
      "The silent wealth killer hiding in your monthly expenses...",
      "Most people earn enough to be rich — here's why they're not...",
    ],
  ],
  "Fitness Motivation": [
    [
      "You don't need a gym. This 60-second morning routine will transform your body in 30 days...",
      "The reason you're not losing weight has nothing to do with food...",
      "I lost 30 pounds without starving myself — here's my exact daily routine...",
      "Most people do this one exercise wrong and it ruins their progress...",
    ],
    [
      "3 stretches every morning that will change your posture forever...",
      "The workout mistake 90% of beginners make in their first month...",
      "This 5-minute habit burns more fat than an hour at the gym...",
      "Why resting is the secret to faster muscle growth...",
    ],
  ],
  "Life Hacks": [
    [
      "This one iPhone trick will save you 2 hours every single day...",
      "Stop doing things the hard way — 5 life hacks nobody tells you...",
      "I spent 10 years learning this — you can learn it in 60 seconds...",
      "The productivity secret billionaires use but never talk about...",
    ],
    [
      "This Chrome extension will triple your output in one week...",
      "The note-taking method used by every top performer you admire...",
      "Why working less makes you more productive — the science...",
      "5 keyboard shortcuts that will change how you use your computer...",
    ],
  ],
  "Tech Gadgets": [
    [
      "This $20 gadget is replacing $500 devices — and nobody is talking about it...",
      "Amazon hides this product but it might be the best tech purchase of 2025...",
      "I tested 50 tech gadgets — only 3 are worth buying...",
      "This device changed how I work, sleep, and exercise — all in one...",
    ],
    [
      "The smartwatch feature nobody uses that could save your life...",
      "Why I returned my $1200 laptop for this $300 alternative...",
      "This tiny device eliminates your biggest daily frustration...",
      "The tech product I wish I'd bought 5 years sooner...",
    ],
  ],
  "Motivation / Mindset": [
    [
      "You are one decision away from a completely different life...",
      "Every successful person does this one thing before 6am — do you?",
      "Stop waiting for the 'right time' — here's the truth nobody tells you...",
      "The mindset shift that took me from broke to 6-figures in 12 months...",
    ],
    [
      "The single question that will change how you see every problem...",
      "Why most people never reach their goals — and how to fix it today...",
      "The 5-second rule that has transformed thousands of lives...",
      "Your comfort zone is lying to you — here's what success really feels like...",
    ],
  ],
};

const SCRIPTS: Record<
  NicheKey,
  { hook: string; content: string; cta: string }
> = {
  "Finance Tips": {
    hook: "Stop wasting money on things you don't need! Here's the ONE trick millionaires use every single day...",
    content:
      "Most people think getting rich is about earning more. It's not. It's about keeping more. Every millionaire I've studied follows three simple rules: First, they pay themselves FIRST — before rent, before groceries, before anything. Second, they treat every dollar as an employee that works for them. Third, they avoid lifestyle inflation — when income goes up, expenses stay the same. Implement just rule number one and you'll save more this month than you did all of last year.",
    cta: "Follow for daily money tips that will change how you think about wealth. Comment 'MONEY' below and I'll send you my free budget template. And if this helped you, share it with one person who needs to hear this today.",
  },
  "Fitness Motivation": {
    hook: "You don't need a gym. This 60-second morning routine will transform your body in 30 days...",
    content:
      "Here's what nobody tells you about fitness: consistency beats intensity every time. The people with the best physiques aren't the ones killing themselves at the gym. They're the ones who show up every single day, even when they don't feel like it. Start with just 10 minutes in the morning — five minutes of movement, three minutes of stretching, two minutes of breathing. That's it. Do this for 30 days and I guarantee you'll feel completely different. Your energy will skyrocket. Your sleep will improve. And yes, your body will change.",
    cta: "Save this video for tomorrow morning and try it yourself. Drop a '💪' in the comments if you're starting today. Follow for daily fitness motivation that actually works.",
  },
  "Life Hacks": {
    hook: "This one iPhone trick will save you 2 hours every single day...",
    content:
      "Most people have their phone set up completely wrong and it's costing them hours of productive time every week. First hack: turn off ALL notifications except calls and messages. I did this three years ago and my focus doubled overnight. Second: use the Focus modes to block distracting apps during work hours. Third: set app time limits on anything that isn't helping you reach your goals. Fourth: turn your phone to grayscale mode — it makes it 40% less addictive. Fifth: charge your phone outside your bedroom. You'll sleep better and start your day without immediately reaching for it.",
    cta: "Try just one of these today and tell me in the comments which one you're starting with. Share this with one friend who's always on their phone. Follow for more productivity hacks every week.",
  },
  "Tech Gadgets": {
    hook: "This $20 gadget is replacing $500 devices — and nobody is talking about it...",
    content:
      "I've been a tech reviewer for five years and I've tested hundreds of products. Most are overpriced, over-hyped, and under-deliver. But every once in a while, something comes along that genuinely changes your daily routine. This little device costs less than a dinner out but solves one of the most annoying problems in modern life. I'm not going to spoil it in the first 10 seconds — I want you to see the full demonstration. Because once you see what this does, you're going to wonder how you lived without it. I've already bought three — one for home, one for the office, one for travel.",
    cta: "Link in bio if you want one. Comment 'GADGET' and I'll send you the exact Amazon link. Follow because I post honest tech reviews every week — no sponsored garbage.",
  },
  "Motivation / Mindset": {
    hook: "You are one decision away from a completely different life...",
    content:
      "Three years ago I was working a job I hated, living paycheck to paycheck, feeling stuck. Then I made one decision that changed everything. I decided to stop waiting for permission. I stopped waiting for the perfect moment. I stopped waiting for someone to believe in me. I started believing in myself — not because I had evidence that I could succeed, but because I decided that failure wasn't going to stop me from trying again. That's the shift. Success isn't about talent or luck or connections. It's about showing up relentlessly even when nothing is working. Every single successful person you admire has a story about the time they almost quit.",
    cta: "If this hit different today, share it with someone who needs to hear it. Comment the one decision you've been avoiding making. Follow for daily mindset content that will push you forward.",
  },
};

const BACKGROUND_MAP: Record<NicheKey, string> = {
  "Finance Tips": "futuristic",
  "Fitness Motivation": "outdoor",
  "Life Hacks": "studio",
  "Tech Gadgets": "futuristic",
  "Motivation / Mindset": "abstract",
};

const MUSIC_MAP: Record<NicheKey, string> = {
  "Finance Tips": "Corporate Ambience",
  "Fitness Motivation": "Pump-Up Beats",
  "Life Hacks": "Upbeat Electronic",
  "Tech Gadgets": "Futuristic Synth",
  "Motivation / Mindset": "Epic Cinematic",
};

// ─── Sub-components ────────────────────────────────────────────────────────────

function SectionLabel({
  children,
  number,
  color,
}: {
  children: React.ReactNode;
  number: number;
  color: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div
        className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
        style={{ background: color, color: "oklch(0.08 0 0)" }}
      >
        {number}
      </div>
      <h3 className="font-display font-bold text-sm uppercase tracking-widest text-muted-foreground">
        {children}
      </h3>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function SocialMediaAutomation({
  projectId,
}: SocialMediaAutomationProps) {
  const {
    projects,
    setSocialMedia,
    setVoice,
    setBackground,
    setVideoConfig,
    addSoundEffect,
  } = useStudio();

  function handleSchedulePost(postId: string) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setSocialMedia(projectId, {
      posts: (pdRaw?.socialMedia.posts ?? []).map((p) =>
        p.id === postId
          ? {
              ...p,
              status: "scheduled" as const,
              scheduledDate: tomorrow.toISOString(),
            }
          : p,
      ),
    });
    toast.success("Post scheduled for tomorrow!");
  }

  // Find project (must be before hooks for Rules of Hooks compliance)
  const pdRaw = projects.find((p) => p.project.id === projectId);

  const [selectedPlatform, setSelectedPlatform] = useState<Platform>(
    pdRaw?.socialMedia.platform ?? "tiktok",
  );
  const [selectedNiche, setSelectedNiche] = useState<NicheKey | "">(
    (pdRaw?.socialMedia.niche as NicheKey) || "",
  );
  const [hookPage, setHookPage] = useState(0);
  const [selectedHook, setSelectedHook] = useState(
    pdRaw?.socialMedia.selectedHook ?? "",
  );
  const [isGeneratingHooks, setIsGeneratingHooks] = useState(false);
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const [hookScripts, setHookScripts] = useState<{
    hook: string;
    content: string;
    cta: string;
  } | null>(() => {
    const niche = pdRaw?.socialMedia.niche;
    return niche && SCRIPTS[niche as NicheKey]
      ? SCRIPTS[niche as NicheKey]
      : null;
  });

  // Early return after all hooks
  const pd = pdRaw;
  if (!pd) return null;

  function handleSelectNiche(niche: NicheKey) {
    setSelectedNiche(niche);
    setSelectedHook("");
    setHookPage(0);
    setHookScripts(null);
    setIsGeneratingHooks(true);

    setTimeout(() => {
      setIsGeneratingHooks(false);
      setSocialMedia(projectId, { niche, selectedHook: "" });
    }, 1500);
  }

  function handleSelectHook(hook: string) {
    setSelectedHook(hook);
    setSocialMedia(projectId, { selectedHook: hook });
  }

  function handleGenerateMoreHooks() {
    setIsGeneratingHooks(true);
    setTimeout(() => {
      setHookPage((prev) => {
        const nicheKey = selectedNiche as NicheKey;
        const variants = HOOK_VARIANTS[nicheKey];
        return (prev + 1) % variants.length;
      });
      setIsGeneratingHooks(false);
    }, 1200);
  }

  function handleGenerateScript() {
    if (!selectedNiche) return;
    setIsGeneratingScript(true);
    setTimeout(() => {
      const script = SCRIPTS[selectedNiche as NicheKey];
      setHookScripts(script);
      const fullScript = `${script.hook}\n\n${script.content}\n\n${script.cta}`;
      setSocialMedia(projectId, { generatedScript: fullScript });
      setIsGeneratingScript(false);
    }, 1500);
  }

  function handleApplyToProject() {
    if (!selectedNiche || !hookScripts) return;
    setIsApplying(true);

    const nicheKey = selectedNiche as NicheKey;
    const fullScript = `${hookScripts.hook}\n\n${hookScripts.content}\n\n${hookScripts.cta}`;
    const bgScene = BACKGROUND_MAP[nicheKey];
    const musicName = MUSIC_MAP[nicheKey];

    // Apply to all tabs
    setVoice(projectId, { scriptText: fullScript });
    setVideoConfig(projectId, { duration: 60, resolution: "1080p" });
    setBackground(projectId, {
      sceneType: bgScene as
        | "studio"
        | "outdoor"
        | "fantasy"
        | "futuristic"
        | "abstract"
        | "custom",
      label: bgScene.charAt(0).toUpperCase() + bgScene.slice(1),
    });
    addSoundEffect(projectId, {
      name: musicName,
      category: "music",
      volume: 70,
      enabled: true,
    });

    // Add post to calendar
    const newPost: SocialPost = {
      id: `sp-${Date.now()}`,
      platform:
        PLATFORMS.find((p) => p.id === selectedPlatform)?.name ?? "TikTok",
      niche: nicheKey,
      hook: selectedHook || hookScripts.hook,
      script: fullScript,
      status: "ready",
      createdAt: new Date(),
    };

    setSocialMedia(projectId, {
      platform: selectedPlatform,
      niche: nicheKey,
      selectedHook: selectedHook || hookScripts.hook,
      generatedScript: fullScript,
      isConfigured: true,
      posts: [...(pd?.socialMedia.posts ?? []), newPost],
    });

    setTimeout(() => {
      setIsApplying(false);
      toast.success(
        "Project updated! All tabs configured for your 1-minute viral video.",
      );
    }, 900);
  }

  const currentHooks = selectedNiche
    ? HOOK_VARIANTS[selectedNiche as NicheKey][hookPage]
    : [];

  const platformObj = PLATFORMS.find((p) => p.id === selectedPlatform)!;

  return (
    <div className="space-y-8 pb-12">
      {/* ── Panel A: Platform Selector ─────────────────────────────────── */}
      <section>
        <SectionLabel number={1} color="oklch(0.7 0.25 0)">
          Choose Platform
        </SectionLabel>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PLATFORMS.map((platform) => {
            const isSelected = selectedPlatform === platform.id;
            return (
              <motion.button
                key={platform.id}
                type="button"
                onClick={() => setSelectedPlatform(platform.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="relative flex flex-col items-center gap-2.5 py-4 px-3 rounded-2xl border transition-all duration-200 overflow-hidden"
                style={{
                  background: isSelected
                    ? platform.bg
                    : "oklch(0.15 0.018 260)",
                  borderColor: isSelected
                    ? platform.border
                    : "oklch(0.24 0.03 265)",
                  boxShadow: isSelected
                    ? `0 4px 20px ${platform.color.replace(")", " / 0.18)")}`
                    : "none",
                }}
              >
                {isSelected && (
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      background: `radial-gradient(ellipse at 50% 0%, ${platform.color}, transparent 70%)`,
                    }}
                  />
                )}
                <span className="relative z-10 text-2xl">{platform.emoji}</span>
                <span
                  className="relative z-10 text-xs font-bold"
                  style={{
                    color: isSelected ? platform.color : "oklch(0.65 0.03 260)",
                  }}
                >
                  {platform.name}
                </span>
                {isSelected && (
                  <motion.div
                    layoutId="platformIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{ background: platform.color }}
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* ── Panel B: Viral Niche Browser ──────────────────────────────── */}
      <section>
        <SectionLabel number={2} color="oklch(0.78 0.22 155)">
          Select Viral Niche
        </SectionLabel>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {NICHES.map((niche) => {
            const isSelected = selectedNiche === niche.name;
            return (
              <motion.button
                key={niche.name}
                type="button"
                onClick={() => handleSelectNiche(niche.name)}
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="relative flex flex-col gap-2 p-4 rounded-2xl border text-left transition-all duration-200 overflow-hidden"
                style={{
                  background: isSelected
                    ? `${niche.color.replace(")", " / 0.1)")}`
                    : "oklch(0.14 0.015 260)",
                  borderColor: isSelected
                    ? `${niche.color.replace(")", " / 0.45)")}`
                    : "oklch(0.22 0.03 265)",
                  boxShadow: isSelected
                    ? `0 4px 16px ${niche.color.replace(")", " / 0.15)")}`
                    : "none",
                }}
              >
                {/* BG gradient shimmer on hover */}
                <div
                  className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(ellipse at 50% -20%, ${niche.color.replace(")", " / 0.06)")}, transparent 70%)`,
                    pointerEvents: "none",
                  }}
                />

                <div className="relative z-10 flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{niche.emoji}</span>
                    <span
                      className="font-display font-bold text-sm"
                      style={{
                        color: isSelected
                          ? niche.color
                          : "oklch(0.88 0.03 260)",
                      }}
                    >
                      {niche.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Flame size={10} style={{ color: "oklch(0.78 0.22 45)" }} />
                    <span
                      className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                      style={{
                        background: "oklch(0.78 0.22 45 / 0.15)",
                        color: "oklch(0.88 0.18 50)",
                      }}
                    >
                      TRENDING
                    </span>
                  </div>
                </div>

                <div className="relative z-10 text-[11px] font-mono text-muted-foreground">
                  {niche.tags}
                </div>

                <div className="relative z-10 flex items-center gap-1.5 text-[11px]">
                  <TrendingUp
                    size={11}
                    style={{ color: "oklch(0.75 0.2 150)" }}
                  />
                  <span style={{ color: "oklch(0.75 0.2 150)" }}>
                    {niche.reach}
                  </span>
                </div>

                {isSelected && (
                  <div
                    className="absolute left-0 top-0 bottom-0 w-[3px] rounded-r-full"
                    style={{ background: niche.color }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* ── Panel C: Hook Generator ────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        {selectedNiche && (
          <motion.section
            key="hooks"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <SectionLabel number={3} color="oklch(0.72 0.28 290)">
              AI-Generated Hooks
            </SectionLabel>

            {isGeneratingHooks ? (
              <div className="flex flex-col items-center justify-center py-12 gap-4">
                <div className="flex items-center gap-2">
                  <Loader2
                    size={20}
                    className="animate-spin"
                    style={{ color: "oklch(0.72 0.28 290)" }}
                  />
                  <span
                    className="text-sm font-medium"
                    style={{ color: "oklch(0.72 0.28 290)" }}
                  >
                    Generating viral hooks for {selectedNiche}...
                  </span>
                </div>
                <div className="flex gap-1.5">
                  {[0, 1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full"
                      style={{ background: "oklch(0.72 0.28 290)" }}
                      animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
                      transition={{
                        duration: 0.8,
                        repeat: Number.POSITIVE_INFINITY,
                        delay: i * 0.15,
                      }}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  {currentHooks.map((hook, i) => {
                    const isSelected = selectedHook === hook;
                    return (
                      <motion.button
                        key={`hook-${i}-${hookPage}`}
                        type="button"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.08, duration: 0.25 }}
                        onClick={() => handleSelectHook(hook)}
                        className="relative p-4 rounded-xl border text-left transition-all duration-200"
                        style={{
                          background: isSelected
                            ? "oklch(0.72 0.28 290 / 0.1)"
                            : "oklch(0.13 0.015 260)",
                          borderColor: isSelected
                            ? "oklch(0.72 0.28 290 / 0.5)"
                            : "oklch(0.22 0.03 265)",
                          boxShadow: isSelected
                            ? "0 4px 16px oklch(0.72 0.28 290 / 0.18)"
                            : "none",
                        }}
                      >
                        {isSelected && (
                          <div
                            className="absolute left-0 top-0 bottom-0 w-[3px] rounded-r-full"
                            style={{ background: "oklch(0.72 0.28 290)" }}
                          />
                        )}

                        <div className="flex items-start justify-between gap-2 mb-2">
                          <span
                            className="text-[10px] font-mono uppercase tracking-wider"
                            style={{ color: "oklch(0.55 0.04 260)" }}
                          >
                            Hook #{i + 1}
                          </span>
                          {isSelected && (
                            <CheckCircle2
                              size={14}
                              style={{ color: "oklch(0.72 0.28 290)" }}
                            />
                          )}
                        </div>
                        <p
                          className="text-sm leading-relaxed"
                          style={{
                            color: isSelected
                              ? "oklch(0.9 0.04 260)"
                              : "oklch(0.75 0.03 260)",
                          }}
                        >
                          {hook}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleGenerateMoreHooks}
                  className="gap-2 text-xs"
                  style={{
                    borderColor: "oklch(0.3 0.04 265)",
                    color: "oklch(0.7 0.15 290)",
                    background: "oklch(0.14 0.015 260)",
                  }}
                >
                  <RefreshCw size={13} />
                  Generate More Hooks
                </Button>
              </>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── Panel D: 1-Minute Script Generator ────────────────────────── */}
      <AnimatePresence mode="wait">
        {selectedNiche && !isGeneratingHooks && (
          <motion.section
            key="script"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <SectionLabel number={4} color="oklch(0.68 0.28 25)">
              1-Minute Script Generator
            </SectionLabel>

            {/* Timeline bar */}
            <div
              className="flex rounded-xl overflow-hidden mb-5 h-8 text-[10px] font-bold uppercase tracking-wider"
              style={{ border: "1px solid oklch(0.24 0.03 265)" }}
            >
              <div
                className="flex items-center justify-center gap-1.5 flex-shrink-0 px-3"
                style={{
                  background: "oklch(0.68 0.28 25 / 0.2)",
                  borderRight: "1px solid oklch(0.24 0.03 265)",
                  color: "oklch(0.78 0.22 35)",
                  width: "15%",
                }}
              >
                <Zap size={10} />
                <span className="hidden sm:inline">0–5s Hook</span>
              </div>
              <div
                className="flex items-center justify-center gap-1.5 flex-1 px-3"
                style={{
                  background: "oklch(0.62 0.22 250 / 0.2)",
                  borderRight: "1px solid oklch(0.24 0.03 265)",
                  color: "oklch(0.72 0.18 250)",
                }}
              >
                <ChevronRight size={10} />
                <span className="hidden sm:inline">5–45s Content</span>
              </div>
              <div
                className="flex items-center justify-center gap-1.5 flex-shrink-0 px-3"
                style={{
                  background: "oklch(0.75 0.2 150 / 0.2)",
                  color: "oklch(0.78 0.18 150)",
                  width: "25%",
                }}
              >
                <Rocket size={10} />
                <span className="hidden sm:inline">45–60s CTA</span>
              </div>
            </div>

            {hookScripts ? (
              <div className="space-y-3">
                {/* Hook segment */}
                <div
                  className="rounded-xl overflow-hidden border"
                  style={{ borderColor: "oklch(0.68 0.28 25 / 0.35)" }}
                >
                  <div
                    className="flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider"
                    style={{
                      background: "oklch(0.68 0.28 25 / 0.15)",
                      color: "oklch(0.78 0.22 35)",
                      borderBottom: "1px solid oklch(0.68 0.28 25 / 0.25)",
                    }}
                  >
                    <Zap size={11} />
                    Hook · 0–5 seconds
                  </div>
                  <Textarea
                    value={hookScripts.hook}
                    onChange={(e) =>
                      setHookScripts({ ...hookScripts, hook: e.target.value })
                    }
                    rows={2}
                    className="border-0 rounded-none text-sm resize-none focus-visible:ring-0 focus-visible:ring-offset-0"
                    style={{
                      background: "oklch(0.12 0.012 260)",
                      color: "oklch(0.88 0.04 260)",
                    }}
                  />
                </div>

                {/* Content segment */}
                <div
                  className="rounded-xl overflow-hidden border"
                  style={{ borderColor: "oklch(0.62 0.22 250 / 0.35)" }}
                >
                  <div
                    className="flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider"
                    style={{
                      background: "oklch(0.62 0.22 250 / 0.15)",
                      color: "oklch(0.72 0.18 250)",
                      borderBottom: "1px solid oklch(0.62 0.22 250 / 0.25)",
                    }}
                  >
                    <ChevronRight size={11} />
                    Content / Story · 5–45 seconds
                  </div>
                  <Textarea
                    value={hookScripts.content}
                    onChange={(e) =>
                      setHookScripts({
                        ...hookScripts,
                        content: e.target.value,
                      })
                    }
                    rows={6}
                    className="border-0 rounded-none text-sm resize-none focus-visible:ring-0 focus-visible:ring-offset-0"
                    style={{
                      background: "oklch(0.12 0.012 260)",
                      color: "oklch(0.88 0.04 260)",
                    }}
                  />
                </div>

                {/* CTA segment */}
                <div
                  className="rounded-xl overflow-hidden border"
                  style={{ borderColor: "oklch(0.75 0.2 150 / 0.35)" }}
                >
                  <div
                    className="flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider"
                    style={{
                      background: "oklch(0.75 0.2 150 / 0.15)",
                      color: "oklch(0.78 0.18 150)",
                      borderBottom: "1px solid oklch(0.75 0.2 150 / 0.25)",
                    }}
                  >
                    <Rocket size={11} />
                    Call to Action · 45–60 seconds
                  </div>
                  <Textarea
                    value={hookScripts.cta}
                    onChange={(e) =>
                      setHookScripts({ ...hookScripts, cta: e.target.value })
                    }
                    rows={3}
                    className="border-0 rounded-none text-sm resize-none focus-visible:ring-0 focus-visible:ring-offset-0"
                    style={{
                      background: "oklch(0.12 0.012 260)",
                      color: "oklch(0.88 0.04 260)",
                    }}
                  />
                </div>
              </div>
            ) : (
              <div
                className="flex flex-col items-center justify-center py-10 rounded-xl border border-dashed gap-3"
                style={{ borderColor: "oklch(0.28 0.03 265)" }}
              >
                <p className="text-sm text-muted-foreground text-center">
                  {selectedHook
                    ? "Click below to generate your full 1-minute script"
                    : "Select a hook above, then generate your script"}
                </p>
                <Button
                  onClick={handleGenerateScript}
                  disabled={isGeneratingScript}
                  className="gap-2 font-bold"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.68 0.28 25), oklch(0.6 0.28 50))",
                    color: "oklch(0.98 0 0)",
                    border: "none",
                  }}
                >
                  {isGeneratingScript ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      Generating script...
                    </>
                  ) : (
                    <>
                      <Zap size={15} />
                      Generate Full Script
                    </>
                  )}
                </Button>
              </div>
            )}

            {hookScripts && (
              <Button
                onClick={handleGenerateScript}
                disabled={isGeneratingScript}
                variant="outline"
                size="sm"
                className="mt-3 gap-2 text-xs"
                style={{
                  borderColor: "oklch(0.3 0.04 265)",
                  color: "oklch(0.65 0.08 260)",
                  background: "oklch(0.14 0.015 260)",
                }}
              >
                {isGeneratingScript ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : (
                  <RefreshCw size={12} />
                )}
                Regenerate Script
              </Button>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── Panel E: Apply to Project ──────────────────────────────────── */}
      <AnimatePresence>
        {hookScripts && (
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div
              className="relative rounded-2xl overflow-hidden p-6 border"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.16 0.035 330 / 0.4), oklch(0.14 0.03 290 / 0.3))",
                borderColor: "oklch(0.72 0.28 330 / 0.3)",
                boxShadow: "0 4px 32px oklch(0.72 0.28 330 / 0.1)",
              }}
            >
              {/* Background glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.72 0.28 330 / 0.06), transparent)",
                }}
              />

              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Rocket
                      size={18}
                      style={{ color: "oklch(0.72 0.28 330)" }}
                    />
                    <h3 className="font-display font-bold text-lg text-foreground">
                      Apply to Project
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Auto-configure all tabs for your 1-minute viral{" "}
                    <span style={{ color: platformObj.color }}>
                      {platformObj.name}
                    </span>{" "}
                    video.{" "}
                    <span className="text-xs opacity-75">
                      Sets voice script, duration (60s), background, and music.
                    </span>
                  </p>
                </div>

                <Button
                  onClick={handleApplyToProject}
                  disabled={isApplying}
                  size="lg"
                  className="font-display font-bold gap-2 flex-shrink-0 px-6"
                  style={{
                    background: isApplying
                      ? "oklch(0.3 0.04 265)"
                      : "linear-gradient(135deg, oklch(0.72 0.28 330), oklch(0.6 0.28 290))",
                    color: "oklch(0.98 0 0)",
                    border: "none",
                    boxShadow: isApplying
                      ? "none"
                      : "0 4px 20px oklch(0.72 0.28 330 / 0.35)",
                  }}
                >
                  {isApplying ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Applying...
                    </>
                  ) : (
                    <>
                      <Rocket size={16} />
                      Apply to Project — Auto-fill All Tabs
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── Panel F: Content Calendar ──────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <SectionLabel number={5} color="oklch(0.68 0.25 200)">
            Content Calendar
          </SectionLabel>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar size={12} />
            <span>{pd.socialMedia.posts.length} posts</span>
          </div>
        </div>

        {pd.socialMedia.posts.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-12 rounded-2xl border border-dashed gap-3"
            style={{ borderColor: "oklch(0.28 0.03 265)" }}
          >
            <Calendar size={28} style={{ color: "oklch(0.35 0.04 265)" }} />
            <p className="text-sm text-muted-foreground text-center">
              No posts yet. Generate your first viral video above.
            </p>
          </div>
        ) : (
          <div
            className="rounded-2xl border overflow-hidden"
            style={{
              borderColor: "oklch(0.24 0.03 265)",
              background: "oklch(0.13 0.015 258)",
            }}
          >
            {/* Table header */}
            <div
              className="grid grid-cols-[100px_130px_1fr_130px] gap-0 px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest"
              style={{
                background: "oklch(0.17 0.02 260)",
                borderBottom: "1px solid oklch(0.22 0.03 265)",
                color: "oklch(0.5 0.03 260)",
              }}
            >
              <span>Platform</span>
              <span>Niche</span>
              <span>Hook</span>
              <span className="text-right">Status</span>
            </div>

            {/* Rows */}
            <div
              className="divide-y"
              style={{ borderColor: "oklch(0.2 0.025 265)" }}
            >
              {pd.socialMedia.posts.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.25 }}
                  className="grid grid-cols-[100px_130px_1fr_130px] gap-0 px-4 py-3 items-center"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm">
                      {PLATFORMS.find(
                        (p) =>
                          p.name.toLowerCase() === post.platform.toLowerCase(),
                      )?.emoji ?? "📱"}
                    </span>
                    <span className="text-xs font-medium text-muted-foreground truncate">
                      {post.platform}
                    </span>
                  </div>

                  <span className="text-xs text-muted-foreground truncate pr-2">
                    {post.niche}
                  </span>

                  <span
                    className="text-xs truncate pr-3"
                    style={{ color: "oklch(0.75 0.04 260)" }}
                    title={post.hook}
                  >
                    {post.hook.length > 60
                      ? `${post.hook.slice(0, 58)}…`
                      : post.hook}
                  </span>

                  <div className="flex items-center justify-end gap-2">
                    {post.status === "ready" && (
                      <button
                        type="button"
                        onClick={() => handleSchedulePost(post.id)}
                        className="flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold border transition-all hover:scale-105"
                        style={{
                          background: "oklch(0.68 0.25 200 / 0.1)",
                          borderColor: "oklch(0.68 0.25 200 / 0.4)",
                          color: "oklch(0.72 0.2 200)",
                        }}
                        title="Schedule for tomorrow"
                      >
                        <Calendar size={10} />
                        Schedule
                      </button>
                    )}
                    <StatusBadge status={post.status} />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div
              className="px-4 py-2 flex items-center gap-1.5 text-[10px] text-muted-foreground"
              style={{ borderTop: "1px solid oklch(0.2 0.025 265)" }}
            >
              <Clock size={10} />
              <span>
                Last updated:{" "}
                {new Intl.DateTimeFormat("en-US", {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                }).format(pd.socialMedia.posts.at(-1)?.createdAt ?? new Date())}
              </span>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

// ─── Status Badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: SocialPost["status"] }) {
  const config = {
    draft: {
      label: "Draft",
      bg: "oklch(0.75 0.2 75 / 0.15)",
      color: "oklch(0.82 0.16 75)",
    },
    ready: {
      label: "Ready",
      bg: "oklch(0.75 0.2 150 / 0.15)",
      color: "oklch(0.78 0.18 150)",
    },
    scheduled: {
      label: "Scheduled",
      bg: "oklch(0.68 0.25 200 / 0.15)",
      color: "oklch(0.72 0.2 200)",
    },
  }[status];

  return (
    <Badge
      className="text-[10px] font-bold px-2 py-0.5 border-0"
      style={{ background: config.bg, color: config.color }}
    >
      {config.label}
    </Badge>
  );
}
