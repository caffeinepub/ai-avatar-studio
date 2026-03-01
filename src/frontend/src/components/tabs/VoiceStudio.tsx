import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useStudio } from "@/context/StudioContext";
import { CheckCircle, Mic, Pause, Play, Square, Volume2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

interface VoiceStudioProps {
  projectId: string;
}

const VOICE_TYPES = [
  { value: "male", label: "Male", emoji: "🎙️", desc: "Deep & resonant" },
  { value: "female", label: "Female", emoji: "🎤", desc: "Clear & melodic" },
  { value: "child", label: "Child", emoji: "⭐", desc: "Light & bright" },
  {
    value: "narrator",
    label: "Narrator",
    emoji: "📻",
    desc: "Rich storytelling",
  },
] as const;

const TONES = [
  { value: "friendly", label: "Friendly", color: "oklch(0.75 0.2 150)" },
  {
    value: "professional",
    label: "Professional",
    color: "oklch(0.68 0.25 200)",
  },
  { value: "dramatic", label: "Dramatic", color: "oklch(0.72 0.28 330)" },
  { value: "energetic", label: "Energetic", color: "oklch(0.8 0.2 60)" },
] as const;

const ACCENTS = [
  "American",
  "British",
  "Australian",
  "Indian",
  "Spanish",
  "French",
];

// Waveform visualization bars
function WaveformVisualizer({ isPlaying }: { isPlaying: boolean }) {
  const barCount = 48;
  const heights = Array.from({ length: barCount }, (_, i) => {
    // Generate pseudo-random but deterministic heights
    const val =
      Math.sin(i * 0.5) * 0.4 +
      Math.sin(i * 1.2) * 0.3 +
      Math.sin(i * 2.1) * 0.2 +
      0.5;
    return Math.max(0.1, Math.min(1, val));
  });

  return (
    <div
      className="flex items-center justify-center gap-0.5 h-16 px-4 rounded-xl border overflow-hidden"
      style={{
        background: "oklch(0.12 0.015 260)",
        borderColor: "oklch(0.26 0.04 265)",
      }}
    >
      {heights.map((h, i) => (
        <motion.div
          // biome-ignore lint/suspicious/noArrayIndexKey: static visualization array
          key={i}
          className="w-1 rounded-full"
          style={{
            background: isPlaying
              ? "oklch(0.72 0.28 330)"
              : "oklch(0.35 0.04 265)",
            height: `${h * 52}px`,
          }}
          animate={
            isPlaying
              ? {
                  scaleY: [1, h * 0.5 + 0.3, 1],
                  opacity: [0.7, 1, 0.7],
                }
              : { scaleY: 1, opacity: 0.4 }
          }
          transition={
            isPlaying
              ? {
                  duration: 0.8 + (i % 5) * 0.1,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: (i * 0.03) % 0.5,
                  ease: "easeInOut",
                }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  );
}

export default function VoiceStudio({ projectId }: VoiceStudioProps) {
  const { projects, setVoice } = useStudio();
  const pd = projects.find((p) => p.project.id === projectId);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playProgress, setPlayProgress] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const playTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  if (!pd) return null;
  const { voice } = pd;

  const wordCount = voice.scriptText.split(/\s+/).filter(Boolean).length;
  const estimatedDurationSec =
    wordCount > 0 ? Math.ceil((wordCount / 150) * 60) : 0;

  function handlePlay() {
    if (isPlaying) {
      setIsPlaying(false);
      if (playTimerRef.current) clearInterval(playTimerRef.current);
      return;
    }
    setIsPlaying(true);
    setPlayProgress(0);
    playTimerRef.current = setInterval(() => {
      setPlayProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          if (playTimerRef.current) clearInterval(playTimerRef.current);
          return 0;
        }
        return prev + 1.5;
      });
    }, 80);
  }

  function handleStop() {
    setIsPlaying(false);
    setPlayProgress(0);
    if (playTimerRef.current) clearInterval(playTimerRef.current);
  }

  async function handleGenerate() {
    if (!voice.scriptText.trim()) return;
    setIsGenerating(true);
    setIsGenerated(false);
    await new Promise((r) => setTimeout(r, 2000));
    setIsGenerating(false);
    setIsGenerated(true);
  }

  return (
    <div className="space-y-8 max-w-3xl">
      {/* Voice Type */}
      <section>
        <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">
          Voice Type
        </Label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {VOICE_TYPES.map((vt) => (
            <motion.button
              key={vt.value}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setVoice(projectId, { voiceType: vt.value })}
              className="p-4 rounded-xl border text-center transition-all duration-200"
              style={{
                background:
                  voice.voiceType === vt.value
                    ? "oklch(0.72 0.28 330 / 0.12)"
                    : "oklch(0.16 0.02 260)",
                borderColor:
                  voice.voiceType === vt.value
                    ? "oklch(0.72 0.28 330 / 0.6)"
                    : "oklch(0.26 0.04 265)",
                boxShadow:
                  voice.voiceType === vt.value
                    ? "0 0 16px oklch(0.72 0.28 330 / 0.2)"
                    : "none",
              }}
            >
              <div className="text-3xl mb-1.5">{vt.emoji}</div>
              <div className="font-display font-bold text-sm">{vt.label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {vt.desc}
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Accent & Tone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section>
          <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">
            Accent
          </Label>
          <Select
            value={voice.accent}
            onValueChange={(v) => setVoice(projectId, { accent: v })}
          >
            <SelectTrigger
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
              {ACCENTS.map((a) => (
                <SelectItem key={a} value={a}>
                  {a}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </section>

        <section>
          <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">
            Tone
          </Label>
          <div className="grid grid-cols-2 gap-2">
            {TONES.map((t) => (
              <button
                type="button"
                key={t.value}
                onClick={() => setVoice(projectId, { tone: t.value })}
                className="py-2 rounded-lg border font-medium text-sm transition-all duration-200"
                style={{
                  background:
                    voice.tone === t.value
                      ? `${t.color.replace(")", " / 0.12)")}`
                      : "oklch(0.16 0.02 260)",
                  borderColor:
                    voice.tone === t.value
                      ? `${t.color.replace(")", " / 0.6)")}`
                      : "oklch(0.26 0.04 265)",
                  color:
                    voice.tone === t.value ? t.color : "oklch(0.6 0.02 260)",
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Script Text */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Script
          </Label>
          <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
            <span>{voice.scriptText.length} chars</span>
            {wordCount > 0 && (
              <span style={{ color: "oklch(0.68 0.25 200)" }}>
                ~{estimatedDurationSec}s
              </span>
            )}
          </div>
        </div>
        <Textarea
          placeholder="Write your script here... Describe what your avatar will say in the video."
          value={voice.scriptText}
          onChange={(e) => {
            setVoice(projectId, { scriptText: e.target.value });
            setIsGenerated(false);
          }}
          rows={5}
          className="resize-none text-sm leading-relaxed"
          style={{
            background: "oklch(0.16 0.02 260)",
            borderColor: "oklch(0.26 0.04 265)",
          }}
        />
        <div className="mt-3 flex justify-end">
          <Button
            onClick={handleGenerate}
            disabled={!voice.scriptText.trim() || isGenerating}
            className="font-semibold"
            style={{
              background: isGenerating
                ? "oklch(0.3 0.04 265)"
                : "linear-gradient(135deg, oklch(0.72 0.28 330), oklch(0.6 0.28 290))",
              color: "oklch(0.98 0 0)",
              border: "none",
            }}
          >
            {isGenerating ? (
              <>
                <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                Generating...
              </>
            ) : (
              <>
                <Mic size={14} className="mr-2" />
                Generate Voice
              </>
            )}
          </Button>
        </div>
      </section>

      {/* Waveform & Playback */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Preview
          </Label>
          <AnimatePresence>
            {isGenerated && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
                style={{
                  background: "oklch(0.75 0.2 150 / 0.15)",
                  color: "oklch(0.75 0.2 150)",
                  border: "1px solid oklch(0.75 0.2 150 / 0.3)",
                }}
              >
                <CheckCircle size={11} />
                Voice Ready
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <WaveformVisualizer isPlaying={isPlaying} />

        {/* Progress bar */}
        <div className="mt-3 mb-3">
          <div
            className="h-1 rounded-full overflow-hidden"
            style={{ background: "oklch(0.2 0.02 265)" }}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${playProgress}%`,
                background:
                  "linear-gradient(90deg, oklch(0.72 0.28 330), oklch(0.68 0.25 200))",
              }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePlay}
            className="w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-200 hover:scale-105"
            style={{
              background: isPlaying
                ? "oklch(0.72 0.28 330 / 0.2)"
                : "oklch(0.72 0.28 330 / 0.1)",
              borderColor: "oklch(0.72 0.28 330 / 0.5)",
              color: "oklch(0.72 0.28 330)",
            }}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button
            type="button"
            onClick={handleStop}
            className="w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-200 hover:scale-105"
            style={{
              background: "oklch(0.16 0.02 260)",
              borderColor: "oklch(0.26 0.04 265)",
              color: "oklch(0.5 0.02 260)",
            }}
          >
            <Square size={16} />
          </button>
          <div className="flex items-center gap-2 ml-2 text-xs text-muted-foreground">
            <Volume2 size={14} />
            <span>
              {isPlaying
                ? `0:${String(Math.floor((playProgress / 100) * 30)).padStart(2, "0")} / 0:30`
                : "0:00 / 0:30"}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
