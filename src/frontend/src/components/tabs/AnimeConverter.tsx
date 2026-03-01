import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useStudio } from "@/context/StudioContext";
import {
  Check,
  Cloud,
  Eye,
  Flame,
  Layers,
  Link,
  Loader2,
  RefreshCw,
  Sparkles,
  Upload,
  Wind,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

interface AnimeConverterProps {
  projectId: string;
}

type SourceTab = "generate" | "upload" | "url";

// ─── Data ─────────────────────────────────────────────────────────────────────

const ANIME_STYLES = [
  {
    key: "ghibli",
    name: "Studio Ghibli",
    emoji: "🌿",
    desc: "Soft watercolor, painterly",
    accent: "oklch(0.72 0.18 155)",
    cssFilter: "sepia(0.3) saturate(1.4) brightness(1.1) hue-rotate(5deg)",
    bgTarget: "outdoor" as const,
  },
  {
    key: "shonen",
    name: "Shonen Battle",
    emoji: "⚡",
    desc: "Bold outlines, speed lines, energy",
    accent: "oklch(0.72 0.28 60)",
    cssFilter: "contrast(1.4) saturate(1.8) brightness(1.1)",
    bgTarget: "futuristic" as const,
  },
  {
    key: "shoujo",
    name: "Shoujo Romance",
    emoji: "🌸",
    desc: "Pastel tones, sparkles, soft glow",
    accent: "oklch(0.78 0.22 340)",
    cssFilter: "saturate(1.6) brightness(1.15) hue-rotate(-10deg)",
    bgTarget: "fantasy" as const,
  },
  {
    key: "cyberpunk",
    name: "Cyberpunk Anime",
    emoji: "🔮",
    desc: "Neon outlines, electric glow",
    accent: "oklch(0.72 0.28 200)",
    cssFilter: "saturate(2) hue-rotate(180deg) contrast(1.3)",
    bgTarget: "futuristic" as const,
  },
  {
    key: "chibi",
    name: "Chibi / SD",
    emoji: "🎀",
    desc: "Super-deformed, oversized heads",
    accent: "oklch(0.82 0.18 350)",
    cssFilter: "brightness(1.2) saturate(1.5)",
    bgTarget: "fantasy" as const,
  },
  {
    key: "retro",
    name: "Classic 90s Anime",
    emoji: "📼",
    desc: "Cell-shaded, grain, vintage",
    accent: "oklch(0.72 0.15 40)",
    cssFilter: "sepia(0.5) contrast(1.2) saturate(0.8)",
    bgTarget: "studio" as const,
  },
  {
    key: "dark",
    name: "Dark Fantasy",
    emoji: "🗡️",
    desc: "Muted tones, dramatic shadows",
    accent: "oklch(0.55 0.15 290)",
    cssFilter:
      "brightness(0.85) contrast(1.3) saturate(0.7) hue-rotate(250deg)",
    bgTarget: "futuristic" as const,
  },
  {
    key: "isekai",
    name: "Modern Isekai",
    emoji: "✨",
    desc: "Clean lines, saturated, light rays",
    accent: "oklch(0.75 0.22 270)",
    cssFilter: "saturate(1.7) brightness(1.05) contrast(1.1)",
    bgTarget: "fantasy" as const,
  },
];

const AUDIO_PACKS = [
  {
    id: "battle",
    emoji: "⚔️",
    name: "Battle SFX",
    desc: "Sword slashes, impact sounds, power-up effects",
    category: "sfx" as const,
    color: "oklch(0.72 0.28 25)",
  },
  {
    id: "romantic",
    emoji: "💕",
    name: "Romantic BGM",
    desc: "Soft piano, cherry blossom ambience",
    category: "music" as const,
    color: "oklch(0.78 0.22 340)",
  },
  {
    id: "epic",
    emoji: "🎵",
    name: "Epic Orchestra",
    desc: "Sweeping strings, dramatic builds",
    category: "music" as const,
    color: "oklch(0.8 0.2 60)",
  },
  {
    id: "sol",
    emoji: "☀️",
    name: "Slice-of-Life",
    desc: "School bells, gentle breeze, casual vibes",
    category: "ambient" as const,
    color: "oklch(0.75 0.2 150)",
  },
];

const VFX_ICONS: Record<string, React.ElementType> = {
  "speed-lines": Wind,
  "energy-aura": Sparkles,
  sakura: Layers,
  rain: Cloud,
  lightning: Zap,
  "screen-shake": Flame,
  halftone: Eye,
  "lens-flare": Sparkles,
};

const VFX_COLORS: Record<string, string> = {
  "speed-lines": "oklch(0.72 0.28 60)",
  "energy-aura": "oklch(0.72 0.28 200)",
  sakura: "oklch(0.78 0.22 340)",
  rain: "oklch(0.68 0.25 200)",
  lightning: "oklch(0.85 0.25 75)",
  "screen-shake": "oklch(0.72 0.28 25)",
  halftone: "oklch(0.75 0.18 290)",
  "lens-flare": "oklch(0.82 0.18 60)",
};

// ─── Preview SVG scene ────────────────────────────────────────────────────────

function PreviewScene({
  filtered,
  cssFilter,
}: { filtered: boolean; cssFilter: string }) {
  return (
    <svg
      viewBox="0 0 200 150"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={
        filtered
          ? "Anime-style landscape preview"
          : "Original landscape preview"
      }
      style={{
        width: "100%",
        height: "100%",
        display: "block",
        filter: filtered ? cssFilter : "none",
        transition: "filter 0.5s ease",
      }}
    >
      {/* Sky gradient */}
      <defs>
        <linearGradient
          id={`sky-${filtered ? "a" : "b"}`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor="#1a1a3e" />
          <stop offset="100%" stopColor="#4a3060" />
        </linearGradient>
        <linearGradient
          id={`ground-${filtered ? "a" : "b"}`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor="#2d5a27" />
          <stop offset="100%" stopColor="#1a3a16" />
        </linearGradient>
      </defs>
      {/* Sky */}
      <rect
        x="0"
        y="0"
        width="200"
        height="100"
        fill={`url(#sky-${filtered ? "a" : "b"})`}
      />
      {/* Ground */}
      <rect
        x="0"
        y="100"
        width="200"
        height="50"
        fill={`url(#ground-${filtered ? "a" : "b"})`}
      />
      {/* Mountains */}
      <polygon points="0,100 40,50 80,100" fill="#2a2a5a" opacity="0.8" />
      <polygon points="60,100 110,35 160,100" fill="#1e1e4a" opacity="0.9" />
      <polygon points="130,100 175,55 200,100" fill="#2a2a5a" opacity="0.7" />
      {/* Moon */}
      <circle cx="160" cy="25" r="14" fill="#f5e6c8" opacity="0.9" />
      <circle cx="166" cy="20" r="11" fill="#2a1a5e" />
      {/* Stars */}
      <circle cx="30" cy="15" r="1.5" fill="#fff" opacity="0.8" />
      <circle cx="70" cy="8" r="1" fill="#fff" opacity="0.6" />
      <circle cx="100" cy="20" r="1.5" fill="#fff" opacity="0.7" />
      <circle cx="140" cy="12" r="1" fill="#fff" opacity="0.9" />
      <circle cx="50" cy="30" r="1" fill="#fff" opacity="0.5" />
      {/* Tree trunk */}
      <rect x="92" y="70" width="16" height="35" fill="#3a2010" rx="2" />
      {/* Tree foliage layers */}
      <polygon points="100,30 75,75 125,75" fill="#1a4a1a" />
      <polygon points="100,45 78,80 122,80" fill="#1e5a1e" />
      <polygon points="100,60 80,90 120,90" fill="#225a22" />
      {/* Water reflection */}
      <rect
        x="0"
        y="120"
        width="200"
        height="30"
        fill="#0a1a3a"
        opacity="0.6"
        rx="0"
      />
      <path
        d="M0,125 Q25,122 50,126 Q75,130 100,125 Q125,120 150,126 Q175,130 200,125"
        fill="none"
        stroke="#3a5a8a"
        strokeWidth="1"
        opacity="0.6"
      />
      {/* Distant lights */}
      <rect
        x="20"
        y="88"
        width="4"
        height="8"
        fill="#f5c842"
        opacity="0.7"
        rx="1"
      />
      <rect
        x="30"
        y="85"
        width="4"
        height="11"
        fill="#f5c842"
        opacity="0.5"
        rx="1"
      />
      <rect
        x="170"
        y="87"
        width="5"
        height="9"
        fill="#f5c842"
        opacity="0.6"
        rx="1"
      />
    </svg>
  );
}

// ─── VFX CSS Overlay ──────────────────────────────────────────────────────────

function VFXOverlay({
  layerId,
  intensity,
}: { layerId: string; intensity: number }) {
  const alpha = intensity / 100;

  if (layerId === "speed-lines") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `repeating-conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(255,255,255,${alpha * 0.12}) 0.3deg, transparent 0.6deg)`,
          pointerEvents: "none",
        }}
      />
    );
  }

  if (layerId === "energy-aura") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          animation: "pulseGlow 1.5s ease-in-out infinite",
          boxShadow: `inset 0 0 ${20 + intensity}px oklch(0.72 0.28 200 / ${alpha * 0.5})`,
          borderRadius: "inherit",
          pointerEvents: "none",
        }}
      />
    );
  }

  if (layerId === "sakura") {
    const petals = Array.from({ length: 5 }, (_, i) => ({
      x: 15 + i * 18 + Math.sin(i * 1.5) * 10,
      delay: i * 0.4,
      size: 4 + (i % 3) * 2,
    }));
    return (
      <>
        {petals.map((p) => (
          <motion.div
            key={p.x}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50% 0 50% 0",
              background: `oklch(0.88 0.18 340 / ${alpha * 0.85})`,
              pointerEvents: "none",
            }}
            animate={{ y: [-10, 100], x: [0, 15, -8, 10], rotate: [0, 180] }}
            transition={{
              duration: 3 + p.delay,
              repeat: Number.POSITIVE_INFINITY,
              delay: p.delay,
              ease: "linear",
            }}
          />
        ))}
      </>
    );
  }

  if (layerId === "rain") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `repeating-linear-gradient(105deg, rgba(160,200,255,${alpha * 0.25}) 0px, rgba(160,200,255,${alpha * 0.25}) 1px, transparent 1px, transparent 8px)`,
          backgroundSize: "8px 8px",
          pointerEvents: "none",
        }}
      />
    );
  }

  if (layerId === "lightning") {
    return (
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          background: `rgba(255,255,200,${alpha * 0.15})`,
          pointerEvents: "none",
        }}
        animate={{ opacity: [0, alpha * 0.8, 0, 0, alpha * 0.6, 0] }}
        transition={{
          duration: 2.5,
          repeat: Number.POSITIVE_INFINITY,
          delay: 1,
        }}
      />
    );
  }

  if (layerId === "halftone") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,${alpha * 0.15}) 1px, transparent 1px)`,
          backgroundSize: "6px 6px",
          pointerEvents: "none",
        }}
      />
    );
  }

  if (layerId === "lens-flare") {
    return (
      <motion.div
        style={{
          position: "absolute",
          top: "15%",
          right: "20%",
          width: 30 + intensity,
          height: 30 + intensity,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(255,240,180,${alpha * 0.7}), transparent 70%)`,
          pointerEvents: "none",
          filter: "blur(4px)",
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
    );
  }

  return null;
}

