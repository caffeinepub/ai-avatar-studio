import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useStudio } from "@/context/StudioContext";
import { ImageIcon, Plus, Sparkles, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface ImageGeneratorProps {
  projectId: string;
}

const STYLE_MODIFIERS = [
  { label: "Photorealistic", value: "photorealistic" },
  { label: "Illustrated", value: "illustrated" },
  { label: "Cinematic", value: "cinematic" },
  { label: "Minimalist", value: "minimalist" },
];

// Generate a unique gradient from a prompt string hash
function promptToGradient(prompt: string): string {
  let hash = 0;
  for (let i = 0; i < prompt.length; i++) {
    hash = ((hash << 5) - hash + prompt.charCodeAt(i)) | 0;
  }
  const h1 = Math.abs(hash) % 360;
  const h2 = (h1 + 120) % 360;
  const h3 = (h1 + 240) % 360;
  return `linear-gradient(135deg, hsl(${h1}, 60%, 20%), hsl(${h2}, 70%, 30%), hsl(${h3}, 65%, 25%))`;
}

// Decorative shapes inside the gradient card
function ImagePlaceholder({
  gradient,
  prompt,
}: { gradient: string; prompt: string }) {
  const words = prompt.split(" ").slice(0, 3).join(" ");
  return (
    <div
      className="w-full h-full relative overflow-hidden"
      style={{ background: gradient }}
    >
      {/* Decorative circles */}
      <div
        className="absolute -top-4 -right-4 w-24 h-24 rounded-full opacity-20"
        style={{ background: "rgba(255,255,255,0.3)" }}
      />
      <div
        className="absolute bottom-4 -left-6 w-20 h-20 rounded-full opacity-15"
        style={{ background: "rgba(255,255,255,0.2)" }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <ImageIcon size={32} className="opacity-30 text-white" />
      </div>
      <div
        className="absolute bottom-0 left-0 right-0 px-3 py-2"
        style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
      >
        <p className="text-white text-xs truncate opacity-90">{words}...</p>
      </div>
    </div>
  );
}

export default function ImageGenerator({ projectId }: ImageGeneratorProps) {
  const { projects, addImagePrompt, removeImagePrompt, setImagePromptStatus } =
    useStudio();
  const pd = projects.find((p) => p.project.id === projectId);
  const [promptText, setPromptText] = useState("");
  const [negativePrompt, setNegativePrompt] = useState("");
  const [showNegative, setShowNegative] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState("cinematic");
  const [isGenerating, setIsGenerating] = useState(false);
  const [pendingGeneration, setPendingGeneration] = useState(false);

  // Watch for newly added idle prompts and trigger generation
  // Must be before early return (Rules of Hooks)
  useEffect(() => {
    if (!pendingGeneration || !pd) return;
    const idlePrompt = pd.imagePrompts.findLast((ip) => ip.status === "idle");
    if (idlePrompt) {
      setPendingGeneration(false);
      setImagePromptStatus(projectId, idlePrompt.id, "generating");
      setTimeout(() => {
        setImagePromptStatus(projectId, idlePrompt.id, "done");
      }, 2000);
    }
  }, [pendingGeneration, pd, projectId, setImagePromptStatus]);

  if (!pd) return null;
  const { imagePrompts } = pd;

  async function handleGenerate() {
    if (!promptText.trim()) return;
    const fullPrompt = `${promptText.trim()}${selectedStyle ? ` [${selectedStyle}]` : ""}`;
    setIsGenerating(true);
    addImagePrompt(projectId, fullPrompt);
    setPromptText("");
    setPendingGeneration(true);
    await new Promise((r) => setTimeout(r, 200));
    setIsGenerating(false);
  }

  const donePrompts = imagePrompts.filter((ip) => ip.status === "done");
  const generatingPrompts = imagePrompts.filter(
    (ip) => ip.status === "generating",
  );

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Prompt Input */}
      <section
        className="p-5 rounded-2xl border"
        style={{
          background: "oklch(0.14 0.015 255)",
          borderColor: "oklch(0.26 0.04 265)",
        }}
      >
        <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">
          Scene Prompt
        </Label>

        <Textarea
          placeholder="Describe the scene you want to generate... e.g. 'A futuristic cityscape at sunset with neon lights reflecting on rain-soaked streets'"
          value={promptText}
          onChange={(e) => setPromptText(e.target.value)}
          rows={3}
          className="resize-none text-sm leading-relaxed mb-3"
          style={{
            background: "oklch(0.12 0.015 260)",
            borderColor: "oklch(0.26 0.04 265)",
          }}
        />

        {/* Negative prompt toggle */}
        <button
          type="button"
          onClick={() => setShowNegative(!showNegative)}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors mb-3 flex items-center gap-1"
        >
          <Plus
            size={12}
            className={showNegative ? "rotate-45" : ""}
            style={{ transition: "transform 0.2s" }}
          />
          {showNegative ? "Hide" : "Add"} negative prompt
        </button>

        {showNegative && (
          <Textarea
            placeholder="Elements to avoid... e.g. 'blurry, low quality, distorted'"
            value={negativePrompt}
            onChange={(e) => setNegativePrompt(e.target.value)}
            rows={2}
            className="resize-none text-sm mb-3"
            style={{
              background: "oklch(0.12 0.015 260)",
              borderColor: "oklch(0.3 0.06 25 / 0.4)",
            }}
          />
        )}

        {/* Style modifiers */}
        <div className="mb-4">
          <Label className="text-xs text-muted-foreground mb-2 block">
            Style
          </Label>
          <div className="flex flex-wrap gap-2">
            {STYLE_MODIFIERS.map((mod) => (
              <button
                type="button"
                key={mod.value}
                onClick={() => setSelectedStyle(mod.value)}
                className="px-3 py-1.5 rounded-lg border text-xs font-medium transition-all duration-150"
                style={{
                  background:
                    selectedStyle === mod.value
                      ? "oklch(0.68 0.25 200 / 0.15)"
                      : "oklch(0.12 0.015 260)",
                  borderColor:
                    selectedStyle === mod.value
                      ? "oklch(0.68 0.25 200 / 0.6)"
                      : "oklch(0.26 0.04 265)",
                  color:
                    selectedStyle === mod.value
                      ? "oklch(0.78 0.2 200)"
                      : "oklch(0.55 0.02 260)",
                }}
              >
                {mod.label}
              </button>
            ))}
          </div>
        </div>

        <Button
          onClick={handleGenerate}
          disabled={!promptText.trim() || isGenerating}
          className="w-full font-semibold"
          style={{
            background: !promptText.trim()
              ? "oklch(0.2 0.02 265)"
              : "linear-gradient(135deg, oklch(0.72 0.28 330), oklch(0.68 0.25 200))",
            color: "oklch(0.98 0 0)",
            border: "none",
          }}
        >
          {isGenerating ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles size={15} className="mr-2" />
              Generate Image
            </>
          )}
        </Button>
      </section>

      {/* Generating indicator */}
      <AnimatePresence>
        {generatingPrompts.map((ip) => (
          <motion.div
            key={ip.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-4 rounded-xl border flex items-center gap-3"
            style={{
              background: "oklch(0.16 0.02 260)",
              borderColor: "oklch(0.72 0.28 330 / 0.3)",
            }}
          >
            <span className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium">Generating image...</div>
              <div className="text-xs text-muted-foreground truncate mt-0.5">
                {ip.promptText}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Generated images grid */}
      {donePrompts.length > 0 && (
        <section>
          <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">
            Generated Images ({donePrompts.length})
          </Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <AnimatePresence>
              {donePrompts.map((ip) => (
                <motion.div
                  key={ip.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="relative rounded-xl overflow-hidden border group"
                  style={{
                    height: "160px",
                    borderColor: "oklch(0.26 0.04 265)",
                  }}
                >
                  <ImagePlaceholder
                    gradient={promptToGradient(ip.promptText)}
                    prompt={ip.promptText}
                  />

                  {/* Delete button */}
                  <button
                    type="button"
                    onClick={() => removeImagePrompt(projectId, ip.id)}
                    className="absolute top-2 right-2 w-7 h-7 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-150"
                    style={{
                      background: "rgba(0,0,0,0.6)",
                      backdropFilter: "blur(4px)",
                      color: "oklch(0.7 0.2 25)",
                    }}
                  >
                    <Trash2 size={12} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>
      )}

      {/* Empty state */}
      {imagePrompts.length === 0 && (
        <div
          className="flex flex-col items-center justify-center py-12 rounded-xl border border-dashed"
          style={{ borderColor: "oklch(0.3 0.04 265)" }}
        >
          <ImageIcon
            size={32}
            className="text-muted-foreground mb-3 opacity-40"
          />
          <p className="text-sm text-muted-foreground">
            Your generated images will appear here
          </p>
        </div>
      )}
    </div>
  );
}
