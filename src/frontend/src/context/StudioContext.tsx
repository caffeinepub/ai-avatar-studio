import type React from "react";
import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AvatarConfig {
  style: "cartoon" | "realistic" | "anime" | "3d";
  gender: "male" | "female" | "non-binary";
  ageRange: "child" | "young" | "adult" | "senior";
  skinTone: string;
  hairColor: string;
  outfitStyle: string;
}

export interface VoiceConfig {
  voiceType: "male" | "female" | "child" | "narrator";
  accent: string;
  tone: "friendly" | "professional" | "dramatic" | "energetic";
  scriptText: string;
}

export interface Background {
  sceneType:
    | "studio"
    | "outdoor"
    | "fantasy"
    | "futuristic"
    | "abstract"
    | "custom";
  label: string;
}

export interface SoundEffect {
  id: string;
  name: string;
  category: "ambient" | "music" | "sfx";
  volume: number;
  enabled: boolean;
}

export interface ImagePrompt {
  id: string;
  promptText: string;
  status: "idle" | "generating" | "done";
}

export interface VideoConfig {
  resolution: "720p" | "1080p" | "4K";
  duration: number;
  fps: 24 | 30 | 60;
  renderStatus: "idle" | "rendering" | "done";
  renderProgress: number;
}

export interface SocialPost {
  id: string;
  platform: string;
  niche: string;
  hook: string;
  script: string;
  status: "draft" | "ready" | "scheduled";
  scheduledDate?: string;
  createdAt: Date;
}

export interface SocialMediaConfig {
  platform: "tiktok" | "instagram" | "youtube" | "facebook";
  niche: string;
  selectedHook: string;
  generatedScript: string;
  posts: SocialPost[];
  isConfigured: boolean;
}

export interface VFXLayer {
  id: string;
  name: string;
  enabled: boolean;
  intensity: number; // 0-100
}

export interface AnimeColorGrade {
  hueShift: number; // -180 to 180
  saturation: number; // 0-200
  contrast: number; // 0-200
  bloom: number; // 0-100
}

export interface AnimeConfig {
  animeStyle: string; // style key
  vfxLayers: VFXLayer[];
  colorGrade: AnimeColorGrade;
  sourceType: "upload" | "url" | "generate";
  sourceUrl: string;
  conversionStatus: "idle" | "converting" | "done";
  conversionProgress: number;
}

export interface WizardStep {
  id: string;
  question_en: string;
  question_hi: string;
  options: Array<{
    value: string;
    label_en: string;
    label_hi: string;
    emoji: string;
  }>;
}

export interface WizardConfig {
  isActive: boolean;
  isComplete: boolean;
  currentStep: number;
  language: "en" | "hi";
  answers: Record<string, string>;
  storyText: string;
  generatedTitle: string;
}

export interface ExtendedAvatarConfig {
  faceShape: "round" | "oval" | "square" | "heart" | "diamond";
  eyeStyle: "normal" | "large-anime" | "almond" | "narrow" | "round-cute";
  eyeColor: string;
  noseStyle: "small" | "medium" | "wide" | "pointed";
  mouthExpression: "happy" | "neutral" | "serious" | "smirk" | "open";
  eyebrows: "thin" | "thick" | "arched" | "flat" | "angry";
  bodyType: "slim" | "athletic" | "curvy" | "muscular" | "chibi";
  hasGlasses: boolean;
  hatStyle: "none" | "cap" | "anime-band" | "crown";
  hasEarrings: boolean;
  hasNecklace: boolean;
  hasScars: boolean;
  hasTattoos: boolean;
  hasFreckles: boolean;
  hasGlowingEyes: boolean;
  auraColor: string;
  outfitCategory:
    | "casual"
    | "business"
    | "fantasy-armor"
    | "school-uniform"
    | "ninja"
    | "samurai"
    | "sci-fi"
    | "royal"
    | "sports"
    | "traditional-indian";
  aiDescription: string;
  generationStatus: "idle" | "generating" | "done";
}

