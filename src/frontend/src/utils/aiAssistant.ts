import type {
  AvatarConfig,
  Background,
  ProjectData,
  SoundEffect,
  VideoConfig,
  VoiceConfig,
} from "@/context/StudioContext";

// ─── Type Definitions ─────────────────────────────────────────────────────────

export interface AIActions {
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
  addImagePrompt: (projectId: string, promptText: string) => void;
  setImagePromptStatus: (
    projectId: string,
    promptId: string,
    status: "idle" | "generating" | "done",
  ) => void;
  setVideoConfig: (id: string, config: Partial<VideoConfig>) => void;
  triggerRender: (id: string) => void;
  // Extended actions
  toggleVFXLayer?: (projectId: string, layerId: string) => void;
  setAnimeConfig?: (
    id: string,
    config: Partial<import("@/context/StudioContext").AnimeConfig>,
  ) => void;
  setSocialMedia?: (
    id: string,
    config: Partial<import("@/context/StudioContext").SocialMediaConfig>,
  ) => void;
  setWizardConfig?: (
    id: string,
    config: Partial<import("@/context/StudioContext").WizardConfig>,
  ) => void;
}

// ─── Helper: Normalize text ───────────────────────────────────────────────────

function normalize(text: string): string {
  return text.toLowerCase().trim();
}

function has(msg: string, ...terms: string[]): boolean {
  return terms.some((t) => msg.includes(t));
}

// ─── Skin tone map ────────────────────────────────────────────────────────────

const SKIN_TONES: Record<string, string> = {
  dark: "#4A2C17",
  "dark skin": "#4A2C17",
  light: "#F4C8A0",
  "light skin": "#F4C8A0",
  tan: "#C8956C",
  "tan skin": "#C8956C",
  pale: "#F9E4D1",
  "pale skin": "#F9E4D1",
  medium: "#C8956C",
  "medium skin": "#C8956C",
  olive: "#A07850",
  "olive skin": "#A07850",
};

// ─── Background label map ─────────────────────────────────────────────────────

const BG_MAP: Record<
  string,
  { sceneType: Background["sceneType"]; label: string }
> = {
  studio: { sceneType: "studio", label: "Studio" },
  outdoor: { sceneType: "outdoor", label: "Outdoor" },
  nature: { sceneType: "outdoor", label: "Outdoor" },
  outside: { sceneType: "outdoor", label: "Outdoor" },
  fantasy: { sceneType: "fantasy", label: "Fantasy" },
  magical: { sceneType: "fantasy", label: "Fantasy" },
  futuristic: { sceneType: "futuristic", label: "Futuristic" },
  future: { sceneType: "futuristic", label: "Futuristic" },
  scifi: { sceneType: "futuristic", label: "Futuristic" },
  "sci-fi": { sceneType: "futuristic", label: "Futuristic" },
  cyberpunk: { sceneType: "futuristic", label: "Futuristic" },
  abstract: { sceneType: "abstract", label: "Abstract" },
  minimal: { sceneType: "abstract", label: "Abstract" },
};

// ─── Main parser/executor ─────────────────────────────────────────────────────

