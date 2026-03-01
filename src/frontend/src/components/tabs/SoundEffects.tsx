import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { type SoundEffect, useStudio } from "@/context/StudioContext";
import {
  ChevronDown,
  Music,
  Plus,
  Trash2,
  Volume2,
  Waves,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface SoundEffectsProps {
  projectId: string;
}

const PRESET_SOUNDS: Array<Omit<SoundEffect, "id">> = [
  { name: "Forest Ambience", category: "ambient", volume: 50, enabled: true },
  { name: "City Traffic", category: "ambient", volume: 40, enabled: true },
  { name: "Ocean Waves", category: "ambient", volume: 45, enabled: true },
  { name: "Epic Orchestra", category: "music", volume: 65, enabled: true },
  { name: "Upbeat Pop", category: "music", volume: 60, enabled: true },
  { name: "Cinematic Strings", category: "music", volume: 55, enabled: true },
  { name: "Laser Zap", category: "sfx", volume: 70, enabled: true },
  { name: "Explosion", category: "sfx", volume: 75, enabled: true },
  { name: "Crowd Applause", category: "sfx", volume: 65, enabled: true },
  { name: "Whoosh", category: "sfx", volume: 60, enabled: true },
];

const CATEGORY_CONFIG = {
  ambient: {
    icon: Waves,
    label: "Ambient",
    color: "oklch(0.68 0.25 200)",
    bg: "oklch(0.68 0.25 200 / 0.12)",
    border: "oklch(0.68 0.25 200 / 0.3)",
  },
  music: {
    icon: Music,
    label: "Music",
    color: "oklch(0.72 0.28 330)",
    bg: "oklch(0.72 0.28 330 / 0.12)",
    border: "oklch(0.72 0.28 330 / 0.3)",
  },
  sfx: {
    icon: Zap,
    label: "SFX",
    color: "oklch(0.8 0.2 60)",
    bg: "oklch(0.8 0.2 60 / 0.12)",
    border: "oklch(0.8 0.2 60 / 0.3)",
  },
} as const;

function SoundCard({
  effect,
  onToggle,
  onVolumeChange,
  onRemove,
}: {
  effect: SoundEffect;
  onToggle: () => void;
  onVolumeChange: (v: number) => void;
  onRemove: () => void;
}) {
  const cat = CATEGORY_CONFIG[effect.category];
  const CatIcon = cat.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="p-4 rounded-xl border transition-all duration-200"
      style={{
        background: effect.enabled
          ? "oklch(0.16 0.02 260)"
          : "oklch(0.13 0.01 260)",
        borderColor: effect.enabled ? cat.border : "oklch(0.22 0.02 265)",
        opacity: effect.enabled ? 1 : 0.6,
      }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: cat.bg }}
        >
          <CatIcon size={14} style={{ color: cat.color }} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="font-medium text-sm text-foreground truncate">
            {effect.name}
          </div>
          <Badge
            variant="outline"
            className="text-xs mt-0.5 px-1.5 py-0 border"
            style={{
              borderColor: cat.border,
              color: cat.color,
              background: cat.bg,
            }}
          >
            {cat.label}
          </Badge>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <Switch
            checked={effect.enabled}
            onCheckedChange={onToggle}
            className="scale-90"
          />
          <button
            type="button"
            onClick={onRemove}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Volume slider */}
      <div className="flex items-center gap-3">
        <Volume2 size={13} className="text-muted-foreground flex-shrink-0" />
        <Slider
          value={[effect.volume]}
          onValueChange={([v]) => onVolumeChange(v)}
          min={0}
          max={100}
          step={1}
          disabled={!effect.enabled}
          className="flex-1"
        />
        <span className="text-xs font-mono text-muted-foreground w-8 text-right">
          {effect.volume}%
        </span>
      </div>
    </motion.div>
  );
}