export interface ProjectData {
  project: Project;
  avatar: AvatarConfig;
  voice: VoiceConfig;
  background: Background;
  soundEffects: SoundEffect[];
  imagePrompts: ImagePrompt[];
  videoConfig: VideoConfig;
  socialMedia: SocialMediaConfig;
  animeConfig: AnimeConfig;
  wizardConfig: WizardConfig;
  extendedAvatar: ExtendedAvatarConfig;
}

// ─── Default Factories ────────────────────────────────────────────────────────

const defaultWizardConfig = (): WizardConfig => ({
  isActive: false,
  isComplete: false,
  currentStep: 0,
  language: "en",
  answers: {},
  storyText: "",
  generatedTitle: "",
});

const defaultExtendedAvatar = (): ExtendedAvatarConfig => ({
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
  auraColor: "oklch(0.72 0.28 330)",
  outfitCategory: "casual",
  aiDescription: "",
  generationStatus: "idle",
});

const defaultAvatar = (): AvatarConfig => ({
  style: "realistic",
  gender: "female",
  ageRange: "adult",
  skinTone: "#D4A574",
  hairColor: "#2C1810",
  outfitStyle: "Business",
});

const defaultVoice = (): VoiceConfig => ({
  voiceType: "female",
  accent: "American",
  tone: "professional",
  scriptText: "",
});

const defaultBackground = (): Background => ({
  sceneType: "studio",
  label: "Studio",
});

const defaultVideoConfig = (): VideoConfig => ({
  resolution: "1080p",
  duration: 30,
  fps: 30,
  renderStatus: "idle",
  renderProgress: 0,
});

const defaultSocialMedia = (): SocialMediaConfig => ({
  platform: "tiktok",
  niche: "",
  selectedHook: "",
  generatedScript: "",
  posts: [],
  isConfigured: false,
});

const defaultAnimeConfig = (): AnimeConfig => ({
  animeStyle: "",
  vfxLayers: [
    { id: "speed-lines", name: "Speed Lines", enabled: false, intensity: 60 },
    { id: "energy-aura", name: "Energy Aura", enabled: false, intensity: 50 },
    { id: "sakura", name: "Sakura Petals", enabled: false, intensity: 40 },
    { id: "rain", name: "Rain / Weather", enabled: false, intensity: 55 },
    {
      id: "lightning",
      name: "Lightning Strike",
      enabled: false,
      intensity: 80,
    },
    { id: "screen-shake", name: "Screen Shake", enabled: false, intensity: 70 },
    { id: "halftone", name: "Halftone Dots", enabled: false, intensity: 45 },
    { id: "lens-flare", name: "Lens Flare", enabled: false, intensity: 35 },
  ],
  colorGrade: { hueShift: 0, saturation: 130, contrast: 110, bloom: 20 },
  sourceType: "generate",
  sourceUrl: "",
  conversionStatus: "idle",
  conversionProgress: 0,
});

// ─── Sample Project ───────────────────────────────────────────────────────────

const sampleProject: ProjectData = {
  project: {
    id: "sample-001",
    name: "My First Avatar",
    createdAt: new Date("2026-02-15T10:30:00"),
    updatedAt: new Date("2026-02-28T14:22:00"),
  },
  avatar: {
    style: "realistic",
    gender: "female",
    ageRange: "young",
    skinTone: "#C8956C",
    hairColor: "#1A0A00",
    outfitStyle: "Business",
  },
  voice: {
    voiceType: "female",
    accent: "American",
    tone: "friendly",
    scriptText:
      "Welcome to the future of AI video generation. Today, I'll show you how our platform transforms your ideas into stunning visual stories with just a few clicks.",
  },
  background: {
    sceneType: "futuristic",
    label: "Futuristic",
  },
  soundEffects: [
    {
      id: "se-1",
      name: "Ambient Hum",
      category: "ambient",
      volume: 40,
      enabled: true,
    },
    {
      id: "se-2",
      name: "Epic Orchestra",
      category: "music",
      volume: 65,
      enabled: true,
    },
  ],
  imagePrompts: [
    {
      id: "ip-1",
      promptText:
        "Futuristic cityscape at sunset with neon lights reflecting on wet streets",
      status: "done",
    },
    {
      id: "ip-2",
      promptText: "Abstract neural network visualization with glowing nodes",
      status: "done",
    },
  ],
  videoConfig: {
    resolution: "1080p",
    duration: 45,
    fps: 30,
    renderStatus: "idle",
    renderProgress: 0,
  },
  socialMedia: {
    platform: "tiktok",
    niche: "Finance Tips",
    selectedHook:
      "Stop wasting money on things you don't need! Here's the one trick millionaires use every day...",
    generatedScript: "",
    posts: [
      {
        id: "sp-1",
        platform: "TikTok",
        niche: "Finance Tips",
        hook: "Stop wasting money on things you don't need! Here's the one trick millionaires use every day...",
        script:
          "Stop wasting money on things you don't need! Here's the ONE trick millionaires use every single day... Most people think getting rich is about earning more. It's not. It's about keeping more. Follow for daily money tips that will change how you think about wealth.",
        status: "ready",
        createdAt: new Date("2026-02-28"),
      },
    ],
    isConfigured: true,
  },
  animeConfig: defaultAnimeConfig(),
  wizardConfig: defaultWizardConfig(),
  extendedAvatar: defaultExtendedAvatar(),
};

