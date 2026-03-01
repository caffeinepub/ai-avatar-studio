import { Label } from "@/components/ui/label";
import { type Background, useStudio } from "@/context/StudioContext";
import { Check, Upload } from "lucide-react";
import { motion } from "motion/react";

interface BackgroundStudioProps {
  projectId: string;
}

const SCENES: Array<{
  sceneType: Background["sceneType"];
  label: string;
  gradient: string;
  description: string;
  emoji: string;
}> = [
  {
    sceneType: "studio",
    label: "Studio",
    gradient: "linear-gradient(135deg, #2C2C3E 0%, #3D3D5C 50%, #4A4A7A 100%)",
    description: "Clean professional backdrop",
    emoji: "🎬",
  },
  {
    sceneType: "outdoor",
    label: "Outdoor",
    gradient: "linear-gradient(160deg, #1E3A5F 0%, #2E7D52 40%, #5DB847 100%)",
    description: "Natural scenery & daylight",
    emoji: "🌿",
  },
  {
    sceneType: "fantasy",
    label: "Fantasy",
    gradient:
      "linear-gradient(135deg, #1A0A3D 0%, #4C1E7A 40%, #8B4513 70%, #DAA520 100%)",
    description: "Magical & mystical realms",
    emoji: "✨",
  },
  {
    sceneType: "futuristic",
    label: "Futuristic",
    gradient:
      "linear-gradient(135deg, #0A0A1E 0%, #0D1B4D 30%, #0D3B6E 60%, #00BFFF 100%)",
    description: "Neon cyberpunk cityscape",
    emoji: "🌆",
  },
  {
    sceneType: "abstract",
    label: "Abstract",
    gradient:
      "linear-gradient(135deg, #FF6B6B 0%, #FF8E53 20%, #FF00FF 40%, #7928CA 60%, #0000FF 80%, #00BFFF 100%)",
    description: "Bold artistic composition",
    emoji: "🎨",
  },
  {
    sceneType: "custom",
    label: "Custom",
    gradient: "linear-gradient(135deg, #1A1A2E 0%, #2A2A3E 100%)",
    description: "Upload your own image",
    emoji: "📁",
  },
];

export default function BackgroundStudio({ projectId }: BackgroundStudioProps) {
  const { projects, setBackground } = useStudio();
  const pd = projects.find((p) => p.project.id === projectId);
  if (!pd) return null;
  const { background } = pd;

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1 block">
          Scene Type
        </Label>
        <p className="text-sm text-muted-foreground mb-4">
          Choose the environment for your avatar video
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SCENES.map((scene) => {
          const isSelected = background.sceneType === scene.sceneType;
          return (
            <motion.button
              key={scene.sceneType}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (scene.sceneType !== "custom") {
                  setBackground(projectId, {
                    sceneType: scene.sceneType,
                    label: scene.label,
                  });
                }
              }}
              className="relative rounded-2xl border overflow-hidden text-left transition-all duration-300 group"
              style={{
                borderColor: isSelected
                  ? "oklch(0.72 0.28 330 / 0.7)"
                  : "oklch(0.26 0.04 265)",
                boxShadow: isSelected
                  ? "0 0 24px oklch(0.72 0.28 330 / 0.25)"
                  : "none",
              }}
            >
              {/* Gradient preview */}
              <div
                className="h-32 relative"
                style={{ background: scene.gradient }}
              >
                {/* Grid overlay for futuristic */}
                {scene.sceneType === "futuristic" && (
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(0,191,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,0.3) 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  />
                )}

                {/* Stars for fantasy */}
                {scene.sceneType === "fantasy" && (
                  <div className="absolute inset-0 opacity-60">
                    {[...Array(12)].map((_, i) => (
                      <div
                        // biome-ignore lint/suspicious/noArrayIndexKey: decorative static stars
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-white"
                        style={{
                          left: `${(i * 17 + 5) % 90}%`,
                          top: `${(i * 23 + 10) % 80}%`,
                          opacity: 0.4 + (i % 3) * 0.2,
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* Custom upload icon */}
                {scene.sceneType === "custom" && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                    <Upload size={24} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      Click to upload
                    </span>
                  </div>
                )}

                {/* Selection checkmark */}
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center"
                    style={{ background: "oklch(0.72 0.28 330)" }}
                  >
                    <Check size={14} className="text-white" strokeWidth={3} />
                  </motion.div>
                )}

                {/* Emoji badge */}
                <div
                  className="absolute bottom-2 left-2 w-8 h-8 rounded-lg flex items-center justify-center text-lg"
                  style={{
                    background: "rgba(0,0,0,0.4)",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  {scene.emoji}
                </div>
              </div>

              {/* Label section */}
              <div
                className="px-4 py-3"
                style={{
                  background: isSelected
                    ? "oklch(0.72 0.28 330 / 0.08)"
                    : "oklch(0.14 0.015 255)",
                }}
              >
                <div className="font-display font-bold text-sm text-foreground">
                  {scene.label}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {scene.description}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Selected scene info */}
      {background.sceneType && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl border"
          style={{
            background: "oklch(0.16 0.02 260)",
            borderColor: "oklch(0.72 0.28 330 / 0.3)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex-shrink-0"
              style={{
                background: SCENES.find(
                  (s) => s.sceneType === background.sceneType,
                )?.gradient,
              }}
            />
            <div>
              <div className="font-display font-bold text-sm">
                {background.label} Scene Selected
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                This background will appear behind your avatar in the video
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
