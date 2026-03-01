import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useStudio } from "@/context/StudioContext";
import { motion } from "motion/react";

interface AvatarBuilderProps {
  projectId: string;
}

const STYLES = [
  { value: "cartoon", label: "Cartoon", emoji: "🎨", desc: "Fun & expressive" },
  {
    value: "realistic",
    label: "Realistic",
    emoji: "📸",
    desc: "Photorealistic",
  },
  { value: "anime", label: "Anime", emoji: "⛩️", desc: "Japanese art style" },
  { value: "3d", label: "3D", emoji: "🎮", desc: "3D rendered" },
] as const;

const GENDERS = [
  { value: "male", label: "Male", emoji: "♂" },
  { value: "female", label: "Female", emoji: "♀" },
  { value: "non-binary", label: "Non-Binary", emoji: "⚧" },
] as const;

const AGE_RANGES = [
  { value: "child", label: "Child", years: "6–12" },
  { value: "young", label: "Young", years: "18–25" },
  { value: "adult", label: "Adult", years: "26–50" },
  { value: "senior", label: "Senior", years: "51+" },
] as const;

const SKIN_TONES = [
  "#FDDBB4",
  "#F2C490",
  "#D4A574",
  "#C8956C",
  "#8D5524",
  "#4A2C0A",
];

const HAIR_COLORS = [
  "#1A0A00",
  "#3D1A00",
  "#7B3F00",
  "#C89A6A",
  "#F4C87A",
  "#E8E8E8",
  "#CC2936",
  "#1B4FD8",
];

const OUTFIT_OPTIONS = ["Casual", "Business", "Fantasy", "Sci-Fi", "Sport"];

function AvatarPreview({
  style,
  gender,
  ageRange,
  skinTone,
  hairColor,
  outfitStyle,
}: {
  style: string;
  gender: string;
  ageRange: string;
  skinTone: string;
  hairColor: string;
  outfitStyle: string;
}) {
  const styleEmoji = STYLES.find((s) => s.value === style)?.emoji ?? "🎨";
  const headSize = ageRange === "child" ? 60 : ageRange === "senior" ? 65 : 70;

  const outfitColors: Record<string, string> = {
    Casual: "#4A90D9",
    Business: "#2C3E50",
    Fantasy: "#8B5CF6",
    "Sci-Fi": "#22D3EE",
    Sport: "#22C55E",
  };
  const outfitColor = outfitColors[outfitStyle] ?? "#4A90D9";

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="relative">
        {/* Avatar SVG-like CSS art */}
        <svg
          width="160"
          height="220"
          viewBox="0 0 160 220"
          className="drop-shadow-2xl"
          role="img"
          aria-label="Avatar preview"
        >
          <title>Avatar Preview</title>
          {/* Body */}
          <rect
            x={60}
            y={130}
            width={40}
            height={60}
            rx={8}
            fill={outfitColor}
            opacity={0.9}
          />
          {/* Neck */}
          <rect x={72} y={118} width={16} height={18} rx={4} fill={skinTone} />
          {/* Head */}
          <ellipse
            cx={80}
            cy={headSize + 30}
            rx={headSize / 2}
            ry={headSize / 2 + 3}
            fill={skinTone}
          />
          {/* Hair */}
          <ellipse
            cx={80}
            cy={headSize + 17}
            rx={headSize / 2 + 2}
            ry={14}
            fill={hairColor}
          />
          {gender === "female" && (
            <rect
              x={80 - headSize / 2 - 2}
              y={headSize + 25}
              width={8}
              height={24}
              rx={4}
              fill={hairColor}
            />
          )}
          {gender === "female" && (
            <rect
              x={80 + headSize / 2 - 6}
              y={headSize + 25}
              width={8}
              height={24}
              rx={4}
              fill={hairColor}
            />
          )}
          {/* Eyes */}
          <circle cx={72} cy={headSize + 38} r={4} fill="#1A1A2E" />
          <circle cx={88} cy={headSize + 38} r={4} fill="#1A1A2E" />
          <circle cx={73} cy={headSize + 37} r={1.5} fill="white" />
          <circle cx={89} cy={headSize + 37} r={1.5} fill="white" />
          {/* Smile */}
          <path
            d={`M ${74} ${headSize + 50} Q ${80} ${headSize + 56} ${86} ${headSize + 50}`}
            stroke="#5A3825"
            strokeWidth={2}
            fill="none"
            strokeLinecap="round"
          />
          {/* Arms */}
          <rect
            x={38}
            y={130}
            width={20}
            height={50}
            rx={8}
            fill={outfitColor}
            opacity={0.8}
          />
          <rect
            x={102}
            y={130}
            width={20}
            height={50}
            rx={8}
            fill={outfitColor}
            opacity={0.8}
          />
          {/* Hands */}
          <circle cx={48} cy={186} r={8} fill={skinTone} />
          <circle cx={112} cy={186} r={8} fill={skinTone} />
          {/* Legs */}
          <rect x={60} y={186} width={16} height={30} rx={6} fill="#1A1A2E" />
          <rect x={84} y={186} width={16} height={30} rx={6} fill="#1A1A2E" />
          {/* Style badge */}
        </svg>

        {/* Style badge overlay */}
        <div
          className="absolute -top-2 -right-2 w-9 h-9 rounded-xl flex items-center justify-center text-xl border-2"
          style={{
            background: "oklch(0.14 0.015 255)",
            borderColor: "oklch(0.72 0.28 330 / 0.5)",
          }}
        >
          {styleEmoji}
        </div>
      </div>

      <div className="mt-4 text-center space-y-1">
        <div className="font-display font-bold text-base text-foreground">
          {gender === "non-binary"
            ? "Non-Binary"
            : gender.charAt(0).toUpperCase() + gender.slice(1)}{" "}
          {ageRange.charAt(0).toUpperCase() + ageRange.slice(1)}
        </div>
        <div className="text-sm text-muted-foreground">
          {style.charAt(0).toUpperCase() + style.slice(1)} · {outfitStyle}
        </div>
      </div>
    </div>
  );
}