// ─── Context ──────────────────────────────────────────────────────────────────

interface StudioContextValue {
  projects: ProjectData[];
  createProject: (name: string) => ProjectData;
  deleteProject: (id: string) => void;
  updateProjectName: (id: string, name: string) => void;
  setAvatar: (id: string, avatar: Partial<AvatarConfig>) => void;
  setVoice: (id: string, voice: Partial<VoiceConfig>) => void;
  setBackground: (id: string, background: Background) => void;
  addSoundEffect: (id: string, effect: Omit<SoundEffect, "id">) => void;
  removeSoundEffect: (projectId: string, effectId: string) => void;
  updateSoundEffectVolume: (
    projectId: string,
    effectId: string,
    volume: number,
  ) => void;
  toggleSoundEffect: (projectId: string, effectId: string) => void;
  addImagePrompt: (projectId: string, promptText: string) => void;
  removeImagePrompt: (projectId: string, promptId: string) => void;
  setImagePromptStatus: (
    projectId: string,
    promptId: string,
    status: ImagePrompt["status"],
  ) => void;
  setVideoConfig: (id: string, config: Partial<VideoConfig>) => void;
  triggerRender: (id: string) => void;
  setSocialMedia: (id: string, config: Partial<SocialMediaConfig>) => void;
  setAnimeConfig: (id: string, config: Partial<AnimeConfig>) => void;
  toggleVFXLayer: (projectId: string, layerId: string) => void;
  setVFXIntensity: (
    projectId: string,
    layerId: string,
    intensity: number,
  ) => void;
  setWizardConfig: (projectId: string, config: Partial<WizardConfig>) => void;
  setExtendedAvatar: (
    projectId: string,
    config: Partial<ExtendedAvatarConfig>,
  ) => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error("useStudio must be used within StudioProvider");
  return ctx;
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<ProjectData[]>([sampleProject]);
  const renderTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const updateProject = useCallback(
    (id: string, updater: (p: ProjectData) => ProjectData) => {
      setProjects((prev) =>
        prev.map((p) => (p.project.id === id ? updater(p) : p)),
      );
    },
    [],
  );

