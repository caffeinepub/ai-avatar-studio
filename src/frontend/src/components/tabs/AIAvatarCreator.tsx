import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { type ExtendedAvatarConfig, useStudio } from "@/context/StudioContext";
import { Loader2, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

interface AIAvatarCreatorProps {
  projectId: string;
}

const ACCENT = "oklch(0.78 0.28 280)";

// ─── Preset Characters ────────────────────────────────────────────────────────

const PRESETS: Array<{
  label: string;
  emoji: string;
  config: Partial<ExtendedAvatarConfig>;
}> = [
  {
    label: "Hero Warrior",
    emoji: "🦸",
    config: {
      faceShape: "oval",
      eyeStyle: "normal",
      eyeColor: "#7A4B2C",
      noseStyle: "medium",
      mouthExpression: "serious",
      eyebrows: "angry",
      bodyType: "athletic",
      hasGlasses: false,
      hatStyle: "none",
      hasEarrings: false,
      hasNecklace: false,
      hasScars: false,
      hasTattoos: false,
      hasFreckles: false,
      hasGlowingEyes: false,
      auraColor: "#FFD700",
      outfitCategory: "fantasy-armor",
      aiDescription: "Hero warrior with gold aura",
    },
  },
  {
    label: "Cute Chibi Girl",
    emoji: "🎀",
    config: {
      faceShape: "round",
      eyeStyle: "round-cute",
      eyeColor: "#1B4FD8",
      noseStyle: "small",
      mouthExpression: "happy",
      eyebrows: "thin",
      bodyType: "chibi",
      hasGlasses: false,
      hatStyle: "anime-band",
      hasEarrings: true,
      hasNecklace: true,
      hasScars: false,
      hasTattoos: false,
      hasFreckles: true,
      hasGlowingEyes: false,
      auraColor: "transparent",
      outfitCategory: "school-uniform",
      aiDescription: "Cute chibi girl with anime-band",
    },
  },
  {
    label: "Business Man",
    emoji: "💼",
    config: {
      faceShape: "square",
      eyeStyle: "almond",
      eyeColor: "#1A1A1A",
      noseStyle: "medium",
      mouthExpression: "neutral",
      eyebrows: "thick",
      bodyType: "slim",
      hasGlasses: true,
      hatStyle: "none",
      hasEarrings: false,
      hasNecklace: false,
      hasScars: false,
      hasTattoos: false,
      hasFreckles: false,
      hasGlowingEyes: false,
      auraColor: "transparent",
      outfitCategory: "business",
      aiDescription: "Professional business man with glasses",
    },
  },
  {
    label: "Anime Schoolgirl",
    emoji: "⛩️",
    config: {
      faceShape: "oval",
      eyeStyle: "large-anime",
      eyeColor: "#2D8C4E",
      noseStyle: "small",
      mouthExpression: "happy",
      eyebrows: "arched",
      bodyType: "slim",
      hasGlasses: false,
      hatStyle: "anime-band",
      hasEarrings: true,
      hasNecklace: false,
      hasScars: false,
      hasTattoos: false,
      hasFreckles: false,
      hasGlowingEyes: false,
      auraColor: "transparent",
      outfitCategory: "school-uniform",
      aiDescription: "Anime schoolgirl with large eyes",
    },
  },
  {
    label: "Fantasy Mage",
    emoji: "🧙",
    config: {
      faceShape: "heart",
      eyeStyle: "large-anime",
      eyeColor: "#8B5CF6",
      noseStyle: "pointed",
      mouthExpression: "serious",
      eyebrows: "flat",
      bodyType: "slim",
      hasGlasses: false,
      hatStyle: "crown",
      hasEarrings: false,
      hasNecklace: true,
      hasScars: false,
      hasTattoos: false,
      hasFreckles: false,
      hasGlowingEyes: true,
      auraColor: "#8B5CF6",
      outfitCategory: "royal",
      aiDescription: "Fantasy mage with purple glowing eyes",
    },
  },
  {
    label: "Villain Dark Lord",
    emoji: "😈",
    config: {
      faceShape: "diamond",
      eyeStyle: "narrow",
      eyeColor: "#CC2936",
      noseStyle: "wide",
      mouthExpression: "smirk",
      eyebrows: "angry",
      bodyType: "muscular",
      hasGlasses: false,
      hatStyle: "crown",
      hasEarrings: false,
      hasNecklace: false,
      hasScars: true,
      hasTattoos: false,
      hasFreckles: false,
      hasGlowingEyes: true,
      auraColor: "#CC2936",
      outfitCategory: "sci-fi",
      aiDescription: "Dark lord villain with red glowing eyes",
    },
  },
];

// ─── SVG Avatar Preview ───────────────────────────────────────────────────────

function AvatarPreviewSVG({ cfg }: { cfg: ExtendedAvatarConfig }) {
  // Face shape dimensions
  const faceProps: Record<string, { rx: number; ry: number }> = {
    round: { rx: 72, ry: 72 },
    oval: { rx: 62, ry: 78 },
    square: { rx: 68, ry: 68 },
    heart: { rx: 64, ry: 72 },
    diamond: { rx: 55, ry: 80 },
  };
  const face = faceProps[cfg.faceShape] ?? faceProps.oval;

  // Body width
  const bodyWidthMap: Record<string, number> = {
    slim: 90,
    athletic: 110,
    curvy: 115,
    muscular: 130,
    chibi: 80,
  };
  const bodyWidth = bodyWidthMap[cfg.bodyType] ?? 110;
  const isChibi = cfg.bodyType === "chibi";
  const bodyHeight = isChibi ? 90 : 140;
  const bodyY = isChibi ? 310 : 300;

  // Outfit colors
  const outfitColors: Record<string, { fill: string; stroke: string }> = {
    casual: { fill: "#3B5BDB", stroke: "#2C4AC8" },
    business: { fill: "#1C1C2E", stroke: "#2D2D45" },
    "fantasy-armor": { fill: "#8B6914", stroke: "#A07820" },
    "school-uniform": { fill: "#1B4FD8", stroke: "#1A3FAA" },
    ninja: { fill: "#111111", stroke: "#222222" },
    samurai: { fill: "#6B2D2D", stroke: "#832F2F" },
    "sci-fi": { fill: "#0D3B5E", stroke: "#0F4A75" },
    royal: { fill: "#4A0E6B", stroke: "#5A1280" },
    sports: { fill: "#C42B1C", stroke: "#A82318" },
    "traditional-indian": { fill: "#D4730A", stroke: "#C26108" },
  };
  const outfit = outfitColors[cfg.outfitCategory] ?? outfitColors.casual;

  // Aura color
  const aura =
    cfg.auraColor && cfg.auraColor !== "transparent" ? cfg.auraColor : null;

  // Eye dimensions
  const eyeStyleProps = {
    normal: { ry: 8, rx: 10 },
    "large-anime": { ry: 14, rx: 12 },
    almond: { ry: 6, rx: 12 },
    narrow: { ry: 4, rx: 11 },
    "round-cute": { ry: 12, rx: 12 },
  };
  const eyes = eyeStyleProps[cfg.eyeStyle] ?? eyeStyleProps.normal;

  return (
    <svg
      viewBox="0 0 240 480"
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      style={{ maxHeight: "400px" }}
      role="img"
      aria-label="Avatar Preview"
    >
      <defs>
        {/* Glow filter for glowing eyes */}
        <filter id="eye-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {/* Aura gradient */}
        {aura && (
          <radialGradient id="aura-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={aura} stopOpacity="0.3" />
            <stop offset="100%" stopColor={aura} stopOpacity="0" />
          </radialGradient>
        )}
      </defs>

      {/* Aura */}
      {aura && (
        <ellipse
          cx="120"
          cy="240"
          rx="110"
          ry="220"
          fill="url(#aura-gradient)"
        />
      )}

      {/* Body */}
      <rect
        x={120 - bodyWidth / 2}
        y={bodyY}
        width={bodyWidth}
        height={bodyHeight}
        rx={isChibi ? 30 : 18}
        fill={outfit.fill}
        stroke={outfit.stroke}
        strokeWidth="2"
      />

      {/* Neck */}
      <rect
        x="108"
        y={isChibi ? 295 : 280}
        width="24"
        height={isChibi ? 20 : 24}
        rx="8"
        fill="#C8956C"
      />

      {/* Face */}
      <ellipse
        cx="120"
        cy="210"
        rx={face.rx}
        ry={face.ry}
        fill="#C8956C"
        stroke="#B5804E"
        strokeWidth="1.5"
      />

      {/* Freckles */}
      {cfg.hasFreckles &&
        [
          [100, 220],
          [108, 225],
          [116, 222],
          [124, 222],
          [132, 225],
          [140, 220],
        ].map(([fx, fy]) => (
          <circle
            key={`freckle-${fx}-${fy}`}
            cx={fx}
            cy={fy}
            r="2.5"
            fill="#A0522D"
            opacity="0.5"
          />
        ))}

      {/* Scar */}
      {cfg.hasScars && (
        <line
          x1="128"
          y1="196"
          x2="140"
          y2="216"
          stroke="#8B0000"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.7"
        />
      )}

      {/* Eyebrows */}
      {cfg.eyebrows === "thin" && (
        <>
          <path
            d="M88 186 Q100 182 112 186"
            stroke="#5C3D2E"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M128 186 Q140 182 152 186"
            stroke="#5C3D2E"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
        </>
      )}
      {cfg.eyebrows === "thick" && (
        <>
          <path
            d="M86 186 Q100 181 114 186"
            stroke="#3D2B1F"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M126 186 Q140 181 154 186"
            stroke="#3D2B1F"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
        </>
      )}
      {cfg.eyebrows === "arched" && (
        <>
          <path
            d="M88 189 Q100 180 112 187"
            stroke="#3D2B1F"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M128 187 Q140 180 152 189"
            stroke="#3D2B1F"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        </>
      )}
      {cfg.eyebrows === "flat" && (
        <>
          <line
            x1="88"
            y1="186"
            x2="112"
            y2="186"
            stroke="#3D2B1F"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="128"
            y1="186"
            x2="152"
            y2="186"
            stroke="#3D2B1F"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </>
      )}
      {cfg.eyebrows === "angry" && (
        <>
          <path
            d="M88 188 Q100 183 112 189"
            stroke="#3D2B1F"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M128 189 Q140 183 152 188"
            stroke="#3D2B1F"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Eyes — glow backdrop */}
      {cfg.hasGlowingEyes && (
        <>
          <ellipse
            cx="100"
            cy="205"
            rx={eyes.rx + 4}
            ry={eyes.ry + 4}
            fill={cfg.eyeColor}
            opacity="0.4"
            filter="url(#eye-glow)"
          />
          <ellipse
            cx="140"
            cy="205"
            rx={eyes.rx + 4}
            ry={eyes.ry + 4}
            fill={cfg.eyeColor}
            opacity="0.4"
            filter="url(#eye-glow)"
          />
        </>
      )}

      {/* Eye whites */}
      <ellipse
        cx="100"
        cy="205"
        rx={eyes.rx + 2}
        ry={eyes.ry + 2}
        fill="white"
      />
      <ellipse
        cx="140"
        cy="205"
        rx={eyes.rx + 2}
        ry={eyes.ry + 2}
        fill="white"
      />

      {/* Irises */}
      <ellipse
        cx="100"
        cy="205"
        rx={eyes.rx}
        ry={eyes.ry}
        fill={cfg.eyeColor}
      />
      <ellipse
        cx="140"
        cy="205"
        rx={eyes.rx}
        ry={eyes.ry}
        fill={cfg.eyeColor}
      />

      {/* Pupils */}
      <ellipse
        cx="100"
        cy="205"
        rx={Math.max(4, eyes.rx - 4)}
        ry={Math.max(4, eyes.ry - 3)}
        fill="#1A0A00"
      />
      <ellipse
        cx="140"
        cy="205"
        rx={Math.max(4, eyes.rx - 4)}
        ry={Math.max(4, eyes.ry - 3)}
        fill="#1A0A00"
      />

      {/* Eye shine dots */}
      <circle cx="104" cy="201" r="2.5" fill="white" opacity="0.9" />
      <circle cx="144" cy="201" r="2.5" fill="white" opacity="0.9" />
      {cfg.eyeStyle === "large-anime" && (
        <>
          <circle cx="96" cy="208" r="1.5" fill="white" opacity="0.5" />
          <circle cx="136" cy="208" r="1.5" fill="white" opacity="0.5" />
        </>
      )}

      {/* Nose */}
      {cfg.noseStyle === "small" && (
        <path
          d="M118 222 Q120 226 122 222"
          stroke="#A0664C"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
      )}
      {cfg.noseStyle === "medium" && (
        <path
          d="M116 222 Q120 228 124 222"
          stroke="#A0664C"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
      )}
      {cfg.noseStyle === "wide" && (
        <path
          d="M112 222 Q120 230 128 222"
          stroke="#A0664C"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      )}
      {cfg.noseStyle === "pointed" && (
        <path
          d="M120 218 L116 228 Q120 226 124 228 Z"
          fill="#A0664C"
          opacity="0.6"
        />
      )}

      {/* Mouth */}
      {cfg.mouthExpression === "happy" && (
        <path
          d="M108 235 Q120 246 132 235"
          stroke="#8B4A3A"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      )}
      {cfg.mouthExpression === "neutral" && (
        <line
          x1="110"
          y1="237"
          x2="130"
          y2="237"
          stroke="#8B4A3A"
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
      {cfg.mouthExpression === "serious" && (
        <path
          d="M110 238 Q120 235 130 238"
          stroke="#8B4A3A"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      )}
      {cfg.mouthExpression === "smirk" && (
        <path
          d="M110 237 Q122 234 132 240"
          stroke="#8B4A3A"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      )}
      {cfg.mouthExpression === "open" && (
        <>
          <path
            d="M108 234 Q120 246 132 234"
            stroke="#8B4A3A"
            strokeWidth="2"
            fill="#C0746A"
            strokeLinecap="round"
          />
          <ellipse cx="120" cy="240" rx="10" ry="6" fill="#C0746A" />
        </>
      )}

      {/* Glasses */}
      {cfg.hasGlasses && (
        <g stroke="#4A4A4A" strokeWidth="1.5" fill="none">
          <circle cx="100" cy="205" r="16" />
          <circle cx="140" cy="205" r="16" />
          <line x1="116" y1="205" x2="124" y2="205" />
          <line x1="84" y1="205" x2="76" y2="200" />
          <line x1="156" y1="205" x2="164" y2="200" />
        </g>
      )}

      {/* Earrings */}
      {cfg.hasEarrings && (
        <>
          <circle
            cx={120 - face.rx - 2}
            cy="218"
            r="4"
            fill="#FFD700"
            stroke="#DAA520"
            strokeWidth="1"
          />
          <circle
            cx={120 + face.rx + 2}
            cy="218"
            r="4"
            fill="#FFD700"
            stroke="#DAA520"
            strokeWidth="1"
          />
        </>
      )}

      {/* Necklace */}
      {cfg.hasNecklace && (
        <path
          d={`M${120 - bodyWidth / 2 + 20} ${bodyY + 10} Q120 ${bodyY + 25} ${120 + bodyWidth / 2 - 20} ${bodyY + 10}`}
          stroke="#FFD700"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      )}

      {/* Hat / Head accessories */}
      {cfg.hatStyle === "cap" && (
        <>
          <ellipse cx="120" cy="138" rx="75" ry="16" fill="#1C1C2E" />
          <path d="M50 138 Q120 100 190 138" fill="#2D2D45" />
          <rect x="170" y="130" width="30" height="10" rx="4" fill="#1C1C2E" />
        </>
      )}
      {cfg.hatStyle === "anime-band" && (
        <>
          <rect x="60" y="144" width="120" height="18" rx="6" fill="#E74C3C" />
          <rect x="96" y="140" width="48" height="10" rx="4" fill="#C0392B" />
        </>
      )}
      {cfg.hatStyle === "crown" && (
        <path
          d="M70 148 L84 128 L100 144 L120 120 L140 144 L156 128 L170 148 Z"
          fill="#FFD700"
          stroke="#DAA520"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      )}

      {/* Tattoo hint */}
      {cfg.hasTattoos && (
        <path
          d={`M${120 + bodyWidth / 2 - 20} ${bodyY + 30} Q${120 + bodyWidth / 2 - 10} ${bodyY + 20} ${120 + bodyWidth / 2} ${bodyY + 35}`}
          stroke="#333"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />
      )}
    </svg>
  );
}

// ─── Option Button ─────────────────────────────────────────────────────────────

function OptionBtn({
  label,
  active,
  onClick,
}: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-150 cursor-pointer"
      style={{
        background: active
          ? `${ACCENT.replace(")", " / 0.18)")}`
          : "oklch(0.16 0.02 280)",
        borderColor: active ? ACCENT : "oklch(0.28 0.05 280)",
        color: active ? ACCENT : "oklch(0.65 0.04 280)",
        boxShadow: active
          ? `0 0 12px ${ACCENT.replace(")", " / 0.2)")}`
          : "none",
      }}
    >
      {label}
    </button>
  );
}

// ─── Section Header ────────────────────────────────────────────────────────────

function SectionHeader({ title }: { title: string }) {
  return (
    <h3
      className="text-xs uppercase tracking-widest font-bold mb-3"
      style={{ color: "oklch(0.55 0.05 280)" }}
    >
      {title}
    </h3>
  );
}

// ─── Color Swatch ─────────────────────────────────────────────────────────────

function ColorSwatch({
  color,
  active,
  onClick,
}: { color: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-7 h-7 rounded-lg border-2 transition-all duration-150 cursor-pointer hover:scale-110"
      style={{
        background:
          color === "transparent"
            ? "linear-gradient(135deg, #ccc 25%, transparent 25%, transparent 75%, #ccc 75%), linear-gradient(135deg, #ccc 25%, #fff 25%, #fff 75%, #ccc 75%)"
            : color,
        backgroundSize: color === "transparent" ? "8px 8px" : undefined,
        borderColor: active ? ACCENT : "oklch(0.3 0.04 280)",
        boxShadow: active ? `0 0 0 2px ${ACCENT}` : "none",
      }}
    />
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AIAvatarCreator({ projectId }: AIAvatarCreatorProps) {
  const { projects, setExtendedAvatar, setAvatar } = useStudio();
  const pd = projects.find((p) => p.project.id === projectId);

  const [cfg, setCfg] = useState<ExtendedAvatarConfig>(
    pd?.extendedAvatar ?? {
      faceShape: "oval",
      eyeStyle: "normal",
      eyeColor: "#3D2B1F",
      noseStyle: "medium",
      mouthExpression: "happy",
      eyebrows: "arched",
      bodyType: "athletic",
      hasGlasses: false,
      hatStyle: "none",
      hasEarrings: false,
      hasNecklace: false,
      hasScars: false,
      hasTattoos: false,
      hasFreckles: false,
      hasGlowingEyes: false,
      auraColor: "transparent",
      outfitCategory: "casual",
      aiDescription: "",
      generationStatus: "idle",
    },
  );

  const [aiInput, setAiInput] = useState("");

  function update(patch: Partial<ExtendedAvatarConfig>) {
    setCfg((prev) => {
      const next = { ...prev, ...patch };
      setExtendedAvatar(projectId, next);
      return next;
    });
  }

  function applyPreset(preset: (typeof PRESETS)[number]) {
    const next = { ...cfg, ...preset.config };
    setCfg(next);
    setExtendedAvatar(projectId, next);
  }

  async function generateFromDescription() {
    if (!aiInput.trim()) return;
    const desc = aiInput.toLowerCase();
    update({ generationStatus: "generating", aiDescription: aiInput });

    await new Promise((r) => setTimeout(r, 2000));

    const patch: Partial<ExtendedAvatarConfig> = {
      generationStatus: "done",
      aiDescription: aiInput,
    };

    if (desc.includes("anime") || desc.includes("manga"))
      patch.eyeStyle = "large-anime";
    if (
      desc.includes("warrior") ||
      desc.includes("armor") ||
      desc.includes("knight")
    )
      patch.outfitCategory = "fantasy-armor";
    if (desc.includes("ninja")) patch.outfitCategory = "ninja";
    if (desc.includes("samurai")) patch.outfitCategory = "samurai";
    if (desc.includes("school")) patch.outfitCategory = "school-uniform";
    if (desc.includes("business") || desc.includes("suit"))
      patch.outfitCategory = "business";
    if (
      desc.includes("royal") ||
      desc.includes("king") ||
      desc.includes("queen")
    )
      patch.outfitCategory = "royal";
    if (
      desc.includes("traditional") ||
      desc.includes("india") ||
      desc.includes("saree")
    )
      patch.outfitCategory = "traditional-indian";
    if (desc.includes("chibi") || desc.includes("cute small"))
      patch.bodyType = "chibi";
    if (desc.includes("muscular") || desc.includes("buff"))
      patch.bodyType = "muscular";
    if (desc.includes("slim") || desc.includes("thin")) patch.bodyType = "slim";
    if (desc.includes("glasses")) patch.hasGlasses = true;
    if (desc.includes("crown")) patch.hatStyle = "crown";
    if (desc.includes("scar")) patch.hasScars = true;
    if (desc.includes("glowing")) patch.hasGlowingEyes = true;
    if (desc.includes("red")) patch.eyeColor = "#CC2936";
    if (desc.includes("blue")) patch.eyeColor = "#1B4FD8";
    if (desc.includes("green")) patch.eyeColor = "#2D8C4E";
    if (desc.includes("purple")) {
      patch.eyeColor = "#8B5CF6";
      patch.auraColor = "#8B5CF6";
    }
    if (desc.includes("silver") || desc.includes("white hair"))
      patch.eyeColor = "#888888";
    if (desc.includes("dark") || desc.includes("villain")) {
      patch.mouthExpression = "smirk";
      patch.eyebrows = "angry";
    }
    if (desc.includes("happy") || desc.includes("smile"))
      patch.mouthExpression = "happy";
    if (desc.includes("serious")) patch.mouthExpression = "serious";

    update(patch);
    toast.success("Avatar generated! ✨");
  }

  function saveToProject() {
    setExtendedAvatar(projectId, cfg);
    const styleMap: Record<string, "cartoon" | "realistic" | "anime" | "3d"> = {
      "school-uniform": "anime",
      "fantasy-armor": "realistic",
      "sci-fi": "3d",
    };
    setAvatar(projectId, {
      outfitStyle: cfg.outfitCategory
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase()),
      style: styleMap[cfg.outfitCategory] ?? "realistic",
    });
    toast.success("Avatar saved to project! 🎭");
  }

  const eyeColors = [
    "#1A1A1A",
    "#3D2B1F",
    "#1B4FD8",
    "#2D8C4E",
    "#CC2936",
    "#8B5CF6",
    "#888888",
    "#C88020",
  ];
  const auraColors = [
    "transparent",
    "#FFD700",
    "#8B5CF6",
    "#1B4FD8",
    "#CC2936",
    "#2D8C4E",
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* ── Left Column: Controls ── */}
      <div className="flex-1 space-y-6 overflow-y-auto">
        {/* AI Description */}
        <div
          className="rounded-2xl border p-5"
          style={{
            background: "oklch(0.14 0.025 280)",
            borderColor: `${ACCENT.replace(")", " / 0.3)")}`,
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={16} style={{ color: ACCENT }} />
            <h3 className="font-semibold text-sm" style={{ color: ACCENT }}>
              AI Generate from Description
            </h3>
          </div>
          <Textarea
            value={aiInput}
            onChange={(e) => setAiInput(e.target.value)}
            placeholder="e.g. Tall female warrior with glowing red eyes, fantasy armor, anime style, silver hair..."
            className="min-h-[80px] resize-none border bg-transparent text-sm text-foreground placeholder:text-muted-foreground/50 focus-visible:ring-1 mb-3"
            style={{ borderColor: "oklch(0.28 0.06 280)" }}
            rows={3}
          />
          <Button
            onClick={generateFromDescription}
            disabled={cfg.generationStatus === "generating" || !aiInput.trim()}
            className="w-full font-semibold rounded-xl gap-2"
            style={{
              background: `linear-gradient(135deg, ${ACCENT}, oklch(0.68 0.28 330))`,
              color: "oklch(0.98 0 0)",
              border: "none",
            }}
          >
            {cfg.generationStatus === "generating" ? (
              <>
                <Loader2 size={14} className="animate-spin" /> Generating...
              </>
            ) : (
              <>
                <Sparkles size={14} /> Generate Avatar ✨
              </>
            )}
          </Button>
        </div>

        {/* Preset Characters */}
        <div
          className="rounded-2xl border p-5"
          style={{
            background: "oklch(0.13 0.02 280)",
            borderColor: "oklch(0.26 0.05 280)",
          }}
        >
          <SectionHeader title="Preset Characters" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
            {PRESETS.map((p) => (
              <motion.button
                key={p.label}
                type="button"
                onClick={() => applyPreset(p)}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex flex-col items-center gap-2 p-3.5 rounded-xl border transition-all cursor-pointer"
                style={{
                  background: "oklch(0.17 0.03 280)",
                  borderColor: "oklch(0.28 0.05 280)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor =
                    ACCENT;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor =
                    "oklch(0.28 0.05 280)";
                }}
              >
                <span className="text-2xl">{p.emoji}</span>
                <span className="text-xs font-medium text-foreground text-center leading-tight">
                  {p.label}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Face & Features */}
        <div
          className="rounded-2xl border p-5 space-y-4"
          style={{
            background: "oklch(0.13 0.02 280)",
            borderColor: "oklch(0.26 0.05 280)",
          }}
        >
          <SectionHeader title="Face & Features" />

          <div>
            <p className="text-xs text-muted-foreground mb-2">Face Shape</p>
            <div className="flex flex-wrap gap-2">
              {(["round", "oval", "square", "heart", "diamond"] as const).map(
                (s) => (
                  <OptionBtn
                    key={s}
                    label={s}
                    active={cfg.faceShape === s}
                    onClick={() => update({ faceShape: s })}
                  />
                ),
              )}
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-2">Eye Style</p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  "normal",
                  "large-anime",
                  "almond",
                  "narrow",
                  "round-cute",
                ] as const
              ).map((s) => (
                <OptionBtn
                  key={s}
                  label={s.replace("-", " ")}
                  active={cfg.eyeStyle === s}
                  onClick={() => update({ eyeStyle: s })}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-2">Eye Color</p>
            <div className="flex gap-2 flex-wrap">
              {eyeColors.map((c) => (
                <ColorSwatch
                  key={c}
                  color={c}
                  active={cfg.eyeColor === c}
                  onClick={() => update({ eyeColor: c })}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-2">Nose Style</p>
            <div className="flex flex-wrap gap-2">
              {(["small", "medium", "wide", "pointed"] as const).map((s) => (
                <OptionBtn
                  key={s}
                  label={s}
                  active={cfg.noseStyle === s}
                  onClick={() => update({ noseStyle: s })}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-2">
              Mouth Expression
            </p>
            <div className="flex flex-wrap gap-2">
              {(["happy", "neutral", "serious", "smirk", "open"] as const).map(
                (s) => (
                  <OptionBtn
                    key={s}
                    label={s}
                    active={cfg.mouthExpression === s}
                    onClick={() => update({ mouthExpression: s })}
                  />
                ),
              )}
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-2">Eyebrows</p>
            <div className="flex flex-wrap gap-2">
              {(["thin", "thick", "arched", "flat", "angry"] as const).map(
                (s) => (
                  <OptionBtn
                    key={s}
                    label={s}
                    active={cfg.eyebrows === s}
                    onClick={() => update({ eyebrows: s })}
                  />
                ),
              )}
            </div>
          </div>
        </div>

        {/* Body & Outfit */}
        <div
          className="rounded-2xl border p-5 space-y-4"
          style={{
            background: "oklch(0.13 0.02 280)",
            borderColor: "oklch(0.26 0.05 280)",
          }}
        >
          <SectionHeader title="Body & Outfit" />

          <div>
            <p className="text-xs text-muted-foreground mb-2">Body Type</p>
            <div className="flex flex-wrap gap-2">
              {(
                ["slim", "athletic", "curvy", "muscular", "chibi"] as const
              ).map((s) => (
                <OptionBtn
                  key={s}
                  label={s}
                  active={cfg.bodyType === s}
                  onClick={() => update({ bodyType: s })}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-2">
              Outfit Category
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  "casual",
                  "business",
                  "fantasy-armor",
                  "school-uniform",
                  "ninja",
                  "samurai",
                  "sci-fi",
                  "royal",
                  "sports",
                  "traditional-indian",
                ] as const
              ).map((s) => (
                <OptionBtn
                  key={s}
                  label={s.replace(/-/g, " ")}
                  active={cfg.outfitCategory === s}
                  onClick={() => update({ outfitCategory: s })}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Accessories & Effects */}
        <div
          className="rounded-2xl border p-5 space-y-4"
          style={{
            background: "oklch(0.13 0.02 280)",
            borderColor: "oklch(0.26 0.05 280)",
          }}
        >
          <SectionHeader title="Accessories & Effects" />

          <div className="grid grid-cols-2 gap-3">
            {(
              [
                { key: "hasGlasses", label: "Glasses 👓" },
                { key: "hasEarrings", label: "Earrings 💎" },
                { key: "hasNecklace", label: "Necklace 📿" },
                { key: "hasScars", label: "Scars ⚔️" },
                { key: "hasTattoos", label: "Tattoos 🖊️" },
                { key: "hasFreckles", label: "Freckles ✨" },
                { key: "hasGlowingEyes", label: "Glowing Eyes 👁️" },
              ] as const
            ).map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{label}</span>
                <Switch
                  checked={cfg[key] as boolean}
                  onCheckedChange={(checked) => update({ [key]: checked })}
                />
              </div>
            ))}
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-2">Hat Style</p>
            <div className="flex flex-wrap gap-2">
              {(["none", "cap", "anime-band", "crown"] as const).map((s) => (
                <OptionBtn
                  key={s}
                  label={s.replace("-", " ")}
                  active={cfg.hatStyle === s}
                  onClick={() => update({ hatStyle: s })}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-2">Aura Color</p>
            <div className="flex gap-2 flex-wrap">
              {auraColors.map((c) => (
                <ColorSwatch
                  key={c}
                  color={c}
                  active={cfg.auraColor === c}
                  onClick={() => update({ auraColor: c })}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Save Button */}
        <motion.button
          type="button"
          onClick={saveToProject}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2"
          style={{
            background: `linear-gradient(135deg, ${ACCENT}, oklch(0.68 0.28 330))`,
            color: "oklch(0.98 0 0)",
            boxShadow: `0 8px 28px ${ACCENT.replace(")", " / 0.35)")}`,
          }}
        >
          🎭 Save Avatar to Project
        </motion.button>
      </div>

      {/* ── Right Column: Live Preview ── */}
      <div className="w-full lg:w-72 lg:flex-shrink-0">
        <div
          className="sticky top-0 rounded-2xl border overflow-hidden"
          style={{
            background: "oklch(0.13 0.025 280)",
            borderColor: `${ACCENT.replace(")", " / 0.3)")}`,
          }}
        >
          {/* Preview header */}
          <div
            className="px-4 py-3 border-b flex items-center justify-between"
            style={{ borderColor: "oklch(0.22 0.04 280)" }}
          >
            <span
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: ACCENT }}
            >
              Live Preview
            </span>
            <div className="flex gap-1.5">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: "oklch(0.75 0.2 150)" }}
              />
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: "oklch(0.8 0.2 60)" }}
              />
            </div>
          </div>

          {/* SVG Preview area */}
          <div
            className="relative flex items-center justify-center p-4"
            style={{ minHeight: "360px" }}
          >
            {/* Background gradient */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 30%, oklch(0.22 0.06 280 / 0.4), oklch(0.1 0.02 280))",
              }}
            />

            {/* Generation overlay */}
            {cfg.generationStatus === "generating" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-xl"
                style={{ background: "oklch(0.1 0.02 280 / 0.85)" }}
              >
                <Loader2
                  size={32}
                  className="animate-spin mb-3"
                  style={{ color: ACCENT }}
                />
                <p className="text-sm font-semibold" style={{ color: ACCENT }}>
                  Generating your avatar...
                </p>
              </motion.div>
            )}

            <div className="relative z-0 w-full">
              <AvatarPreviewSVG cfg={cfg} />
            </div>
          </div>

          {/* Character stats */}
          <div
            className="p-4 border-t space-y-2"
            style={{ borderColor: "oklch(0.22 0.04 280)" }}
          >
            <p
              className="text-xs uppercase tracking-wider font-bold mb-3"
              style={{ color: "oklch(0.45 0.04 280)" }}
            >
              Character Stats
            </p>
            {[
              {
                label: "Style",
                value:
                  cfg.eyeStyle === "large-anime" ||
                  cfg.outfitCategory === "school-uniform"
                    ? "Anime"
                    : cfg.outfitCategory === "sci-fi"
                      ? "Sci-Fi"
                      : "Realistic",
              },
              {
                label: "Outfit",
                value: cfg.outfitCategory
                  .replace(/-/g, " ")
                  .replace(/\b\w/g, (c) => c.toUpperCase()),
              },
              {
                label: "Body",
                value: cfg.bodyType.replace(/\b\w/g, (c) => c.toUpperCase()),
              },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{label}</span>
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    background: `${ACCENT.replace(")", " / 0.12)")}`,
                    color: ACCENT,
                  }}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
