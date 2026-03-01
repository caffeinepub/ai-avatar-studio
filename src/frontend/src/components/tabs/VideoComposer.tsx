import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { type VideoConfig, useStudio } from "@/context/StudioContext";
import {
  Check,
  Circle,
  Clock,
  Cpu,
  Download,
  Film,
  Image,
  Loader2,
  Mic,
  Monitor,
  Music,
  Play,
  Share2,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

interface VideoComposerProps {
  projectId: string;
}

const RESOLUTIONS: Array<VideoConfig["resolution"]> = ["720p", "1080p", "4K"];
const FPS_OPTIONS: Array<VideoConfig["fps"]> = [24, 30, 60];

function estimateRenderTime(
  config: VideoConfig,
  hasAvatar: boolean,
  hasSounds: boolean,
): string {
  const base = config.duration * 0.5;
  const resMultiplier =
    config.resolution === "4K" ? 3 : config.resolution === "1080p" ? 2 : 1;
  const fpsMultiplier = config.fps === 60 ? 1.5 : 1;
  const soundMultiplier = hasSounds ? 1.2 : 1;
  const avatarMultiplier = hasAvatar ? 1.3 : 1;
  const total =
    base * resMultiplier * fpsMultiplier * soundMultiplier * avatarMultiplier;
  if (total < 60) return `~${Math.ceil(total)}s`;
  return `~${Math.ceil(total / 60)}m`;
}

export default function VideoComposer({ projectId }: VideoComposerProps) {
  const { projects, setVideoConfig, triggerRender } = useStudio();
  const [isDownloading, setIsDownloading] = useState(false);
  const pd = projects.find((p) => p.project.id === projectId);
  if (!pd) return null;

  const { avatar, voice, background, soundEffects, imagePrompts, videoConfig } =
    pd;

  const projectName = pd.project.name;
  const currentResolution = videoConfig.resolution;

  async function handleDownload() {
    setIsDownloading(true);
    toast("Preparing download...", {
      description: "Packaging your video file",
    });
    await new Promise((r) => setTimeout(r, 1500));
    toast.success("Download ready!", {
      description: `${projectName}_${currentResolution}.mp4 — click to save`,
    });
    setIsDownloading(false);
  }

  const isAvatarConfigured = !!avatar.style;
  const isVoiceConfigured = !!voice.scriptText.trim();
  const isBackgroundConfigured = background.sceneType !== "studio";
  const hasSounds = soundEffects.filter((e) => e.enabled).length > 0;
  const hasImages =
    imagePrompts.filter((ip) => ip.status === "done").length > 0;
  const isVideoRendered = videoConfig.renderStatus === "done";

  const sections = [
    {
      icon: Film,
      label: "Avatar",
      description: `${avatar.style} · ${avatar.gender}`,
      done: isAvatarConfigured,
      color: "oklch(0.72 0.28 330)",
    },
    {
      icon: Mic,
      label: "Voice",
      description: isVoiceConfigured
        ? `${voice.voiceType} · ${voice.accent}`
        : "No script added",
      done: isVoiceConfigured,
      color: "oklch(0.68 0.25 200)",
    },
    {
      icon: Monitor,
      label: "Background",
      description: isBackgroundConfigured ? background.label : "Default studio",
      done: isBackgroundConfigured,
      color: "oklch(0.75 0.2 150)",
    },
    {
      icon: Music,
      label: "Sound",
      description: hasSounds
        ? `${soundEffects.filter((e) => e.enabled).length} tracks active`
        : "No sounds added",
      done: hasSounds,
      color: "oklch(0.8 0.2 60)",
    },
    {
      icon: Image,
      label: "Images",
      description: hasImages
        ? `${imagePrompts.filter((ip) => ip.status === "done").length} images ready`
        : "No images generated",
      done: hasImages,
      color: "oklch(0.72 0.28 290)",
    },
  ];

  const configuredCount = sections.filter((s) => s.done).length;
  const canRender =
    configuredCount > 0 && videoConfig.renderStatus !== "rendering";
  const isRendering = videoConfig.renderStatus === "rendering";

  const etaText = estimateRenderTime(
    videoConfig,
    isAvatarConfigured,
    hasSounds,
  );

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Configuration Summary */}
      <section>
        <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">
          Composition Status
        </Label>
        <div
          className="p-4 rounded-2xl border space-y-2"
          style={{
            background: "oklch(0.14 0.015 255)",
            borderColor: "oklch(0.26 0.04 265)",
          }}
        >
          {sections.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="flex items-center gap-3 py-2 border-b last:border-0"
                style={{ borderColor: "oklch(0.22 0.02 265)" }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{
                    background: s.done
                      ? `${s.color.replace(")", " / 0.12)")}`
                      : "oklch(0.18 0.02 265)",
                  }}
                >
                  <Icon
                    size={15}
                    style={{ color: s.done ? s.color : "oklch(0.4 0.02 260)" }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div
                    className="font-medium text-sm"
                    style={{
                      color: s.done
                        ? "oklch(0.9 0.01 260)"
                        : "oklch(0.5 0.02 260)",
                    }}
                  >
                    {s.label}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {s.description}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  {s.done ? (
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ background: "oklch(0.75 0.2 150 / 0.2)" }}
                    >
                      <Check
                        size={12}
                        style={{ color: "oklch(0.75 0.2 150)" }}
                        strokeWidth={3}
                      />
                    </div>
                  ) : (
                    <Circle
                      size={20}
                      style={{ color: "oklch(0.35 0.02 260)" }}
                    />
                  )}
                </div>
              </div>
            );
          })}

          {/* Summary bar */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-muted-foreground">
                {configuredCount}/{sections.length} components ready
              </span>
              <span
                className="text-xs font-mono"
                style={{ color: "oklch(0.72 0.28 330)" }}
              >
                {Math.round((configuredCount / sections.length) * 100)}%
              </span>
            </div>
            <div
              className="h-1.5 rounded-full overflow-hidden"
              style={{ background: "oklch(0.2 0.02 265)" }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.72 0.28 330), oklch(0.75 0.2 150))",
                }}
                initial={{ width: 0 }}
                animate={{
                  width: `${(configuredCount / sections.length) * 100}%`,
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Settings */}
      <section>
        <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">
          Export Settings
        </Label>
        <div className="grid grid-cols-3 gap-4">
          {/* Resolution */}
          <div>
            <Label className="text-xs text-muted-foreground mb-2 block">
              Resolution
            </Label>
            <div className="flex flex-col gap-1.5">
              {RESOLUTIONS.map((res) => (
                <button
                  type="button"
                  key={res}
                  onClick={() =>
                    videoConfig.renderStatus !== "rendering" &&
                    setVideoConfig(projectId, { resolution: res })
                  }
                  disabled={isRendering}
                  className="py-2 rounded-lg border text-xs font-medium transition-all duration-150"
                  style={{
                    background:
                      videoConfig.resolution === res
                        ? "oklch(0.72 0.28 330 / 0.15)"
                        : "oklch(0.16 0.02 260)",
                    borderColor:
                      videoConfig.resolution === res
                        ? "oklch(0.72 0.28 330 / 0.6)"
                        : "oklch(0.26 0.04 265)",
                    color:
                      videoConfig.resolution === res
                        ? "oklch(0.85 0.2 330)"
                        : "oklch(0.6 0.02 260)",
                  }}
                >
                  {res}
                </button>
              ))}
            </div>
          </div>

          {/* FPS */}
          <div>
            <Label className="text-xs text-muted-foreground mb-2 block">
              Frame Rate
            </Label>
            <div className="flex flex-col gap-1.5">
              {FPS_OPTIONS.map((fps) => (
                <button
                  type="button"
                  key={fps}
                  onClick={() =>
                    videoConfig.renderStatus !== "rendering" &&
                    setVideoConfig(projectId, { fps })
                  }
                  disabled={isRendering}
                  className="py-2 rounded-lg border text-xs font-medium transition-all duration-150"
                  style={{
                    background:
                      videoConfig.fps === fps
                        ? "oklch(0.68 0.25 200 / 0.15)"
                        : "oklch(0.16 0.02 260)",
                    borderColor:
                      videoConfig.fps === fps
                        ? "oklch(0.68 0.25 200 / 0.6)"
                        : "oklch(0.26 0.04 265)",
                    color:
                      videoConfig.fps === fps
                        ? "oklch(0.78 0.2 200)"
                        : "oklch(0.6 0.02 260)",
                  }}
                >
                  {fps} fps
                </button>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div>
            <Label className="text-xs text-muted-foreground mb-2 block">
              Duration
            </Label>
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-lg border"
              style={{
                background: "oklch(0.16 0.02 260)",
                borderColor: "oklch(0.26 0.04 265)",
              }}
            >
              <Input
                type="number"
                value={videoConfig.duration}
                onChange={(e) =>
                  setVideoConfig(projectId, {
                    duration: Math.max(
                      5,
                      Math.min(300, Number.parseInt(e.target.value) || 30),
                    ),
                  })
                }
                disabled={isRendering}
                className="border-0 bg-transparent p-0 text-center text-sm w-full h-auto focus-visible:ring-0"
                min={5}
                max={300}
              />
            </div>
            <div className="text-xs text-muted-foreground text-center mt-1">
              seconds
            </div>
            <div className="flex items-center justify-center gap-1 mt-2">
              <Clock size={11} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                ETA: {etaText}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Render Section */}
      <section
        className="p-6 rounded-2xl border"
        style={{
          background: isVideoRendered
            ? "oklch(0.75 0.2 150 / 0.06)"
            : "oklch(0.14 0.015 255)",
          borderColor: isVideoRendered
            ? "oklch(0.75 0.2 150 / 0.4)"
            : "oklch(0.26 0.04 265)",
        }}
      >
        {videoConfig.renderStatus === "idle" && (
          <>
            <div className="text-center mb-5">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3"
                style={{
                  background: "oklch(0.72 0.28 330 / 0.1)",
                  border: "1px solid oklch(0.72 0.28 330 / 0.3)",
                }}
              >
                <Cpu size={28} style={{ color: "oklch(0.72 0.28 330)" }} />
              </div>
              <h3 className="font-display font-bold text-lg text-foreground mb-1">
                Ready to Render
              </h3>
              <p className="text-sm text-muted-foreground">
                {canRender
                  ? `${configuredCount} component${configuredCount !== 1 ? "s" : ""} configured — estimated render time ${etaText}`
                  : "Configure at least one component before rendering"}
              </p>
            </div>
            <Button
              onClick={() => triggerRender(projectId)}
              disabled={!canRender}
              className="w-full font-display font-bold text-base py-6 rounded-xl transition-all duration-300"
              style={{
                background: canRender
                  ? "linear-gradient(135deg, oklch(0.72 0.28 330), oklch(0.6 0.28 290), oklch(0.68 0.25 200))"
                  : "oklch(0.2 0.02 265)",
                color: "oklch(0.98 0 0)",
                border: "none",
                boxShadow: canRender
                  ? "0 0 24px oklch(0.72 0.28 330 / 0.3)"
                  : "none",
              }}
            >
              <Play size={18} className="mr-2" />
              Render Video
            </Button>
          </>
        )}

        {videoConfig.renderStatus === "rendering" && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "oklch(0.72 0.28 330 / 0.15)" }}
              >
                <Cpu
                  size={18}
                  className="pulse-glow"
                  style={{ color: "oklch(0.72 0.28 330)" }}
                />
              </div>
              <div>
                <div className="font-display font-bold text-sm">
                  Rendering in progress...
                </div>
                <div className="text-xs text-muted-foreground">
                  {videoConfig.resolution} · {videoConfig.fps}fps ·{" "}
                  {videoConfig.duration}s
                </div>
              </div>
              <div
                className="ml-auto font-mono text-2xl font-bold"
                style={{ color: "oklch(0.72 0.28 330)" }}
              >
                {Math.floor(videoConfig.renderProgress)}%
              </div>
            </div>

            {/* Progress bar */}
            <div
              className="h-3 rounded-full overflow-hidden"
              style={{ background: "oklch(0.18 0.02 265)" }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.72 0.28 330), oklch(0.68 0.25 200), oklch(0.75 0.2 150))",
                  backgroundSize: "200% 100%",
                }}
                animate={{
                  width: `${videoConfig.renderProgress}%`,
                  backgroundPosition: ["0% 0%", "100% 0%"],
                }}
                transition={{
                  width: { duration: 0.3 },
                  backgroundPosition: {
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  },
                }}
              />
            </div>

            {/* Render steps */}
            <div className="grid grid-cols-3 gap-2 mt-2">
              {[
                { label: "Processing avatar", threshold: 30 },
                { label: "Syncing audio", threshold: 60 },
                { label: "Final export", threshold: 90 },
              ].map(({ label, threshold }) => (
                <div
                  key={label}
                  className="flex items-center gap-1.5 text-xs px-2 py-1.5 rounded-lg"
                  style={{
                    background:
                      videoConfig.renderProgress >= threshold
                        ? "oklch(0.75 0.2 150 / 0.1)"
                        : "oklch(0.16 0.02 260)",
                    color:
                      videoConfig.renderProgress >= threshold
                        ? "oklch(0.75 0.2 150)"
                        : "oklch(0.45 0.02 260)",
                  }}
                >
                  {videoConfig.renderProgress >= threshold ? (
                    <Check size={10} strokeWidth={3} />
                  ) : (
                    <div className="w-2 h-2 rounded-full border border-current opacity-50" />
                  )}
                  {label}
                </div>
              ))}
            </div>
          </div>
        )}

        {videoConfig.renderStatus === "done" && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-4"
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto"
              style={{
                background: "oklch(0.75 0.2 150 / 0.15)",
                border: "1px solid oklch(0.75 0.2 150 / 0.4)",
              }}
            >
              <Check
                size={28}
                style={{ color: "oklch(0.75 0.2 150)" }}
                strokeWidth={2.5}
              />
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-foreground mb-1">
                Render Complete!
              </h3>
              <p className="text-sm text-muted-foreground">
                Your avatar video is ready — {videoConfig.resolution} ·{" "}
                {videoConfig.fps}fps · {videoConfig.duration}s
              </p>
            </div>

            <div className="flex gap-3 justify-center">
              <Button
                onClick={handleDownload}
                disabled={isDownloading}
                className="gap-2 font-semibold px-6"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.75 0.2 150), oklch(0.68 0.25 200))",
                  color: "oklch(0.08 0.01 260)",
                  border: "none",
                }}
              >
                {isDownloading ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Download size={15} />
                )}
                {isDownloading ? "Preparing..." : "Download Video"}
              </Button>
              <Button
                variant="outline"
                className="gap-2 font-semibold"
                style={{
                  borderColor: "oklch(0.72 0.28 330 / 0.4)",
                  color: "oklch(0.72 0.28 330)",
                  background: "oklch(0.72 0.28 330 / 0.08)",
                }}
              >
                <Share2 size={15} />
                Share
              </Button>
            </div>

            <button
              type="button"
              onClick={() =>
                setVideoConfig(projectId, {
                  renderStatus: "idle",
                  renderProgress: 0,
                })
              }
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Re-render with new settings
            </button>
          </motion.div>
        )}
      </section>
    </div>
  );
}