  const createProject = useCallback((name: string): ProjectData => {
    const newProject: ProjectData = {
      project: {
        id: `proj-${Date.now()}`,
        name,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      avatar: defaultAvatar(),
      voice: defaultVoice(),
      background: defaultBackground(),
      soundEffects: [],
      imagePrompts: [],
      videoConfig: defaultVideoConfig(),
      socialMedia: defaultSocialMedia(),
      animeConfig: defaultAnimeConfig(),
      wizardConfig: defaultWizardConfig(),
      extendedAvatar: defaultExtendedAvatar(),
    };
    setProjects((prev) => [...prev, newProject]);
    return newProject;
  }, []);

  const deleteProject = useCallback((id: string) => {
    setProjects((prev) => prev.filter((p) => p.project.id !== id));
  }, []);

  const updateProjectName = useCallback(
    (id: string, name: string) => {
      updateProject(id, (p) => ({
        ...p,
        project: { ...p.project, name, updatedAt: new Date() },
      }));
    },
    [updateProject],
  );

  const setAvatar = useCallback(
    (id: string, avatar: Partial<AvatarConfig>) => {
      updateProject(id, (p) => ({
        ...p,
        avatar: { ...p.avatar, ...avatar },
        project: { ...p.project, updatedAt: new Date() },
      }));
    },
    [updateProject],
  );

  const setVoice = useCallback(
    (id: string, voice: Partial<VoiceConfig>) => {
      updateProject(id, (p) => ({
        ...p,
        voice: { ...p.voice, ...voice },
        project: { ...p.project, updatedAt: new Date() },
      }));
    },
    [updateProject],
  );

  const setBackground = useCallback(
    (id: string, background: Background) => {
      updateProject(id, (p) => ({
        ...p,
        background,
        project: { ...p.project, updatedAt: new Date() },
      }));
    },
    [updateProject],
  );

  const addSoundEffect = useCallback(
    (id: string, effect: Omit<SoundEffect, "id">) => {
      updateProject(id, (p) => ({
        ...p,
        soundEffects: [
          ...p.soundEffects,
          { ...effect, id: `se-${Date.now()}` },
        ],
        project: { ...p.project, updatedAt: new Date() },
      }));
    },
    [updateProject],
  );

  const removeSoundEffect = useCallback(
    (projectId: string, effectId: string) => {
      updateProject(projectId, (p) => ({
        ...p,
        soundEffects: p.soundEffects.filter((e) => e.id !== effectId),
        project: { ...p.project, updatedAt: new Date() },
      }));
    },
    [updateProject],
  );

  const updateSoundEffectVolume = useCallback(
    (projectId: string, effectId: string, volume: number) => {
      updateProject(projectId, (p) => ({
        ...p,
        soundEffects: p.soundEffects.map((e) =>
          e.id === effectId ? { ...e, volume } : e,
        ),
      }));
    },
    [updateProject],
  );

  const toggleSoundEffect = useCallback(
    (projectId: string, effectId: string) => {
      updateProject(projectId, (p) => ({
        ...p,
        soundEffects: p.soundEffects.map((e) =>
          e.id === effectId ? { ...e, enabled: !e.enabled } : e,
        ),
      }));
    },
    [updateProject],
  );

  const addImagePrompt = useCallback(
    (projectId: string, promptText: string) => {
      const newPrompt: ImagePrompt = {
        id: `ip-${Date.now()}`,
        promptText,
        status: "idle",
      };
      updateProject(projectId, (p) => ({
        ...p,
        imagePrompts: [...p.imagePrompts, newPrompt],
        project: { ...p.project, updatedAt: new Date() },
      }));
    },
    [updateProject],
  );

  const removeImagePrompt = useCallback(
    (projectId: string, promptId: string) => {
      updateProject(projectId, (p) => ({
        ...p,
        imagePrompts: p.imagePrompts.filter((ip) => ip.id !== promptId),
        project: { ...p.project, updatedAt: new Date() },
      }));
    },
    [updateProject],
  );

  const setImagePromptStatus = useCallback(
    (projectId: string, promptId: string, status: ImagePrompt["status"]) => {
      updateProject(projectId, (p) => ({
        ...p,
        imagePrompts: p.imagePrompts.map((ip) =>
          ip.id === promptId ? { ...ip, status } : ip,
        ),
      }));
    },
    [updateProject],
  );

  const setVideoConfig = useCallback(
    (id: string, config: Partial<VideoConfig>) => {
      updateProject(id, (p) => ({
        ...p,
        videoConfig: { ...p.videoConfig, ...config },
      }));
    },
    [updateProject],
  );

  const setSocialMedia = useCallback(
    (id: string, config: Partial<SocialMediaConfig>) => {
      updateProject(id, (p) => ({
        ...p,
        socialMedia: { ...p.socialMedia, ...config },
        project: { ...p.project, updatedAt: new Date() },
      }));
    },
    [updateProject],
  );

  const setAnimeConfig = useCallback(
    (id: string, config: Partial<AnimeConfig>) => {
      updateProject(id, (p) => ({
        ...p,
        animeConfig: { ...(p.animeConfig ?? defaultAnimeConfig()), ...config },
        project: { ...p.project, updatedAt: new Date() },
      }));
    },
    [updateProject],
  );

  const toggleVFXLayer = useCallback(
    (projectId: string, layerId: string) => {
      updateProject(projectId, (p) => ({
        ...p,
        animeConfig: {
          ...(p.animeConfig ?? defaultAnimeConfig()),
          vfxLayers: (p.animeConfig ?? defaultAnimeConfig()).vfxLayers.map(
            (layer) =>
              layer.id === layerId
                ? { ...layer, enabled: !layer.enabled }
                : layer,
          ),
        },
        project: { ...p.project, updatedAt: new Date() },
      }));
    },
    [updateProject],
  );

  const setVFXIntensity = useCallback(
    (projectId: string, layerId: string, intensity: number) => {
      updateProject(projectId, (p) => ({
        ...p,
        animeConfig: {
          ...(p.animeConfig ?? defaultAnimeConfig()),
          vfxLayers: (p.animeConfig ?? defaultAnimeConfig()).vfxLayers.map(
            (layer) => (layer.id === layerId ? { ...layer, intensity } : layer),
          ),
        },
      }));
    },
    [updateProject],
  );

  const setWizardConfig = useCallback(
    (projectId: string, config: Partial<WizardConfig>) => {
      updateProject(projectId, (p) => ({
        ...p,
        wizardConfig: {
          ...(p.wizardConfig ?? defaultWizardConfig()),
          ...config,
        },
        project: { ...p.project, updatedAt: new Date() },
      }));
    },
    [updateProject],
  );

  const setExtendedAvatar = useCallback(
    (projectId: string, config: Partial<ExtendedAvatarConfig>) => {
      updateProject(projectId, (p) => ({
        ...p,
        extendedAvatar: {
          ...(p.extendedAvatar ?? defaultExtendedAvatar()),
          ...config,
        },
        project: { ...p.project, updatedAt: new Date() },
      }));
    },
    [updateProject],
  );

  const triggerRender = useCallback((id: string) => {
    if (renderTimerRef.current) clearInterval(renderTimerRef.current);

    setProjects((prev) =>
      prev.map((p) =>
        p.project.id === id
          ? {
              ...p,
              videoConfig: {
                ...p.videoConfig,
                renderStatus: "rendering",
                renderProgress: 0,
              },
            }
          : p,
      ),
    );

    let progress = 0;
    renderTimerRef.current = setInterval(() => {
      progress += Math.random() * 8 + 2;
      if (progress >= 100) {
        progress = 100;
        if (renderTimerRef.current) clearInterval(renderTimerRef.current);
        setProjects((prev) =>
          prev.map((p) =>
            p.project.id === id
              ? {
                  ...p,
                  videoConfig: {
                    ...p.videoConfig,
                    renderStatus: "done",
                    renderProgress: 100,
                  },
                }
              : p,
          ),
        );
      } else {
        const snap = progress;
        setProjects((prev) =>
          prev.map((p) =>
            p.project.id === id
              ? {
                  ...p,
                  videoConfig: { ...p.videoConfig, renderProgress: snap },
                }
              : p,
          ),
        );
      }
    }, 150);
  }, []);

  const value: StudioContextValue = {
    projects,
    createProject,
    deleteProject,
    updateProjectName,
    setAvatar,
    setVoice,
    setBackground,
    addSoundEffect,
    removeSoundEffect,
    updateSoundEffectVolume,
    toggleSoundEffect,
    addImagePrompt,
    removeImagePrompt,
    setImagePromptStatus,
    setVideoConfig,
    triggerRender,
    setSocialMedia,
    setAnimeConfig,
    toggleVFXLayer,
    setVFXIntensity,
    setWizardConfig,
    setExtendedAvatar,
  };

  return (
    <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
  );
}