// ─── Section Label ────────────────────────────────────────────────────────────

function SectionLabel({
  children,
  subtitle,
}: { children: React.ReactNode; subtitle?: string }) {
  return (
    <div className="mb-4">
      <h3 className="font-display font-bold text-sm uppercase tracking-widest text-foreground mb-0.5">
        {children}
      </h3>
      {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

// ─── Slider Row ───────────────────────────────────────────────────────────────

function ColorSlider({
  label,
  value,
  min,
  max,
  onChange,
  unit = "",
  color,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
  unit?: string;
  color: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground">
          {label}
        </span>
        <span className="text-xs font-mono" style={{ color }}>
          {value}
          {unit}
        </span>
      </div>
      <div className="relative h-5 flex items-center">
        <div
          className="absolute inset-x-0 h-1.5 rounded-full"
          style={{ background: "oklch(0.2 0.02 265)" }}
        />
        <div
          className="absolute left-0 h-1.5 rounded-full transition-all"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, oklch(0.28 0.04 265), ${color})`,
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="relative z-10 w-full h-5 appearance-none bg-transparent cursor-pointer"
          style={{
            // Custom thumb
            WebkitAppearance: "none",
          }}
        />
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AnimeConverter({ projectId }: AnimeConverterProps) {
  const {
    projects,
    setAnimeConfig,
    toggleVFXLayer,
    setVFXIntensity,
    setAvatar,
    setBackground,
    addSoundEffect,
  } = useStudio();

  const pd = projects.find((p) => p.project.id === projectId);
  const [sourceTab, setSourceTab] = useState<SourceTab>("generate");
  const [dragOver, setDragOver] = useState(false);
  const [selectedAudioPack, setSelectedAudioPack] = useState<string | null>(
    null,
  );

  const conversionTimerRef = useRef<ReturnType<typeof setInterval> | null>(
    null,
  );

  useEffect(() => {
    return () => {
      if (conversionTimerRef.current) clearInterval(conversionTimerRef.current);
    };
  }, []);

  if (!pd) return null;

  const animeConfig = pd.animeConfig;
  const {
    conversionStatus,
    conversionProgress,
    animeStyle,
    vfxLayers,
    colorGrade,
  } = animeConfig;

  const selectedStyle = ANIME_STYLES.find((s) => s.key === animeStyle);
  const enabledVFX = vfxLayers.filter((l) => l.enabled);

  function handleSelectStyle(key: string) {
    setAnimeConfig(projectId, { animeStyle: key });
  }

  function handleColorGradeChange(
    field: keyof typeof colorGrade,
    value: number,
  ) {
    setAnimeConfig(projectId, {
      colorGrade: { ...colorGrade, [field]: value },
    });
  }

  function handleAudioPackClick(pack: (typeof AUDIO_PACKS)[number]) {
    setSelectedAudioPack(pack.id);
    addSoundEffect(projectId, {
      name: pack.name,
      category: pack.category,
      volume: 70,
      enabled: true,
    });
    toast.success(`${pack.name} added to project!`);
  }

  function handleConvert() {
    if (conversionTimerRef.current) clearInterval(conversionTimerRef.current);

    setAnimeConfig(projectId, {
      conversionStatus: "converting",
      conversionProgress: 0,
    });

    let progress = 0;
    conversionTimerRef.current = setInterval(() => {
      progress += Math.random() * 8 + 3;
      if (progress >= 100) {
        progress = 100;
        if (conversionTimerRef.current)
          clearInterval(conversionTimerRef.current);
        setAnimeConfig(projectId, {
          conversionStatus: "done",
          conversionProgress: 100,
        });

        // Apply style to project
        if (animeStyle) {
          setAvatar(projectId, { style: "anime" });
          const style = ANIME_STYLES.find((s) => s.key === animeStyle);
          if (style) {
            setBackground(projectId, {
              sceneType: style.bgTarget,
              label:
                style.bgTarget.charAt(0).toUpperCase() +
                style.bgTarget.slice(1),
            });
          }
        }

        toast.success(
          "Anime conversion complete! Your project has been updated.",
        );
      } else {
        setAnimeConfig(projectId, { conversionProgress: Math.floor(progress) });
      }
    }, 200);
  }

  function handleReconvert() {
    setAnimeConfig(projectId, {
      conversionStatus: "idle",
      conversionProgress: 0,
    });
  }

  return (
    <div className="flex gap-6 h-full pb-8">
      {/* ── Left: Controls column ─────────────────────────────────────────── */}
      <div className="flex-1 min-w-0 space-y-7 overflow-y-auto pr-1">
        {/* ── Section A: Source Input ─────────────────────────────────────── */}
        <section>
          <SectionLabel subtitle="Choose your video source">
            Source Video
          </SectionLabel>
          <div
            className="flex rounded-xl overflow-hidden border mb-4"
            style={{ borderColor: "oklch(0.28 0.04 265)" }}
          >
            {(["generate", "upload", "url"] as SourceTab[]).map((tab, i) => {
              const labels = {
                generate: "From Project",
                upload: "Upload Video",
                url: "Video URL",
              };
              const isActive = sourceTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setSourceTab(tab);
                    setAnimeConfig(projectId, { sourceType: tab });
                  }}
                  className="flex-1 py-2.5 text-xs font-semibold transition-all duration-200"
                  style={{
                    background: isActive
                      ? "oklch(0.72 0.25 25 / 0.18)"
                      : "oklch(0.14 0.015 260)",
                    color: isActive
                      ? "oklch(0.82 0.2 25)"
                      : "oklch(0.55 0.03 260)",
                    borderRight:
                      i < 2 ? "1px solid oklch(0.28 0.04 265)" : "none",
                  }}
                >
                  {labels[tab]}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {sourceTab === "upload" && (
              <motion.div
                key="upload"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                }}
                className="flex flex-col items-center justify-center gap-3 py-10 rounded-xl border-2 border-dashed transition-all duration-200"
                style={{
                  borderColor: dragOver
                    ? "oklch(0.72 0.25 25 / 0.6)"
                    : "oklch(0.3 0.04 265)",
                  background: dragOver
                    ? "oklch(0.72 0.25 25 / 0.05)"
                    : "transparent",
                }}
              >
                <Upload size={28} style={{ color: "oklch(0.55 0.04 265)" }} />
                <div className="text-center">
                  <p className="text-sm font-medium text-muted-foreground">
                    Drop video file here
                  </p>
                  <p className="text-xs text-muted-foreground/60 mt-0.5">
                    MP4, MOV, AVI up to 2GB
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs"
                  style={{ borderColor: "oklch(0.35 0.05 265)" }}
                >
                  <Upload size={12} className="mr-1.5" /> Browse Files
                </Button>
              </motion.div>
            )}
            {sourceTab === "url" && (
              <motion.div
                key="url"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex gap-2"
              >
                <div
                  className="flex-1 flex items-center gap-2 px-3 rounded-xl border"
                  style={{
                    background: "oklch(0.15 0.018 260)",
                    borderColor: "oklch(0.28 0.04 265)",
                  }}
                >
                  <Link size={14} style={{ color: "oklch(0.5 0.03 260)" }} />
                  <input
                    type="url"
                    placeholder="https://youtube.com/watch?v=..."
                    className="flex-1 bg-transparent py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none"
                    onChange={(e) =>
                      setAnimeConfig(projectId, { sourceUrl: e.target.value })
                    }
                    value={animeConfig.sourceUrl}
                  />
                </div>
                <Button
                  size="sm"
                  className="flex-shrink-0"
                  style={{
                    background: "oklch(0.72 0.25 25 / 0.2)",
                    border: "1px solid oklch(0.72 0.25 25 / 0.4)",
                    color: "oklch(0.82 0.2 25)",
                  }}
                >
                  Load
                </Button>
              </motion.div>
            )}
            {sourceTab === "generate" && (
              <motion.div
                key="generate"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl border"
                style={{
                  background: "oklch(0.72 0.25 25 / 0.06)",
                  borderColor: "oklch(0.72 0.25 25 / 0.3)",
                }}
              >
                <Sparkles size={16} style={{ color: "oklch(0.72 0.25 25)" }} />
                <p className="text-sm text-muted-foreground">
                  Uses current project's{" "}
                  <strong className="text-foreground">avatar</strong>,{" "}
                  <strong className="text-foreground">background</strong> and{" "}
                  <strong className="text-foreground">voice</strong> settings.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* ── Section B: Anime Style Selector ────────────────────────────── */}
        <section>
          <SectionLabel subtitle="Pick a visual aesthetic for the conversion">
            Anime Style
          </SectionLabel>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {ANIME_STYLES.map((style) => {
              const isSelected = animeStyle === style.key;
              return (
                <motion.button
                  key={style.key}
                  type="button"
                  onClick={() => handleSelectStyle(style.key)}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative flex flex-col items-center gap-1.5 py-4 px-2 rounded-2xl border transition-all duration-200 overflow-hidden"
                  style={{
                    background: isSelected
                      ? `${style.accent.replace(")", " / 0.12)")}`
                      : "oklch(0.14 0.015 260)",
                    borderColor: isSelected
                      ? `${style.accent.replace(")", " / 0.5)")}`
                      : "oklch(0.22 0.03 265)",
                    boxShadow: isSelected
                      ? `0 4px 16px ${style.accent.replace(")", " / 0.2)")}`
                      : "none",
                  }}
                >
                  {isSelected && (
                    <div
                      className="absolute inset-0 opacity-10 pointer-events-none"
                      style={{
                        background: `radial-gradient(ellipse at 50% 0%, ${style.accent}, transparent 70%)`,
                      }}
                    />
                  )}
                  <span className="relative z-10 text-2xl">{style.emoji}</span>
                  <span
                    className="relative z-10 text-[11px] font-bold text-center leading-tight"
                    style={{
                      color: isSelected ? style.accent : "oklch(0.72 0.03 260)",
                    }}
                  >
                    {style.name}
                  </span>
                  <span
                    className="relative z-10 text-[9px] text-center leading-tight"
                    style={{ color: "oklch(0.48 0.03 260)" }}
                  >
                    {style.desc}
                  </span>
                  {isSelected && (
                    <motion.div
                      layoutId="styleSelector"
                      className="absolute bottom-0 left-0 right-0 h-[2px]"
                      style={{ background: style.accent }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 40,
                      }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* ── Section C: VFX Layers ────────────────────────────────────────── */}
        <section>
          <SectionLabel subtitle="Stack multiple effects for cinematic impact">
            VFX Layers
          </SectionLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {vfxLayers.map((layer) => {
              const Icon = VFX_ICONS[layer.id] ?? Sparkles;
              const color = VFX_COLORS[layer.id] ?? "oklch(0.72 0.28 330)";
              return (
                <div
                  key={layer.id}
                  className="rounded-xl border p-3 transition-all duration-200"
                  style={{
                    background: layer.enabled
                      ? `${color.replace(")", " / 0.08)")}`
                      : "oklch(0.13 0.015 258)",
                    borderColor: layer.enabled
                      ? `${color.replace(")", " / 0.35)")}`
                      : "oklch(0.22 0.03 265)",
                  }}
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <div
                      className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0"
                      style={{
                        background: layer.enabled
                          ? `${color.replace(")", " / 0.2)")}`
                          : "oklch(0.2 0.02 265)",
                      }}
                    >
                      <Icon
                        size={11}
                        style={{
                          color: layer.enabled ? color : "oklch(0.45 0.03 260)",
                        }}
                      />
                    </div>
                    <span
                      className="flex-1 text-xs font-semibold"
                      style={{
                        color: layer.enabled
                          ? "oklch(0.9 0.03 260)"
                          : "oklch(0.6 0.03 260)",
                      }}
                    >
                      {layer.name}
                    </span>
                    <Switch
                      checked={layer.enabled}
                      onCheckedChange={() =>
                        toggleVFXLayer(projectId, layer.id)
                      }
                    />
                  </div>
                  <AnimatePresence>
                    {layer.enabled && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <ColorSlider
                          label="Intensity"
                          value={layer.intensity}
                          min={0}
                          max={100}
                          onChange={(v) =>
                            setVFXIntensity(projectId, layer.id, v)
                          }
                          unit="%"
                          color={color}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Section D: Color Grading ─────────────────────────────────────── */}
        <section>
          <SectionLabel subtitle="Fine-tune the anime visual palette">
            Color Grade
          </SectionLabel>
          <div
            className="rounded-xl border p-4"
            style={{
              background: "oklch(0.13 0.015 258)",
              borderColor: "oklch(0.22 0.03 265)",
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <ColorSlider
                label="Hue Shift"
                value={colorGrade.hueShift}
                min={-180}
                max={180}
                onChange={(v) => handleColorGradeChange("hueShift", v)}
                unit="°"
                color="oklch(0.72 0.28 290)"
              />
              <ColorSlider
                label="Saturation"
                value={colorGrade.saturation}
                min={0}
                max={200}
                onChange={(v) => handleColorGradeChange("saturation", v)}
                unit="%"
                color="oklch(0.72 0.28 60)"
              />
              <ColorSlider
                label="Contrast"
                value={colorGrade.contrast}
                min={0}
                max={200}
                onChange={(v) => handleColorGradeChange("contrast", v)}
                unit="%"
                color="oklch(0.72 0.25 25)"
              />
              <ColorSlider
                label="Bloom"
                value={colorGrade.bloom}
                min={0}
                max={100}
                onChange={(v) => handleColorGradeChange("bloom", v)}
                unit="%"
                color="oklch(0.85 0.22 75)"
              />
            </div>
          </div>
        </section>

        {/* ── Section E: Anime Audio Packs ─────────────────────────────────── */}
        <section>
          <SectionLabel subtitle="Add authentic anime soundscapes to your video">
            Anime Audio Packs
          </SectionLabel>
          <div className="grid grid-cols-2 gap-3">
            {AUDIO_PACKS.map((pack) => {
              const isAdded = selectedAudioPack === pack.id;
              return (
                <motion.button
                  key={pack.id}
                  type="button"
                  onClick={() => handleAudioPackClick(pack)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex flex-col gap-1.5 p-3.5 rounded-xl border text-left transition-all duration-200"
                  style={{
                    background: isAdded
                      ? `${pack.color.replace(")", " / 0.1)")}`
                      : "oklch(0.14 0.015 260)",
                    borderColor: isAdded
                      ? `${pack.color.replace(")", " / 0.45)")}`
                      : "oklch(0.22 0.03 265)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xl">{pack.emoji}</span>
                    {isAdded && (
                      <Check size={12} style={{ color: pack.color }} />
                    )}
                  </div>
                  <span
                    className="text-xs font-bold"
                    style={{
                      color: isAdded ? pack.color : "oklch(0.78 0.03 260)",
                    }}
                  >
                    {pack.name}
                  </span>
                  <span className="text-[10px] text-muted-foreground leading-snug">
                    {pack.desc}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* ── Section G: Convert Button ─────────────────────────────────────── */}
        <section>
          <AnimatePresence mode="wait">
            {conversionStatus === "idle" && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Button
                  onClick={handleConvert}
                  className="w-full h-14 text-base font-display font-bold gap-3"
                  style={{
                    background: animeStyle
                      ? `linear-gradient(135deg, ${selectedStyle?.accent ?? "oklch(0.72 0.25 25)"}, oklch(0.6 0.28 290))`
                      : "oklch(0.22 0.03 265)",
                    color: animeStyle
                      ? "oklch(0.98 0 0)"
                      : "oklch(0.5 0.03 260)",
                    border: "none",
                    boxShadow: animeStyle
                      ? `0 4px 24px ${selectedStyle?.accent.replace(")", " / 0.35)") ?? "oklch(0.72 0.25 25 / 0.35)"}`
                      : "none",
                    transition: "all 0.3s ease",
                  }}
                  disabled={!animeStyle}
                >
                  <span className="text-xl">
                    {selectedStyle?.emoji ?? "🎬"}
                  </span>
                  {animeStyle
                    ? `Convert to ${selectedStyle?.name}`
                    : "Select an Anime Style First"}
                </Button>
                {!animeStyle && (
                  <p className="text-center text-xs text-muted-foreground mt-2">
                    Choose a style from the grid above to enable conversion
                  </p>
                )}
              </motion.div>
            )}

            {conversionStatus === "converting" && (
              <motion.div
                key="converting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-3"
              >
                <div
                  className="relative w-full h-14 rounded-2xl overflow-hidden flex items-center justify-center gap-3 border"
                  style={{
                    background: "oklch(0.14 0.015 260)",
                    borderColor: "oklch(0.35 0.08 25 / 0.5)",
                  }}
                >
                  {/* Progress fill */}
                  <motion.div
                    className="absolute inset-0 origin-left"
                    style={{
                      background: `linear-gradient(90deg, ${selectedStyle?.accent ?? "oklch(0.72 0.25 25)"} / 0.2, oklch(0.6 0.28 290 / 0.15))`,
                      width: `${conversionProgress}%`,
                    }}
                    transition={{ ease: "linear" }}
                  />
                  <Loader2
                    size={18}
                    className="animate-spin relative z-10"
                    style={{
                      color: selectedStyle?.accent ?? "oklch(0.72 0.25 25)",
                    }}
                  />
                  <span className="relative z-10 font-display font-bold text-sm text-foreground">
                    Converting… {conversionProgress}%
                  </span>
                </div>
                <div
                  className="h-1.5 rounded-full overflow-hidden"
                  style={{ background: "oklch(0.2 0.02 265)" }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      width: `${conversionProgress}%`,
                      background: `linear-gradient(90deg, ${selectedStyle?.accent ?? "oklch(0.72 0.25 25)"}, oklch(0.6 0.28 290))`,
                      transition: "width 0.2s linear",
                    }}
                  />
                </div>
              </motion.div>
            )}

            {conversionStatus === "done" && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-3"
              >
                <div
                  className="w-full h-14 rounded-2xl flex items-center justify-center gap-3 border"
                  style={{
                    background: "oklch(0.75 0.2 150 / 0.12)",
                    borderColor: "oklch(0.75 0.2 150 / 0.4)",
                  }}
                >
                  <Check
                    size={20}
                    strokeWidth={3}
                    style={{ color: "oklch(0.75 0.2 150)" }}
                  />
                  <span
                    className="font-display font-bold text-sm"
                    style={{ color: "oklch(0.85 0.18 150)" }}
                  >
                    Conversion Complete!
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 font-semibold gap-2"
                    style={{
                      background:
                        selectedStyle?.accent.replace(")", " / 0.18)") ??
                        "oklch(0.72 0.25 25 / 0.18)",
                      border: `1px solid ${selectedStyle?.accent.replace(")", " / 0.45)") ?? "oklch(0.72 0.25 25 / 0.45)"}`,
                      color: selectedStyle?.accent ?? "oklch(0.82 0.2 25)",
                    }}
                  >
                    <Check size={13} />
                    Applied to Project
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleReconvert}
                    className="gap-1.5 text-muted-foreground hover:text-foreground"
                  >
                    <RefreshCw size={13} />
                    Re-convert
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>

      {/* ── Right: Preview Panel ──────────────────────────────────────────── */}
      <div
        className="hidden lg:flex flex-col flex-shrink-0 w-72 rounded-2xl overflow-hidden border"
        style={{
          background: "oklch(0.12 0.015 260)",
          borderColor: "oklch(0.22 0.03 265)",
          height: "fit-content",
          position: "sticky",
          top: 0,
        }}
      >
        {/* Preview header */}
        <div
          className="px-4 py-3 flex items-center gap-2 border-b"
          style={{
            background: "oklch(0.14 0.018 260)",
            borderColor: "oklch(0.22 0.03 265)",
          }}
        >
          <Eye
            size={14}
            style={{ color: selectedStyle?.accent ?? "oklch(0.55 0.03 260)" }}
          />
          <span className="text-xs font-bold text-foreground">
            {animeStyle ? `${selectedStyle?.name} Preview` : "Live Preview"}
          </span>
          {animeStyle && (
            <span
              className="ml-auto text-[10px] px-2 py-0.5 rounded-full font-medium"
              style={{
                background:
                  selectedStyle?.accent.replace(")", " / 0.15)") ??
                  "transparent",
                color: selectedStyle?.accent ?? "oklch(0.55 0.03 260)",
              }}
            >
              {selectedStyle?.emoji} Active
            </span>
          )}
        </div>

        {/* Split preview */}
        <div
          className="relative overflow-hidden"
          style={{ aspectRatio: "4/3" }}
        >
          {/* Left half: original */}
          <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
            <PreviewScene filtered={false} cssFilter="" />
            {/* Original label */}
            <div
              className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider"
              style={{
                background: "oklch(0.1 0.01 260 / 0.75)",
                color: "oklch(0.65 0.03 260)",
              }}
            >
              Original
            </div>
          </div>

          {/* Right half: filtered */}
          <div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden">
            <PreviewScene
              filtered={!!animeStyle}
              cssFilter={selectedStyle?.cssFilter ?? ""}
            />
            {/* VFX overlays */}
            <div className="absolute inset-0">
              {enabledVFX.map((layer) => (
                <VFXOverlay
                  key={layer.id}
                  layerId={layer.id}
                  intensity={layer.intensity}
                />
              ))}
            </div>
            {/* Anime label */}
            <div
              className="absolute top-2 right-2 px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider"
              style={{
                background: animeStyle
                  ? `${selectedStyle?.accent.replace(")", " / 0.25)") ?? "oklch(0.1 0.01 260 / 0.75)"}`
                  : "oklch(0.1 0.01 260 / 0.75)",
                color: animeStyle
                  ? (selectedStyle?.accent ?? "oklch(0.65 0.03 260)")
                  : "oklch(0.65 0.03 260)",
              }}
            >
              {animeStyle ? selectedStyle?.name : "Anime"}
            </div>
          </div>

          {/* Center divider + handle */}
          <div
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] flex flex-col items-center justify-center gap-0.5 z-20"
            style={{ background: "oklch(0.95 0 0 / 0.9)" }}
          >
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center"
              style={{
                background: "oklch(0.95 0 0)",
                boxShadow: "0 0 8px oklch(0 0 0 / 0.5)",
              }}
            >
              <svg
                viewBox="0 0 12 12"
                width="10"
                height="10"
                fill="none"
                role="img"
                aria-label="Split view handle"
              >
                <path
                  d="M3 6H1M11 6H9M6 3V1M6 11V9"
                  stroke="oklch(0.3 0.03 260)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Preview info */}
        <div className="p-4 space-y-3">
          {/* Active VFX chips */}
          {enabledVFX.length > 0 && (
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1.5 font-semibold">
                Active VFX
              </p>
              <div className="flex flex-wrap gap-1.5">
                {enabledVFX.map((layer) => {
                  const color = VFX_COLORS[layer.id] ?? "oklch(0.72 0.28 330)";
                  return (
                    <span
                      key={layer.id}
                      className="px-2 py-0.5 rounded-full text-[10px] font-medium"
                      style={{
                        background: color.replace(")", " / 0.12)"),
                        color,
                      }}
                    >
                      {layer.name}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Style info */}
          {selectedStyle && (
            <div
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl"
              style={{
                background: selectedStyle.accent.replace(")", " / 0.08)"),
                border: `1px solid ${selectedStyle.accent.replace(")", " / 0.25)")}`,
              }}
            >
              <span className="text-lg">{selectedStyle.emoji}</span>
              <div>
                <p
                  className="text-xs font-bold"
                  style={{ color: selectedStyle.accent }}
                >
                  {selectedStyle.name}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {selectedStyle.desc}
                </p>
              </div>
            </div>
          )}

          {!selectedStyle && (
            <p className="text-xs text-muted-foreground text-center py-2">
              Select a style to see the live preview
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