export default function SoundEffects({ projectId }: SoundEffectsProps) {
  const {
    projects,
    addSoundEffect,
    removeSoundEffect,
    updateSoundEffectVolume,
    toggleSoundEffect,
  } = useStudio();
  const pd = projects.find((p) => p.project.id === projectId);
  const [activeCategory, setActiveCategory] = useState<
    "all" | SoundEffect["category"]
  >("all");

  if (!pd) return null;
  const { soundEffects } = pd;

  const categories: Array<SoundEffect["category"]> = [
    "ambient",
    "music",
    "sfx",
  ];
  const filteredEffects =
    activeCategory === "all"
      ? soundEffects
      : soundEffects.filter((e) => e.category === activeCategory);

  const availablePresets = PRESET_SOUNDS.filter(
    (p) => !soundEffects.some((e) => e.name === p.name),
  );

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header controls */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Category filter */}
        <div
          className="flex gap-1 p-1 rounded-lg border"
          style={{
            borderColor: "oklch(0.26 0.04 265)",
            background: "oklch(0.12 0.01 260)",
          }}
        >
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className="px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150"
            style={{
              background:
                activeCategory === "all"
                  ? "oklch(0.72 0.28 330 / 0.2)"
                  : "transparent",
              color:
                activeCategory === "all"
                  ? "oklch(0.85 0.2 330)"
                  : "oklch(0.5 0.02 260)",
            }}
          >
            All ({soundEffects.length})
          </button>
          {categories.map((cat) => {
            const cfg = CATEGORY_CONFIG[cat];
            const count = soundEffects.filter((e) => e.category === cat).length;
            return (
              <button
                type="button"
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150"
                style={{
                  background:
                    activeCategory === cat
                      ? `${cfg.color.replace(")", " / 0.15)")}`
                      : "transparent",
                  color:
                    activeCategory === cat ? cfg.color : "oklch(0.5 0.02 260)",
                }}
              >
                {cfg.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Add sound */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="ml-auto gap-1 border"
              style={{
                borderColor: "oklch(0.72 0.28 330 / 0.4)",
                color: "oklch(0.72 0.28 330)",
                background: "oklch(0.72 0.28 330 / 0.08)",
              }}
              disabled={availablePresets.length === 0}
            >
              <Plus size={13} />
              Add Sound
              <ChevronDown size={12} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-52 border"
            style={{
              background: "oklch(0.14 0.015 255)",
              borderColor: "oklch(0.28 0.04 265)",
            }}
          >
            {availablePresets.length === 0 ? (
              <div className="px-3 py-2 text-xs text-muted-foreground">
                All presets added
              </div>
            ) : (
              availablePresets.map((preset) => {
                const cfg = CATEGORY_CONFIG[preset.category];
                return (
                  <DropdownMenuItem
                    key={preset.name}
                    onClick={() => addSoundEffect(projectId, preset)}
                    className="gap-2 cursor-pointer"
                  >
                    <cfg.icon size={13} style={{ color: cfg.color }} />
                    <span className="flex-1">{preset.name}</span>
                    <span className="text-xs" style={{ color: cfg.color }}>
                      {cfg.label}
                    </span>
                  </DropdownMenuItem>
                );
              })
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Sound cards */}
      {filteredEffects.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-16 rounded-xl border border-dashed"
          style={{ borderColor: "oklch(0.3 0.04 265)" }}
        >
          <Music size={32} className="text-muted-foreground mb-3 opacity-40" />
          <p className="text-sm text-muted-foreground mb-2">
            No sounds added yet
          </p>
          <p className="text-xs text-muted-foreground opacity-60">
            Add sounds using the button above
          </p>
        </motion.div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {filteredEffects.map((effect) => (
              <SoundCard
                key={effect.id}
                effect={effect}
                onToggle={() => toggleSoundEffect(projectId, effect.id)}
                onVolumeChange={(v) =>
                  updateSoundEffectVolume(projectId, effect.id, v)
                }
                onRemove={() => removeSoundEffect(projectId, effect.id)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Mix summary */}
      {soundEffects.length > 0 && (
        <div
          className="p-4 rounded-xl border"
          style={{
            background: "oklch(0.16 0.02 260)",
            borderColor: "oklch(0.26 0.04 265)",
          }}
        >
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Mix Summary
          </div>
          <div className="flex gap-6">
            {categories.map((cat) => {
              const cfg = CATEGORY_CONFIG[cat];
              const count = soundEffects.filter(
                (e) => e.category === cat && e.enabled,
              ).length;
              const avgVolume =
                soundEffects
                  .filter((e) => e.category === cat && e.enabled)
                  .reduce((acc, e) => acc + e.volume, 0) / (count || 1);
              return (
                <div key={cat} className="flex-1">
                  <div className="flex items-center gap-1.5 mb-1">
                    <cfg.icon size={12} style={{ color: cfg.color }} />
                    <span
                      className="text-xs font-medium"
                      style={{ color: cfg.color }}
                    >
                      {cfg.label}
                    </span>
                  </div>
                  <div className="text-lg font-display font-bold text-foreground">
                    {count}
                  </div>
                  {count > 0 && (
                    <div className="text-xs text-muted-foreground">
                      avg {Math.round(avgVolume)}%
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