export default function AvatarBuilder({ projectId }: AvatarBuilderProps) {
  const { projects, setAvatar } = useStudio();
  const pd = projects.find((p) => p.project.id === projectId);
  if (!pd) return null;
  const { avatar } = pd;

  return (
    <div className="flex gap-6 h-full">
      {/* Controls */}
      <div className="flex-1 overflow-y-auto space-y-8 pr-2">
        {/* Style */}
        <section>
          <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">
            Avatar Style
          </Label>
          <div className="grid grid-cols-2 gap-3">
            {STYLES.map((s) => (
              <motion.button
                key={s.value}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setAvatar(projectId, { style: s.value })}
                className="p-4 rounded-xl border text-left transition-all duration-200"
                style={{
                  background:
                    avatar.style === s.value
                      ? "oklch(0.72 0.28 330 / 0.12)"
                      : "oklch(0.16 0.02 260)",
                  borderColor:
                    avatar.style === s.value
                      ? "oklch(0.72 0.28 330 / 0.6)"
                      : "oklch(0.26 0.04 265)",
                  boxShadow:
                    avatar.style === s.value
                      ? "0 0 16px oklch(0.72 0.28 330 / 0.2)"
                      : "none",
                }}
              >
                <div className="text-3xl mb-1">{s.emoji}</div>
                <div className="font-display font-bold text-sm">{s.label}</div>
                <div className="text-xs text-muted-foreground">{s.desc}</div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Gender */}
        <section>
          <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">
            Gender
          </Label>
          <div className="flex gap-3">
            {GENDERS.map((g) => (
              <button
                type="button"
                key={g.value}
                onClick={() => setAvatar(projectId, { gender: g.value })}
                className="flex-1 py-2.5 rounded-lg border font-medium text-sm transition-all duration-200"
                style={{
                  background:
                    avatar.gender === g.value
                      ? "oklch(0.72 0.28 330 / 0.15)"
                      : "oklch(0.16 0.02 260)",
                  borderColor:
                    avatar.gender === g.value
                      ? "oklch(0.72 0.28 330 / 0.6)"
                      : "oklch(0.26 0.04 265)",
                  color:
                    avatar.gender === g.value
                      ? "oklch(0.85 0.2 330)"
                      : "oklch(0.6 0.02 260)",
                }}
              >
                <span className="mr-1">{g.emoji}</span> {g.label}
              </button>
            ))}
          </div>
        </section>

        {/* Age Range */}
        <section>
          <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">
            Age Range
          </Label>
          <div className="grid grid-cols-4 gap-2">
            {AGE_RANGES.map((a) => (
              <button
                type="button"
                key={a.value}
                onClick={() => setAvatar(projectId, { ageRange: a.value })}
                className="py-2.5 rounded-lg border text-center transition-all duration-200"
                style={{
                  background:
                    avatar.ageRange === a.value
                      ? "oklch(0.68 0.25 200 / 0.12)"
                      : "oklch(0.16 0.02 260)",
                  borderColor:
                    avatar.ageRange === a.value
                      ? "oklch(0.68 0.25 200 / 0.6)"
                      : "oklch(0.26 0.04 265)",
                }}
              >
                <div
                  className="font-display font-bold text-sm"
                  style={{
                    color:
                      avatar.ageRange === a.value
                        ? "oklch(0.78 0.2 200)"
                        : "oklch(0.75 0.02 260)",
                  }}
                >
                  {a.label}
                </div>
                <div className="text-xs text-muted-foreground">{a.years}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Skin Tone */}
        <section>
          <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">
            Skin Tone
          </Label>
          <div className="flex gap-3">
            {SKIN_TONES.map((tone) => (
              <button
                type="button"
                key={tone}
                onClick={() => setAvatar(projectId, { skinTone: tone })}
                title={tone}
                className="w-9 h-9 rounded-full transition-all duration-200"
                style={{
                  background: tone,
                  boxShadow:
                    avatar.skinTone === tone
                      ? "0 0 0 3px oklch(0.72 0.28 330), 0 0 8px oklch(0.72 0.28 330 / 0.4)"
                      : "0 0 0 2px oklch(0.3 0.04 265)",
                  transform:
                    avatar.skinTone === tone ? "scale(1.15)" : "scale(1)",
                }}
              />
            ))}
          </div>
        </section>

        {/* Hair Color */}
        <section>
          <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">
            Hair Color
          </Label>
          <div className="flex gap-2 flex-wrap">
            {HAIR_COLORS.map((color) => (
              <button
                type="button"
                key={color}
                onClick={() => setAvatar(projectId, { hairColor: color })}
                title={color}
                className="w-9 h-9 rounded-full transition-all duration-200"
                style={{
                  background: color,
                  boxShadow:
                    avatar.hairColor === color
                      ? "0 0 0 3px oklch(0.72 0.28 330), 0 0 8px oklch(0.72 0.28 330 / 0.4)"
                      : "0 0 0 2px oklch(0.3 0.04 265)",
                  transform:
                    avatar.hairColor === color ? "scale(1.15)" : "scale(1)",
                }}
              />
            ))}
          </div>
        </section>

        {/* Outfit */}
        <section>
          <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">
            Outfit Style
          </Label>
          <Select
            value={avatar.outfitStyle}
            onValueChange={(v) => setAvatar(projectId, { outfitStyle: v })}
          >
            <SelectTrigger
              className="border"
              style={{
                background: "oklch(0.16 0.02 260)",
                borderColor: "oklch(0.26 0.04 265)",
              }}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent
              style={{
                background: "oklch(0.16 0.02 260)",
                borderColor: "oklch(0.26 0.04 265)",
              }}
            >
              {OUTFIT_OPTIONS.map((opt) => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </section>
      </div>

      {/* Preview Panel */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-64 shrink-0 rounded-2xl border overflow-hidden"
        style={{
          background: "oklch(0.16 0.02 260)",
          borderColor: "oklch(0.26 0.04 265)",
        }}
      >
        <div
          className="px-4 py-3 border-b text-sm font-semibold font-mono uppercase tracking-wider"
          style={{
            borderColor: "oklch(0.26 0.04 265)",
            color: "oklch(0.72 0.28 330)",
          }}
        >
          Live Preview
        </div>
        <div className="h-[calc(100%-44px)] flex items-center justify-center p-4">
          <AvatarPreview
            style={avatar.style}
            gender={avatar.gender}
            ageRange={avatar.ageRange}
            skinTone={avatar.skinTone}
            hairColor={avatar.hairColor}
            outfitStyle={avatar.outfitStyle}
          />
        </div>
      </motion.div>
    </div>
  );
}