export function parseAndExecuteCommand(
  message: string,
  project: ProjectData,
  actions: AIActions,
): string {
  const msg = normalize(message);
  const projectId = project.project.id;
  const results: string[] = [];

  // ── Avatar: style ──────────────────────────────────────────────────────────
  if (
    has(
      msg,
      "cartoon avatar",
      "cartoon style",
      "make it cartoon",
      "make avatar cartoon",
    )
  ) {
    actions.setAvatar(projectId, { style: "cartoon" });
    results.push("✦ Avatar style set to **Cartoon**");
  } else if (
    has(
      msg,
      "realistic avatar",
      "realistic style",
      "make it realistic",
      "make avatar realistic",
      "photorealistic",
    )
  ) {
    actions.setAvatar(projectId, { style: "realistic" });
    results.push("✦ Avatar style set to **Realistic**");
  } else if (
    has(
      msg,
      "anime avatar",
      "anime style",
      "make it anime",
      "make avatar anime",
    )
  ) {
    actions.setAvatar(projectId, { style: "anime" });
    results.push("✦ Avatar style set to **Anime**");
  } else if (
    has(msg, "3d avatar", "3d style", "make it 3d", "make avatar 3d", "three d")
  ) {
    actions.setAvatar(projectId, { style: "3d" });
    results.push("✦ Avatar style set to **3D**");
  }

  // ── Avatar: gender ────────────────────────────────────────────────────────
  if (
    has(
      msg,
      "male avatar",
      "make it male",
      "change to male",
      "male character",
      "set avatar male",
    ) &&
    !has(msg, "female")
  ) {
    actions.setAvatar(projectId, { gender: "male" });
    results.push("✦ Avatar gender set to **Male**");
  } else if (
    has(
      msg,
      "female avatar",
      "make it female",
      "change to female",
      "female character",
      "set avatar female",
    )
  ) {
    actions.setAvatar(projectId, { gender: "female" });
    results.push("✦ Avatar gender set to **Female**");
  } else if (has(msg, "non-binary", "nonbinary", "non binary")) {
    actions.setAvatar(projectId, { gender: "non-binary" });
    results.push("✦ Avatar gender set to **Non-binary**");
  }

  // ── Avatar: age range ─────────────────────────────────────────────────────
  if (
    has(msg, "child avatar", "kid avatar", "young kid", "make avatar child")
  ) {
    actions.setAvatar(projectId, { ageRange: "child" });
    results.push("✦ Avatar age range set to **Child**");
  } else if (
    has(msg, "young avatar", "young adult", "teen avatar", "make avatar young")
  ) {
    actions.setAvatar(projectId, { ageRange: "young" });
    results.push("✦ Avatar age range set to **Young Adult**");
  } else if (
    has(
      msg,
      "senior avatar",
      "old avatar",
      "elderly",
      "make avatar senior",
      "older avatar",
    )
  ) {
    actions.setAvatar(projectId, { ageRange: "senior" });
    results.push("✦ Avatar age range set to **Senior**");
  } else if (has(msg, "adult avatar", "make avatar adult")) {
    actions.setAvatar(projectId, { ageRange: "adult" });
    results.push("✦ Avatar age range set to **Adult**");
  }

  // ── Avatar: outfit ────────────────────────────────────────────────────────
  const outfitMatch = (() => {
    if (
      has(msg, "casual outfit", "casual style", "casual clothes", "casual wear")
    )
      return "Casual";
    if (
      has(msg, "business outfit", "business style", "formal", "business attire")
    )
      return "Business";
    if (
      has(
        msg,
        "fantasy outfit",
        "fantasy costume",
        "magical outfit",
        "fantasy wear",
      )
    )
      return "Fantasy";
    if (
      has(
        msg,
        "sci-fi outfit",
        "scifi outfit",
        "futuristic outfit",
        "space outfit",
      )
    )
      return "Sci-Fi";
    if (has(msg, "sport outfit", "sports outfit", "athletic outfit", "sporty"))
      return "Sport";
    if (has(msg, "military outfit", "military")) return "Military";
    if (has(msg, "royal outfit", "royal", "queen outfit", "king outfit"))
      return "Royal";
    return null;
  })();
  if (outfitMatch) {
    actions.setAvatar(projectId, { outfitStyle: outfitMatch });
    results.push(`✦ Avatar outfit set to **${outfitMatch}**`);
  }

  // ── Avatar: skin tone ─────────────────────────────────────────────────────
  for (const [key, hex] of Object.entries(SKIN_TONES)) {
    if (msg.includes(key)) {
      actions.setAvatar(projectId, { skinTone: hex });
      results.push(`✦ Skin tone updated to **${key}**`);
      break;
    }
  }

  // ── Voice: type ───────────────────────────────────────────────────────────
  if (
    has(msg, "male voice", "man voice", "deep voice", "masculine voice") &&
    !has(msg, "female")
  ) {
    actions.setVoice(projectId, { voiceType: "male" });
    results.push("✦ Voice type set to **Male**");
  } else if (has(msg, "female voice", "woman voice", "feminine voice")) {
    actions.setVoice(projectId, { voiceType: "female" });
    results.push("✦ Voice type set to **Female**");
  } else if (has(msg, "child voice", "kid voice", "young voice")) {
    actions.setVoice(projectId, { voiceType: "child" });
    results.push("✦ Voice type set to **Child**");
  } else if (
    has(
      msg,
      "narrator voice",
      "narration voice",
      "narrator",
      "storyteller voice",
    )
  ) {
    actions.setVoice(projectId, { voiceType: "narrator" });
    results.push("✦ Voice type set to **Narrator**");
  }

  // ── Voice: accent ─────────────────────────────────────────────────────────
  const accentMatch = (() => {
    if (has(msg, "british accent", "british english", "uk accent"))
      return "British";
    if (has(msg, "american accent", "us accent", "american english"))
      return "American";
    if (has(msg, "australian accent", "aussie accent")) return "Australian";
    if (has(msg, "indian accent", "hindi accent")) return "Indian";
    if (has(msg, "spanish accent", "latin accent")) return "Spanish";
    if (has(msg, "french accent", "french english")) return "French";
    if (has(msg, "german accent")) return "German";
    if (has(msg, "japanese accent")) return "Japanese";
    return null;
  })();
  if (accentMatch) {
    actions.setVoice(projectId, { accent: accentMatch });
    results.push(`✦ Voice accent set to **${accentMatch}**`);
  }

  // ── Voice: tone ───────────────────────────────────────────────────────────
  const toneMatch = (() => {
    if (has(msg, "friendly tone", "warm tone", "cheerful tone", "happy tone"))
      return "friendly";
    if (has(msg, "professional tone", "formal tone", "corporate tone"))
      return "professional";
    if (has(msg, "dramatic tone", "intense tone", "serious tone", "epic tone"))
      return "dramatic";
    if (
      has(msg, "energetic tone", "excited tone", "lively tone", "upbeat tone")
    )
      return "energetic";
    return null;
  })();
  if (toneMatch) {
    actions.setVoice(projectId, { tone: toneMatch as VoiceConfig["tone"] });
    results.push(`✦ Voice tone set to **${toneMatch}**`);
  }

  // ── Voice: script ─────────────────────────────────────────────────────────
  const scriptMatch = msg.match(
    /(?:set script to|script:|script text:?)\s+(.+)/,
  );
  if (scriptMatch) {
    const scriptText = scriptMatch[1].trim();
    actions.setVoice(projectId, { scriptText });
    results.push(
      `✦ Script text updated to: "*${scriptText.slice(0, 60)}${scriptText.length > 60 ? "…" : ""}*"`,
    );
  }

  // ── Background ────────────────────────────────────────────────────────────
  for (const [keyword, bg] of Object.entries(BG_MAP)) {
    if (
      msg.includes(`${keyword} background`) ||
      msg.includes(`background to ${keyword}`) ||
      msg.includes(`background ${keyword}`) ||
      msg.includes(`set background ${keyword}`)
    ) {
      actions.setBackground(projectId, bg);
      results.push(`✦ Background set to **${bg.label}**`);
      break;
    }
  }

  // ── Sound effects ─────────────────────────────────────────────────────────
  if (
    has(
      msg,
      "remove all sounds",
      "clear all sounds",
      "delete all sounds",
      "remove sounds",
    )
  ) {
    const count = project.soundEffects.length;
    for (const se of project.soundEffects) {
      actions.removeSoundEffect(projectId, se.id);
    }
    results.push(
      `✦ Removed **${count}** sound effect${count !== 1 ? "s" : ""}`,
    );
  } else {
    // Add ambient
    if (
      has(
        msg,
        "add ambient",
        "ambient sound",
        "ambient music",
        "add atmosphere",
      )
    ) {
      actions.addSoundEffect(projectId, {
        name: "Ambient Atmosphere",
        category: "ambient",
        volume: 40,
        enabled: true,
      });
      results.push("✦ Added **Ambient Atmosphere** sound effect");
    }
    // Add music
    if (
      has(msg, "add music", "background music", "add soundtrack", "add score")
    ) {
      actions.addSoundEffect(projectId, {
        name: "Cinematic Score",
        category: "music",
        volume: 60,
        enabled: true,
      });
      results.push("✦ Added **Cinematic Score** music track");
    }
    // Add sfx
    if (has(msg, "add sfx", "add sound effect", "add fx", "sound effects")) {
      actions.addSoundEffect(projectId, {
        name: "Transition FX",
        category: "sfx",
        volume: 50,
        enabled: true,
      });
      results.push("✦ Added **Transition FX** sound effect");
    }

    // Volume up/down by sound name
    const volMatch = msg.match(/volume (up|down)(?: for| on)?\s+(.+)/);
    if (volMatch) {
      const direction = volMatch[1];
      const soundName = volMatch[3].trim();
      const found = project.soundEffects.find((se) =>
        se.name.toLowerCase().includes(soundName),
      );
      if (found) {
        const newVol = Math.max(
          0,
          Math.min(100, found.volume + (direction === "up" ? 20 : -20)),
        );
        actions.updateSoundEffectVolume(projectId, found.id, newVol);
        results.push(`✦ ${found.name} volume set to **${newVol}%**`);
      }
    }
  }

  // ── Image generation ──────────────────────────────────────────────────────
  const imageMatch = msg.match(
    /(?:generate image(?:s)? (?:of|for)?|add image(?:s)? (?:of|for)?|create image(?:s)? (?:of|for)?|image of)\s+(.+)/,
  );
  if (imageMatch) {
    const promptText = imageMatch[1].trim();
    const displayPrompt =
      promptText.charAt(0).toUpperCase() + promptText.slice(1);

    // Simulate async generation
    actions.addImagePrompt(projectId, displayPrompt);

    // We'll use a timeout to simulate generation
    // The actual status update happens via a side-effect in the component
    results.push(
      `✦ Queued image generation: "*${displayPrompt.slice(0, 60)}${displayPrompt.length > 60 ? "…" : ""}*"`,
    );
  }

  // ── Video: resolution ────────────────────────────────────────────────────
  if (has(msg, "720p", "set resolution 720", "resolution to 720")) {
    actions.setVideoConfig(projectId, { resolution: "720p" });
    results.push("✦ Video resolution set to **720p**");
  } else if (has(msg, "1080p", "full hd", "set resolution 1080", "1080")) {
    actions.setVideoConfig(projectId, { resolution: "1080p" });
    results.push("✦ Video resolution set to **1080p**");
  } else if (has(msg, "4k", "ultra hd", "uhd", "set resolution 4k")) {
    actions.setVideoConfig(projectId, { resolution: "4K" });
    results.push("✦ Video resolution set to **4K**");
  }

  // ── Video: FPS ────────────────────────────────────────────────────────────
  if (has(msg, "24fps", "fps 24", "set fps 24", "fps to 24", "24 fps")) {
    actions.setVideoConfig(projectId, { fps: 24 });
    results.push("✦ Frame rate set to **24 FPS**");
  } else if (has(msg, "30fps", "fps 30", "set fps 30", "fps to 30", "30 fps")) {
    actions.setVideoConfig(projectId, { fps: 30 });
    results.push("✦ Frame rate set to **30 FPS**");
  } else if (has(msg, "60fps", "fps 60", "set fps 60", "fps to 60", "60 fps")) {
    actions.setVideoConfig(projectId, { fps: 60 });
    results.push("✦ Frame rate set to **60 FPS**");
  }

  // ── Video: render ─────────────────────────────────────────────────────────
  if (
    has(
      msg,
      "render",
      "start render",
      "begin render",
      "export video",
      "start export",
    )
  ) {
    actions.triggerRender(projectId);
    results.push("✦ **Render started** — video is now processing!");
  }

  // ── VFX layers ────────────────────────────────────────────────────────────
  if (has(msg, "energy aura", "add aura")) {
    actions.toggleVFXLayer?.(projectId, "energy-aura");
    results.push("✦ **Energy Aura** VFX layer enabled");
  }
  if (has(msg, "speed lines", "add speed lines")) {
    actions.toggleVFXLayer?.(projectId, "speed-lines");
    results.push("✦ **Speed Lines** VFX layer enabled");
  }
  if (has(msg, "sakura", "cherry blossom", "add petals")) {
    actions.toggleVFXLayer?.(projectId, "sakura");
    results.push("✦ **Sakura Petals** VFX layer enabled");
  }
  if (has(msg, "lightning", "add lightning")) {
    actions.toggleVFXLayer?.(projectId, "lightning");
    results.push("✦ **Lightning Strike** VFX layer enabled");
  }
  if (
    has(msg, "add rain") ||
    (msg.includes("rain") && !msg.includes("background"))
  ) {
    actions.toggleVFXLayer?.(projectId, "rain");
    results.push("✦ **Rain** VFX layer enabled");
  }
  if (has(msg, "lens flare", "add lens flare")) {
    actions.toggleVFXLayer?.(projectId, "lens-flare");
    results.push("✦ **Lens Flare** VFX layer enabled");
  }

  // ── Anime style ───────────────────────────────────────────────────────────
  const animeStyleMap: Record<string, string> = {
    ghibli: "ghibli",
    "studio ghibli": "ghibli",
    shonen: "shonen",
    "battle anime": "shonen",
    "cyberpunk anime": "cyberpunk",
    shoujo: "shoujo",
    "romance anime": "shoujo",
    chibi: "chibi",
    "retro anime": "retro",
    "dark fantasy anime": "dark",
    isekai: "isekai",
    "classic anime": "retro",
  };
  for (const [keyword, styleKey] of Object.entries(animeStyleMap)) {
    if (msg.includes(keyword)) {
      actions.setAnimeConfig?.(projectId, { animeStyle: styleKey });
      results.push(
        `✦ Anime style set to **${keyword.replace(/\b\w/g, (c) => c.toUpperCase())}** — go to Anime tab to convert`,
      );
      break;
    }
  }

  // ── Wizard trigger ────────────────────────────────────────────────────────
  if (
    has(
      msg,
      "wizard",
      "auto-configure",
      "auto configure",
      "use wizard",
      "configure with wizard",
    )
  ) {
    results.push(
      "✦ **Wizard tab activated** — switch to the Wizard tab and choose your language to start guided configuration",
    );
  }

  // ── Social niche ──────────────────────────────────────────────────────────
  const nicheMap: Record<string, string> = {
    finance: "Finance Tips",
    money: "Finance Tips",
    fitness: "Fitness Motivation",
    workout: "Fitness Motivation",
    "life hacks": "Life Hacks",
    productivity: "Life Hacks",
    tech: "Tech Gadgets",
    gadget: "Tech Gadgets",
    motivation: "Motivation / Mindset",
    mindset: "Motivation / Mindset",
  };
  for (const [keyword, niche] of Object.entries(nicheMap)) {
    if (
      msg.includes(keyword) &&
      has(msg, "tiktok", "viral", "social", "youtube shorts", "reel")
    ) {
      actions.setSocialMedia?.(projectId, { niche });
      results.push(
        `✦ Social niche set to **${niche}** — go to Social tab to generate hooks and script`,
      );
      break;
    }
  }

  // ── Fallback ──────────────────────────────────────────────────────────────
  if (results.length === 0) {
    return `I couldn't find a specific command in that message. Here's what I can help with:

**Avatar** — style (cartoon/anime/realistic/3d), gender, age, outfit, skin tone
**Voice** — type, accent, tone, script text
**Background** — studio, outdoor, fantasy, futuristic, abstract
**Sounds** — add ambient/music/sfx, volume up/down, remove all
**Images** — "generate image of [description]"
**Video** — resolution (720p/1080p/4K), fps (24/30/60), render
**VFX** — add energy aura, speed lines, sakura, lightning, rain, lens flare
**Anime** — set anime style to Studio Ghibli/Shonen/Cyberpunk/Shoujo/Chibi
**Social** — "create viral TikTok about [topic]" 
**Wizard** — "use wizard to configure my video"

Try: *"Make the avatar anime style with fantasy outfit"* or *"Add energy aura and speed lines VFX"*`;
  }

  return results.join("\n");
}

// ─── Image generation helper (simulates async status updates) ─────────────────

export function simulateImageGeneration(
  projectId: string,
  promptId: string,
  setImagePromptStatus: (
    projectId: string,
    promptId: string,
    status: "idle" | "generating" | "done",
  ) => void,
): void {
  setImagePromptStatus(projectId, promptId, "generating");
  setTimeout(() => {
    setImagePromptStatus(projectId, promptId, "done");
  }, 1500);
}
