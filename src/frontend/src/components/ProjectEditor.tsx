import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStudio } from "@/context/StudioContext";
import {
  ArrowLeft,
  Brain,
  Check,
  Film,
  HelpCircle,
  Image,
  Layers,
  Mic,
  Music,
  Pencil,
  Play,
  Settings2,
  TrendingUp,
  User,
  Wand2,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import AIAssistant from "./AIAssistant";
import HelpCenter from "./HelpCenter";
import AIAvatarCreator from "./tabs/AIAvatarCreator";
import AIStoryWizard from "./tabs/AIStoryWizard";
import AnimeConverter from "./tabs/AnimeConverter";
import AvatarBuilder from "./tabs/AvatarBuilder";
import BackgroundStudio from "./tabs/BackgroundStudio";
import ImageGenerator from "./tabs/ImageGenerator";
import SocialMediaAutomation from "./tabs/SocialMediaAutomation";
import SoundEffects from "./tabs/SoundEffects";
import VideoComposer from "./tabs/VideoComposer";
import VoiceStudio from "./tabs/VoiceStudio";

interface ProjectEditorProps {
  projectId: string;
  onBack: () => void;
}

type TabId =
  | "avatar"
  | "voice"
  | "background"
  | "sounds"
  | "images"
  | "video"
  | "social"
  | "anime"
  | "wizard"
  | "creator";

const TABS: Array<{
  id: TabId;
  label: string;
  icon: React.ElementType;
  color: string;
}> = [
  { id: "avatar", label: "Avatar", icon: User, color: "oklch(0.72 0.28 330)" },
  { id: "voice", label: "Voice", icon: Mic, color: "oklch(0.68 0.25 200)" },
  {
    id: "background",
    label: "Background",
    icon: Layers,
    color: "oklch(0.75 0.2 150)",
  },
  { id: "sounds", label: "Sounds", icon: Music, color: "oklch(0.8 0.2 60)" },
  { id: "images", label: "Images", icon: Image, color: "oklch(0.72 0.28 290)" },
  { id: "video", label: "Video", icon: Film, color: "oklch(0.62 0.25 25)" },
  {
    id: "social",
    label: "Social",
    icon: TrendingUp,
    color: "oklch(0.78 0.22 155)",
  },
  {
    id: "anime",
    label: "Anime",
    icon: Wand2,
    color: "oklch(0.72 0.25 25)",
  },
  { id: "wizard", label: "Wizard", icon: Brain, color: "oklch(0.78 0.28 280)" },
  {
    id: "creator",
    label: "Creator",
    icon: Settings2,
    color: "oklch(0.72 0.28 330)",
  },
];

export default function ProjectEditor({
  projectId,
  onBack,
}: ProjectEditorProps) {
  const { projects, updateProjectName, triggerRender } = useStudio();
  const [activeTab, setActiveTab] = useState<TabId>("avatar");
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameValue, setNameValue] = useState("");
  const [helpOpen, setHelpOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut: "?" opens help when not focused in an input
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "?") {
        setHelpOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const pd = projects.find((p) => p.project.id === projectId);
  if (!pd) return null;

  function startEditName() {
    setNameValue(pd!.project.name);
    setIsEditingName(true);
    setTimeout(() => inputRef.current?.select(), 10);
  }

  function commitName() {
    if (nameValue.trim()) {
      updateProjectName(projectId, nameValue.trim());
    }
    setIsEditingName(false);
  }

  const renderStatus = pd.videoConfig.renderStatus;
  const isRendering = renderStatus === "rendering";

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ background: "oklch(0.1 0.01 260)" }}
    >
      {/* Top bar */}
      <header
        className="flex items-center gap-4 px-5 py-3 border-b flex-shrink-0"
        style={{
          background: "oklch(0.12 0.015 260)",
          borderColor: "oklch(0.22 0.03 265)",
        }}
      >
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
        >
          <ArrowLeft size={16} />
          <span className="hidden sm:inline">Projects</span>
        </button>

        <div className="w-px h-5 bg-border" />

        {/* Editable project name */}
        <div className="flex-1 flex items-center gap-2 min-w-0">
          {isEditingName ? (
            <Input
              ref={inputRef}
              value={nameValue}
              onChange={(e) => setNameValue(e.target.value)}
              onBlur={commitName}
              onKeyDown={(e) => {
                if (e.key === "Enter") commitName();
                if (e.key === "Escape") setIsEditingName(false);
              }}
              className="max-w-xs h-8 text-sm font-display font-bold"
              style={{
                background: "oklch(0.18 0.02 265)",
                borderColor: "oklch(0.72 0.28 330 / 0.5)",
              }}
            />
          ) : (
            <button
              type="button"
              onClick={startEditName}
              className="flex items-center gap-2 group"
            >
              <span className="font-display font-bold text-lg text-foreground truncate max-w-xs">
                {pd.project.name}
              </span>
              <Pencil
                size={13}
                className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
              />
            </button>
          )}
        </div>

        {/* Help button */}
        <button
          type="button"
          onClick={() => setHelpOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all hover:text-foreground hover:border-border"
          style={{
            borderColor: "oklch(0.28 0.04 265)",
            color: "oklch(0.5 0.03 260)",
            background: "transparent",
          }}
          title="Open Help Center (press ?)"
        >
          <HelpCircle size={14} />
          <span className="hidden sm:inline">Help</span>
        </button>

        {/* Render CTA */}
        {renderStatus === "done" ? (
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-medium"
            style={{
              background: "oklch(0.75 0.2 150 / 0.1)",
              borderColor: "oklch(0.75 0.2 150 / 0.4)",
              color: "oklch(0.75 0.2 150)",
            }}
          >
            <Check size={14} strokeWidth={3} />
            Rendered
          </div>
        ) : (
          <Button
            size="sm"
            onClick={() => {
              setActiveTab("video");
              if (!isRendering) triggerRender(projectId);
            }}
            disabled={isRendering}
            className="font-semibold gap-2"
            style={{
              background: isRendering
                ? "oklch(0.3 0.04 265)"
                : "linear-gradient(135deg, oklch(0.72 0.28 330), oklch(0.6 0.28 290))",
              color: "oklch(0.98 0 0)",
              border: "none",
            }}
          >
            {isRendering ? (
              <>
                <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                {Math.floor(pd.videoConfig.renderProgress)}%
              </>
            ) : (
              <>
                <Play size={13} />
                Render Video
              </>
            )}
          </Button>
        )}
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <nav
          className="w-[72px] flex flex-col items-stretch py-3 gap-0.5 border-r flex-shrink-0 overflow-y-auto"
          style={{
            background: "oklch(0.11 0.012 260)",
            borderColor: "oklch(0.2 0.03 265)",
            maxHeight: "calc(100vh - 52px)",
          }}
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                type="button"
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative mx-2 flex flex-col items-center gap-1.5 py-3.5 rounded-xl transition-all duration-200 group"
                style={{
                  background: isActive
                    ? `${tab.color.replace(")", " / 0.14)")}`
                    : "transparent",
                  border: isActive
                    ? `1px solid ${tab.color.replace(")", " / 0.35)")}`
                    : "1px solid transparent",
                  boxShadow: isActive
                    ? `0 2px 12px ${tab.color.replace(")", " / 0.18)")}`
                    : "none",
                }}
                title={tab.label}
              >
                {/* Hover fill for inactive tabs */}
                {!isActive && (
                  <div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                    style={{ background: "oklch(0.18 0.025 265)" }}
                  />
                )}

                <Icon
                  size={19}
                  className="relative z-10 transition-all duration-150"
                  style={{
                    color: isActive ? tab.color : "oklch(0.48 0.03 260)",
                    filter: isActive
                      ? `drop-shadow(0 0 6px ${tab.color.replace(")", " / 0.5)")})`
                      : "none",
                  }}
                />
                <span
                  className="relative z-10 text-[9px] font-semibold leading-none uppercase tracking-wide transition-colors duration-150"
                  style={{
                    color: isActive ? tab.color : "oklch(0.42 0.025 260)",
                    letterSpacing: "0.04em",
                  }}
                >
                  {tab.label}
                </span>

                {/* Active indicator — left edge bar */}
                {isActive && (
                  <motion.div
                    layoutId="activeTabBar"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-7 rounded-r-full"
                    style={{ background: tab.color }}
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Content area */}
        <main className="flex-1 overflow-y-auto p-6">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="h-full"
          >
            {/* Tab header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-1">
                {(() => {
                  const tab = TABS.find((t) => t.id === activeTab)!;
                  const Icon = tab.icon;
                  return (
                    <>
                      <Icon size={20} style={{ color: tab.color }} />
                      <h2
                        className="font-display font-bold text-2xl"
                        style={{ color: tab.color }}
                      >
                        {tab.label === "Background"
                          ? "Background Studio"
                          : tab.label === "Sounds"
                            ? "Sound Effects"
                            : tab.label === "Images"
                              ? "Image Generator"
                              : tab.label === "Video"
                                ? "Video Composer"
                                : tab.label === "Social"
                                  ? "Social Media Automation"
                                  : tab.label === "Anime"
                                    ? "Anime Video Converter"
                                    : tab.label === "Wizard"
                                      ? "AI Story Wizard"
                                      : tab.label === "Creator"
                                        ? "AI Avatar Creator"
                                        : `${tab.label} Studio`}
                      </h2>
                    </>
                  );
                })()}
              </div>
              <p className="text-sm text-muted-foreground">
                {activeTab === "avatar" &&
                  "Design your AI avatar's appearance and style"}
                {activeTab === "voice" &&
                  "Configure the voice and script for your avatar"}
                {activeTab === "background" &&
                  "Choose the scene environment for your video"}
                {activeTab === "sounds" &&
                  "Add and mix background music and sound effects"}
                {activeTab === "images" &&
                  "Generate AI images to use in your video"}
                {activeTab === "video" &&
                  "Configure export settings and render your video"}
                {activeTab === "social" &&
                  "AI-powered social media automation for viral 1-minute videos"}
                {activeTab === "anime" &&
                  "Convert any video to Japanese anime style with VFX layers"}
                {activeTab === "wizard" &&
                  "Answer guided questions in Hindi or English — AI configures your entire video"}
                {activeTab === "creator" &&
                  "Design a detailed AI avatar with face, body, outfit and special effects"}
              </p>
            </div>

            {/* Tab content */}
            {activeTab === "avatar" && <AvatarBuilder projectId={projectId} />}
            {activeTab === "voice" && <VoiceStudio projectId={projectId} />}
            {activeTab === "background" && (
              <BackgroundStudio projectId={projectId} />
            )}
            {activeTab === "sounds" && <SoundEffects projectId={projectId} />}
            {activeTab === "images" && <ImageGenerator projectId={projectId} />}
            {activeTab === "video" && <VideoComposer projectId={projectId} />}
            {activeTab === "social" && (
              <SocialMediaAutomation projectId={projectId} />
            )}
            {activeTab === "anime" && <AnimeConverter projectId={projectId} />}
            {activeTab === "wizard" && <AIStoryWizard projectId={projectId} />}
            {activeTab === "creator" && (
              <AIAvatarCreator projectId={projectId} />
            )}
          </motion.div>
        </main>
      </div>

      {/* AI Assistant floating panel */}
      <AIAssistant projectId={projectId} />

      {/* Help Center overlay */}
      <HelpCenter isOpen={helpOpen} onClose={() => setHelpOpen(false)} />
    </div>
  );
}
