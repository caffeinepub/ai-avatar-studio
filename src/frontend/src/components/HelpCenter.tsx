import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Book,
  Brain,
  ChevronRight,
  Film,
  HelpCircle,
  Image,
  Layers,
  Lightbulb,
  Mic,
  Music,
  Play,
  Search,
  Settings2,
  Sparkles,
  TrendingUp,
  User,
  Wand2,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface HelpCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

type Section =
  | "getting-started"
  | "tab-tutorials"
  | "demo-videos"
  | "ai-assistant"
  | "quick-tips";

const NAV_ITEMS: Array<{
  id: Section;
  label: string;
  icon: React.ElementType;
}> = [
  { id: "getting-started", label: "Getting Started", icon: Book },
  { id: "tab-tutorials", label: "Tab Tutorials", icon: HelpCircle },
  { id: "demo-videos", label: "Demo Videos", icon: Play },
  { id: "ai-assistant", label: "AI Assistant Guide", icon: Sparkles },
  { id: "quick-tips", label: "Quick Tips", icon: Lightbulb },
];

// ─── Getting Started ──────────────────────────────────────────────────────────

const GETTING_STARTED_STEPS = [
  {
    num: 1,
    icon: Zap,
    title: "Create a New Project",
    desc: 'From the Dashboard, click the "New Project" button. Give your project a meaningful name — it will appear in your project list. You can rename it anytime by clicking the project title in the editor.',
    color: "oklch(0.72 0.28 330)",
  },
  {
    num: 2,
    icon: User,
    title: "Design Your Avatar",
    desc: "Open the Avatar tab and select a style (Cartoon, Realistic, Anime, or 3D). Choose gender, age range, skin tone, hair color, and outfit. Use the AI Avatar Creator tab for deeply detailed customization with face shape, eye style, and accessories.",
    color: "oklch(0.68 0.25 200)",
  },
  {
    num: 3,
    icon: Mic,
    title: "Add a Voice Script",
    desc: 'In the Voice tab, pick your voice type, accent, and tone. Write your script in the text area — this is what your avatar will say. Click "Generate Voice" to synthesize the audio and preview it with the playback controls.',
    color: "oklch(0.75 0.2 150)",
  },
  {
    num: 4,
    icon: Layers,
    title: "Set Background & Sounds",
    desc: "The Background tab lets you choose your scene environment — Studio, Outdoor, Fantasy, Futuristic, or Abstract. Then visit the Sounds tab to layer in background music, ambient atmosphere, and sound effects to give your video depth.",
    color: "oklch(0.8 0.2 60)",
  },
  {
    num: 5,
    icon: Image,
    title: "Generate Images",
    desc: "In the Images tab, describe the scene you want using the prompt input. Choose a style modifier (Photorealistic, Illustrated, Cinematic, Minimalist) and click Generate. Images appear in a grid below with unique gradient previews.",
    color: "oklch(0.72 0.28 290)",
  },
  {
    num: 6,
    icon: Film,
    title: "Render & Export",
    desc: "Go to the Video tab to configure resolution (720p/1080p/4K), frame rate (24/30/60fps), and duration. Click Render Video to start processing. Once done, use the Download button to save your video file.",
    color: "oklch(0.62 0.25 25)",
  },
];

// ─── Tab Tutorials ─────────────────────────────────────────────────────────────

const TAB_TUTORIALS = [
  {
    icon: User,
    name: "Avatar Studio",
    color: "oklch(0.72 0.28 330)",
    bullets: [
      "Choose from 4 avatar styles: Cartoon, Realistic, Anime, or 3D",
      "Set gender, age range, skin tone, and hair color",
      "Select outfit style from Casual to Fantasy or Royal",
      "Changes reflect immediately in the Video Composer",
    ],
    tip: "Anime style avatars work especially well with the Anime Converter tab for stunning transformations.",
  },
  {
    icon: Mic,
    name: "Voice Studio",
    color: "oklch(0.68 0.25 200)",
    bullets: [
      "4 voice types: Male, Female, Child, and Narrator",
      "6 accent options from American to Japanese",
      "4 tone modes: Friendly, Professional, Dramatic, Energetic",
      "Real-time waveform preview with play/stop controls",
    ],
    tip: "Use the word count duration estimate (shown next to the char count) to ensure your script fits your video duration.",
  },
  {
    icon: Layers,
    name: "Background Studio",
    color: "oklch(0.75 0.2 150)",
    bullets: [
      "5 scene types: Studio, Outdoor, Fantasy, Futuristic, Abstract",
      "Each scene has unique visual atmosphere and lighting",
      "Background applies directly to the final video render",
      "Use Custom for special productions with specific needs",
    ],
    tip: "Match background to niche — Futuristic works great for Tech Gadgets, Outdoor for Fitness content.",
  },
  {
    icon: Music,
    name: "Sound Effects",
    color: "oklch(0.8 0.2 60)",
    bullets: [
      "Add multiple audio layers: Ambient, Music, and SFX",
      "Each track has an independent volume slider (0–100%)",
      "Toggle individual tracks on/off without removing them",
      "Stack multiple effects for rich audio depth",
    ],
    tip: "Layer ambient atmosphere at 30–40% volume under music at 60–70% for a professional cinematic mix.",
  },
  {
    icon: Image,
    name: "Image Generator",
    color: "oklch(0.72 0.28 290)",
    bullets: [
      "Write detailed scene prompts to generate unique images",
      "Add negative prompts to exclude unwanted elements",
      "4 style modifiers: Photorealistic, Illustrated, Cinematic, Minimalist",
      "Generated images appear in a gallery grid with gradient previews",
    ],
    tip: "Include lighting descriptions like 'dramatic side lighting' or 'golden hour' for more cinematic results.",
  },
  {
    icon: Film,
    name: "Video Composer",
    color: "oklch(0.62 0.25 25)",
    bullets: [
      "Configure resolution (720p/1080p/4K) and frame rate (24/30/60fps)",
      "Set custom video duration from 5 to 300 seconds",
      "View composition status — which tabs are ready",
      "Download rendered video as MP4 after rendering completes",
    ],
    tip: "Render at 1080p/30fps first to check quality, then re-render at 4K/60fps for the final version.",
  },
  {
    icon: TrendingUp,
    name: "Social Media Automation",
    color: "oklch(0.78 0.22 155)",
    bullets: [
      "Choose from 4 platforms: TikTok, Instagram, YouTube Shorts, Facebook Reels",
      "Select from 5 viral niches with proven engagement data",
      "AI generates multiple hook variants — pick the most compelling",
      "Auto-fills Voice, Background, Music, and Video tabs in one click",
    ],
    tip: "Select a hook first, then generate the script — hooks that match your niche's emotional trigger convert best.",
  },
  {
    icon: Wand2,
    name: "Anime Converter",
    color: "oklch(0.72 0.25 25)",
    bullets: [
      "Convert any video concept to Japanese anime style",
      "10 anime styles: Ghibli, Shonen, Cyberpunk, Shoujo, Chibi, and more",
      "Toggle VFX layers: Speed Lines, Energy Aura, Sakura, Lightning, Rain, Lens Flare",
      "Color grading controls for hue, saturation, contrast, and bloom",
    ],
    tip: "Studio Ghibli style is the most versatile — works beautifully with nature backgrounds and emotional scripts.",
  },
  {
    icon: Brain,
    name: "AI Story Wizard",
    color: "oklch(0.78 0.28 280)",
    bullets: [
      "Supports English and Hindi — choose at the start",
      "8 guided questions: goal, audience, mood, setting, character, style, duration, platform",
      "Aspect ratio options: 9:16, 16:9, 1:1, 21:9",
      "Final summary auto-configures ALL tabs in one action",
    ],
    tip: "The Wizard is the fastest way to go from idea to fully configured project — ideal for first-time users.",
  },
  {
    icon: Settings2,
    name: "AI Avatar Creator",
    color: "oklch(0.72 0.28 330)",
    bullets: [
      "Describe any avatar in plain text and AI auto-fills all fields",
      "6 one-click presets: Hero Warrior, Cute Chibi, Business Man, and more",
      "Detailed controls: face shape, eye style/color, eyebrows, body type",
      "Accessories: glasses, crown, scars, glowing eyes, colored aura",
    ],
    tip: "Use the AI description field to start with a concept, then fine-tune individual sliders for perfect results.",
  },
];

// ─── Demo Video Animations ────────────────────────────────────────────────────

function AvatarDemoAnimation() {
  return (
    <div className="w-full h-full flex items-center justify-center overflow-hidden">
      <style>{`
        @keyframes avatarColor { 0%,100%{background:#e879f9} 20%{background:#60a5fa} 40%{background:#34d399} 60%{background:#fbbf24} 80%{background:#f87171} }
        @keyframes bodyColor { 0%,100%{background:#9333ea} 20%{background:#2563eb} 40%{background:#059669} 60%{background:#d97706} 80%{background:#dc2626} }
        .av-head { animation: avatarColor 3s ease-in-out infinite; }
        .av-body { animation: bodyColor 3s ease-in-out infinite; }
      `}</style>
      <svg
        viewBox="0 0 80 100"
        className="w-20 h-24"
        aria-label="Avatar animation preview"
        role="img"
      >
        <circle cx="40" cy="28" r="18" className="av-head" />
        <ellipse cx="40" cy="70" rx="22" ry="28" className="av-body" />
        <circle cx="34" cy="25" r="3" fill="white" opacity="0.9" />
        <circle cx="46" cy="25" r="3" fill="white" opacity="0.9" />
        <path
          d="M34 33 Q40 38 46 33"
          stroke="white"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </div>
  );
}

function VoiceDemoAnimation() {
  const bars = Array.from({ length: 16 }, (_, i) => i);
  return (
    <div className="w-full h-full flex items-end justify-center gap-0.5 pb-3 overflow-hidden">
      <style>{`
        @keyframes wavebar1 { 0%,100%{height:8px} 50%{height:36px} }
        @keyframes wavebar2 { 0%,100%{height:20px} 50%{height:10px} }
        @keyframes wavebar3 { 0%,100%{height:14px} 50%{height:30px} }
        @keyframes wavebar4 { 0%,100%{height:24px} 50%{height:8px} }
      `}</style>
      {bars.map((b) => (
        <div
          key={b}
          style={{
            width: "5px",
            height: `${8 + Math.sin(b * 0.8) * 18 + 10}px`,
            background: "oklch(0.68 0.25 200)",
            borderRadius: "3px",
            animation: `wavebar${(b % 4) + 1} ${0.6 + (b % 5) * 0.12}s ease-in-out infinite`,
            animationDelay: `${(b * 0.06) % 0.4}s`,
          }}
        />
      ))}
    </div>
  );
}

function BackgroundDemoAnimation() {
  return (
    <div className="w-full h-full overflow-hidden rounded-lg relative">
      <style>{`
        @keyframes bgCycle {
          0%,100% { background: linear-gradient(135deg,#1a0a3a,#0d1b4f); }
          25% { background: linear-gradient(135deg,#0a1f0a,#1a3a10); }
          50% { background: linear-gradient(135deg,#3a0a0a,#200a2a); }
          75% { background: linear-gradient(135deg,#0a1a3a,#151520); }
        }
        .bg-cycle { animation: bgCycle 4s ease-in-out infinite; width:100%; height:100%; }
        @keyframes starFloat { 0%{transform:translateY(0)} 100%{transform:translateY(-60px); opacity:0} }
      `}</style>
      <div className="bg-cycle absolute inset-0" />
      <div
        style={{
          position: "absolute",
          width: "3px",
          height: "3px",
          borderRadius: "50%",
          background: "white",
          left: "15%",
          top: "20%",
          animation: "starFloat 2s linear infinite",
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "3px",
          height: "3px",
          borderRadius: "50%",
          background: "white",
          left: "29%",
          top: "45%",
          animation: "starFloat 2.4s linear infinite",
          animationDelay: "0.3s",
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "3px",
          height: "3px",
          borderRadius: "50%",
          background: "white",
          left: "43%",
          top: "70%",
          animation: "starFloat 2.8s linear infinite",
          animationDelay: "0.6s",
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "3px",
          height: "3px",
          borderRadius: "50%",
          background: "white",
          left: "57%",
          top: "20%",
          animation: "starFloat 3.2s linear infinite",
          animationDelay: "0.9s",
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "3px",
          height: "3px",
          borderRadius: "50%",
          background: "white",
          left: "71%",
          top: "45%",
          animation: "starFloat 3.6s linear infinite",
          animationDelay: "1.2s",
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "3px",
          height: "3px",
          borderRadius: "50%",
          background: "white",
          left: "85%",
          top: "70%",
          animation: "starFloat 4s linear infinite",
          animationDelay: "1.5s",
          opacity: 0.7,
        }}
      />
    </div>
  );
}

function SoundsDemoAnimation() {
  const bars = Array.from({ length: 12 }, (_, i) => i);
  return (
    <div className="w-full h-full flex items-end justify-center gap-1 pb-2 overflow-hidden">
      <style>{`
        @keyframes eq1 { 0%,100%{height:12px} 50%{height:40px} }
        @keyframes eq2 { 0%,100%{height:30px} 50%{height:14px} }
        @keyframes eq3 { 0%,100%{height:20px} 50%{height:38px} }
      `}</style>
      {bars.map((b) => (
        <div
          key={b}
          style={{
            width: "8px",
            height: `${12 + (b % 4) * 8}px`,
            background: `oklch(0.8 0.2 ${60 + b * 10})`,
            borderRadius: "3px 3px 0 0",
            animation: `eq${(b % 3) + 1} ${0.5 + (b % 4) * 0.1}s ease-in-out infinite`,
            animationDelay: `${b * 0.07}s`,
          }}
        />
      ))}
    </div>
  );
}

function ImagesDemoAnimation() {
  return (
    <div className="w-full h-full flex flex-wrap gap-1.5 p-3 items-start overflow-hidden">
      <style>{`
        @keyframes imgAppear { 0%{opacity:0;transform:scale(0.8)} 100%{opacity:1;transform:scale(1)} }
        @keyframes shimmerImg { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
      `}</style>
      <div
        style={{
          width: "calc(33% - 4px)",
          height: "42px",
          borderRadius: "6px",
          background: "hsl(200, 50%, 25%)",
          animation: "imgAppear 0.4s ease-out both",
        }}
      />
      <div
        style={{
          width: "calc(33% - 4px)",
          height: "42px",
          borderRadius: "6px",
          background: "hsl(235, 50%, 25%)",
          animation: "imgAppear 0.4s ease-out both",
          animationDelay: "0.3s",
        }}
      />
      <div
        style={{
          width: "calc(33% - 4px)",
          height: "42px",
          borderRadius: "6px",
          background: "hsl(270, 50%, 25%)",
          animation: "imgAppear 0.4s ease-out both",
          animationDelay: "0.6s",
        }}
      />
      <div
        style={{
          width: "calc(33% - 4px)",
          height: "42px",
          borderRadius: "6px",
          background: "hsl(305, 50%, 25%)",
          animation: "imgAppear 0.4s ease-out both",
          animationDelay: "0.9s",
        }}
      />
      <div
        style={{
          width: "calc(33% - 4px)",
          height: "42px",
          borderRadius: "6px",
          background: "hsl(340, 50%, 25%)",
          animation: "imgAppear 0.4s ease-out both",
          animationDelay: "1.2s",
        }}
      />
      <div
        style={{
          width: "calc(33% - 4px)",
          height: "42px",
          borderRadius: "6px",
          background: "hsl(375, 50%, 25%)",
          animation: "imgAppear 0.4s ease-out both",
          animationDelay: "1.5s",
        }}
      />
    </div>
  );
}

function VideoDemoAnimation() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 px-4 overflow-hidden">
      <style>{`
        @keyframes progressFill { 0%{width:0%} 85%{width:100%} 100%{width:0%} }
      `}</style>
      <div
        className="flex items-center gap-2 text-xs"
        style={{ color: "oklch(0.72 0.28 330)" }}
      >
        <div
          className="w-2 h-2 rounded-full"
          style={{
            background: "oklch(0.72 0.28 330)",
            boxShadow: "0 0 6px oklch(0.72 0.28 330)",
          }}
        />
        <span className="font-mono text-[10px]">RENDERING...</span>
      </div>
      <div
        className="w-full h-2.5 rounded-full overflow-hidden"
        style={{ background: "oklch(0.18 0.02 265)" }}
      >
        <div
          style={{
            height: "100%",
            background:
              "linear-gradient(90deg, oklch(0.72 0.28 330), oklch(0.68 0.25 200))",
            borderRadius: "9999px",
            animation: "progressFill 3s ease-in-out infinite",
          }}
        />
      </div>
      <div
        className="text-[10px] font-mono"
        style={{ color: "oklch(0.55 0.03 260)" }}
      >
        1080p · 30fps · 60s
      </div>
    </div>
  );
}

function SocialDemoAnimation() {
  const lines = [
    "Stop wasting money...",
    "Here's the #1 trick",
    "Millionaires use daily",
    "👇 Follow for more!",
  ];
  return (
    <div className="w-full h-full flex flex-col justify-center px-3 gap-1.5 overflow-hidden">
      <style>{`
        @keyframes typeIn { 0%{opacity:0;max-width:0} 100%{opacity:1;max-width:100%} }
      `}</style>
      {lines.map((line, i) => (
        <div
          key={line}
          style={{
            fontSize: "10px",
            color: i === 0 ? "oklch(0.78 0.22 155)" : "oklch(0.75 0.03 260)",
            fontWeight: i === 0 ? 700 : 400,
            overflow: "hidden",
            whiteSpace: "nowrap",
            animation: "typeIn 0.5s ease-out both",
            animationDelay: `${i * 0.6}s`,
          }}
        >
          {line}
        </div>
      ))}
    </div>
  );
}

function AnimeDemoAnimation() {
  return (
    <div className="w-full h-full flex overflow-hidden rounded-lg">
      <style>{`
        @keyframes hueShift { 0%,100%{filter:hue-rotate(0deg) saturate(1)} 50%{filter:hue-rotate(120deg) saturate(3)} }
      `}</style>
      <div
        className="flex-1 relative"
        style={{ background: "linear-gradient(135deg,#2a1a3a,#1a0a2a)" }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center text-[9px] font-bold"
          style={{ color: "oklch(0.5 0.03 260)" }}
        >
          ORIGINAL
        </div>
        <svg
          viewBox="0 0 40 50"
          className="absolute inset-0 m-auto w-10 h-12 opacity-70"
          aria-label="Original video preview"
          role="img"
        >
          <title>Original video preview</title>
          <circle cx="20" cy="16" r="10" fill="#8B5CF6" />
          <ellipse cx="20" cy="38" rx="12" ry="14" fill="#6D28D9" />
        </svg>
      </div>
      <div className="w-px" style={{ background: "oklch(0.72 0.28 330)" }} />
      <div
        className="flex-1 relative"
        style={{
          background: "linear-gradient(135deg,#1a0a3a,#0d1830)",
          animation: "hueShift 3s ease-in-out infinite",
        }}
      >
        <div
          className="absolute inset-0 flex items-end justify-center pb-1 text-[9px] font-bold"
          style={{ color: "oklch(0.72 0.25 25)" }}
        >
          ANIME
        </div>
        <svg
          viewBox="0 0 40 50"
          className="absolute inset-0 m-auto w-10 h-12"
          aria-label="Anime style preview"
          role="img"
        >
          <title>Anime style preview</title>
          <circle cx="20" cy="16" r="10" fill="#F472B6" />
          <ellipse cx="20" cy="38" rx="12" ry="14" fill="#EC4899" />
          <circle cx="15" cy="14" r="3" fill="white" />
          <circle cx="25" cy="14" r="3" fill="white" />
          <path
            d="M14 20 Q20 24 26 20"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}

function WizardDemoAnimation() {
  const steps = [
    "💪 Motivational",
    "📱 TikTok",
    "⚡ Energetic",
    "🏙️ Futuristic",
  ];
  return (
    <div className="w-full h-full flex flex-col justify-center gap-1.5 px-3 overflow-hidden">
      <style>{`
        @keyframes btnLight { 0%,100%{background:oklch(0.16 0.02 260);border-color:oklch(0.26 0.04 265)} 50%{background:oklch(0.78 0.28 280 / 0.2);border-color:oklch(0.78 0.28 280 / 0.6)} }
      `}</style>
      {steps.map((s, i) => (
        <div
          key={s}
          style={{
            fontSize: "10px",
            padding: "4px 8px",
            borderRadius: "8px",
            border: "1px solid",
            animation: "btnLight 1.5s ease-in-out infinite",
            animationDelay: `${i * 0.4}s`,
            color: "oklch(0.82 0.03 260)",
          }}
        >
          {s}
        </div>
      ))}
    </div>
  );
}

function CreatorDemoAnimation() {
  return (
    <div className="w-full h-full flex items-center justify-center overflow-hidden">
      <style>{`
        @keyframes featureToggle { 0%,100%{opacity:0.2} 50%{opacity:1} }
        @keyframes eyeGlow { 0%,100%{filter:drop-shadow(0 0 2px #e879f9)} 50%{filter:drop-shadow(0 0 8px #e879f9)} }
      `}</style>
      <svg
        viewBox="0 0 80 100"
        className="w-20 h-24"
        aria-label="Creator avatar animation"
        role="img"
      >
        <title>Creator avatar animation</title>
        <circle cx="40" cy="28" r="18" fill="#6D28D9" />
        <ellipse cx="40" cy="70" rx="22" ry="28" fill="#5B21B6" />
        {/* Eyes */}
        <circle cx="33" cy="24" r="5" fill="white" />
        <circle cx="47" cy="24" r="5" fill="white" />
        <circle
          cx="33"
          cy="24"
          r="3"
          fill="#e879f9"
          style={{ animation: "eyeGlow 1.5s ease-in-out infinite" }}
        />
        <circle
          cx="47"
          cy="24"
          r="3"
          fill="#e879f9"
          style={{
            animation: "eyeGlow 1.5s ease-in-out infinite",
            animationDelay: "0.3s",
          }}
        />
        {/* Accessories toggling */}
        <circle
          cx="40"
          cy="8"
          r="5"
          fill="#FFD700"
          style={{ animation: "featureToggle 2s ease-in-out infinite" }}
        />
        <circle
          cx="25"
          cy="32"
          r="3"
          fill="#F9A825"
          style={{
            animation: "featureToggle 2s ease-in-out infinite",
            animationDelay: "0.7s",
          }}
        />
        <circle
          cx="55"
          cy="32"
          r="3"
          fill="#F9A825"
          style={{
            animation: "featureToggle 2s ease-in-out infinite",
            animationDelay: "1.4s",
          }}
        />
      </svg>
    </div>
  );
}

const DEMO_VIDEOS = [
  {
    title: "Avatar Styling",
    duration: "2 min",
    difficulty: "Beginner",
    desc: "Learn to design your AI avatar with custom styles, gender, and outfits.",
    Animation: AvatarDemoAnimation,
  },
  {
    title: "Voice Configuration",
    duration: "3 min",
    difficulty: "Beginner",
    desc: "Set up voice type, accent, tone, and write your first script.",
    Animation: VoiceDemoAnimation,
  },
  {
    title: "Background Scenes",
    duration: "2 min",
    difficulty: "Beginner",
    desc: "Choose from 5 scene environments to set the perfect mood.",
    Animation: BackgroundDemoAnimation,
  },
  {
    title: "Sound Layering",
    duration: "3 min",
    difficulty: "Intermediate",
    desc: "Stack ambient, music, and SFX tracks for a cinematic audio mix.",
    Animation: SoundsDemoAnimation,
  },
  {
    title: "Image Generation",
    duration: "4 min",
    difficulty: "Intermediate",
    desc: "Write prompts to generate unique scenes and backgrounds.",
    Animation: ImagesDemoAnimation,
  },
  {
    title: "Video Rendering",
    duration: "2 min",
    difficulty: "Beginner",
    desc: "Configure export settings and render your final video.",
    Animation: VideoDemoAnimation,
  },
  {
    title: "Viral Social Content",
    duration: "5 min",
    difficulty: "Intermediate",
    desc: "Use the Social tab to create and auto-configure 1-minute viral videos.",
    Animation: SocialDemoAnimation,
  },
  {
    title: "Anime Conversion",
    duration: "4 min",
    difficulty: "Advanced",
    desc: "Transform any video concept to Japanese animation with VFX layers.",
    Animation: AnimeDemoAnimation,
  },
  {
    title: "Story Wizard",
    duration: "3 min",
    difficulty: "Beginner",
    desc: "Answer 8 questions in Hindi or English to auto-configure everything.",
    Animation: WizardDemoAnimation,
  },
  {
    title: "Avatar Creator",
    duration: "5 min",
    difficulty: "Advanced",
    desc: "Build a detailed custom avatar with face shape, accessories, and aura.",
    Animation: CreatorDemoAnimation,
  },
];

// ─── AI Assistant Guide ────────────────────────────────────────────────────────

const AI_COMMANDS = [
  {
    cat: "Avatar",
    color: "oklch(0.72 0.28 330)",
    commands: [
      "Make the avatar anime style with fantasy outfit",
      "Set avatar to female, young adult, tan skin",
      "Change outfit to royal with glowing eyes",
      "Make it 3D with a casual outfit",
      "Set avatar to male with dark skin and military outfit",
    ],
  },
  {
    cat: "Voice",
    color: "oklch(0.68 0.25 200)",
    commands: [
      "Set voice to female with British accent",
      "Change tone to dramatic",
      "Use narrator voice with professional tone",
      "Set script to: Welcome to the future of AI",
      "Apply energetic tone with Indian accent",
    ],
  },
  {
    cat: "Background",
    color: "oklch(0.75 0.2 150)",
    commands: [
      "Set background to fantasy",
      "Change to futuristic background",
      "Set outdoor background",
      "Apply abstract background for minimal look",
    ],
  },
  {
    cat: "Sounds",
    color: "oklch(0.8 0.2 60)",
    commands: [
      "Add ambient music",
      "Add cinematic score and ambient atmosphere",
      "Remove all sounds",
      "Volume up for ambient",
    ],
  },
  {
    cat: "Images",
    color: "oklch(0.72 0.28 290)",
    commands: [
      "Generate image of neon cityscape at night",
      "Create image of fantasy forest with glowing trees",
      "Add image of futuristic spaceship interior",
    ],
  },
  {
    cat: "Video & VFX",
    color: "oklch(0.62 0.25 25)",
    commands: [
      "Set resolution to 4K and render",
      "Change fps to 60",
      "Add energy aura VFX",
      "Enable sakura petal effect",
      "Set anime style to Studio Ghibli",
      "Create viral TikTok about fitness motivation",
    ],
  },
];

// ─── Quick Tips ────────────────────────────────────────────────────────────────

const QUICK_TIPS = [
  {
    icon: Brain,
    title: "Use the AI Wizard First",
    desc: "The Wizard tab is the fastest way to go from idea to a fully configured project. Select your language, answer 8 questions, and watch all tabs auto-fill.",
    color: "oklch(0.78 0.28 280)",
  },
  {
    icon: HelpCircle,
    title: "Press ? to Open Help",
    desc: "Press the ? key anywhere in the editor (when not typing) to instantly open this Help Center. Click the Help button in the top bar for the same effect.",
    color: "oklch(0.72 0.28 330)",
  },
  {
    icon: TrendingUp,
    title: "Chain Social + Video for Viral Content",
    desc: "Use the Social tab to generate a hook and script, apply it to your project, then go to Video to render a polished 1-minute short-form video.",
    color: "oklch(0.78 0.22 155)",
  },
  {
    icon: Wand2,
    title: "Anime Converter: Start with Ghibli",
    desc: "Studio Ghibli style is the most versatile anime style in the converter. Enable Sakura Petals VFX at 40% intensity for instant magic.",
    color: "oklch(0.72 0.25 25)",
  },
  {
    icon: Sparkles,
    title: "AI Assistant Understands Natural Language",
    desc: "The floating AI button (bottom-right) understands conversational commands. Say 'set up a professional video with fantasy background' and watch it configure multiple tabs at once.",
    color: "oklch(0.72 0.28 330)",
  },
  {
    icon: Image,
    title: "Prompts with Lighting Details = Better Images",
    desc: "Add lighting descriptors to image prompts: 'dramatic backlighting', 'golden hour glow', or 'neon-lit rain' to dramatically improve generated image quality.",
    color: "oklch(0.72 0.28 290)",
  },
  {
    icon: Music,
    title: "Layer Sounds for Depth",
    desc: "Add 2–3 sound layers: ambient at 35%, music at 65%, SFX at 50%. This mirrors professional video production mixing ratios for cinematic results.",
    color: "oklch(0.8 0.2 60)",
  },
  {
    icon: Film,
    title: "Re-render Doesn't Lose Settings",
    desc: "Click 'Re-render with new settings' in the Video tab to reset just the render status. All your configurations (avatar, voice, background) remain intact.",
    color: "oklch(0.62 0.25 25)",
  },
];

// ─── Section Content ──────────────────────────────────────────────────────────

function GettingStartedSection() {
  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h3 className="font-display font-bold text-xl text-foreground mb-2">
          Getting Started
        </h3>
        <p className="text-sm text-muted-foreground">
          Follow these 6 steps to create your first AI avatar video from
          scratch.
        </p>
      </div>
      {GETTING_STARTED_STEPS.map((step, i) => {
        const Icon = step.icon;
        return (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06, duration: 0.3 }}
            className="flex gap-4 p-4 rounded-xl border"
            style={{
              background: "oklch(0.13 0.015 258)",
              borderColor: "oklch(0.22 0.03 265)",
            }}
          >
            <div className="flex flex-col items-center gap-2">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-sm flex-shrink-0"
                style={{ background: step.color, color: "oklch(0.08 0 0)" }}
              >
                {step.num}
              </div>
              {i < GETTING_STARTED_STEPS.length - 1 && (
                <div
                  className="w-px flex-1 min-h-[20px]"
                  style={{ background: "oklch(0.22 0.03 265)" }}
                />
              )}
            </div>
            <div className="flex-1 pb-1">
              <div className="flex items-center gap-2 mb-1.5">
                <Icon size={15} style={{ color: step.color }} />
                <h4 className="font-display font-bold text-sm text-foreground">
                  {step.title}
                </h4>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {step.desc}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function TabTutorialsSection() {
  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h3 className="font-display font-bold text-xl text-foreground mb-2">
          Tab Tutorials
        </h3>
        <p className="text-sm text-muted-foreground">
          Deep-dive guides for every tab in the editor.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TAB_TUTORIALS.map((tab, i) => {
          const Icon = tab.icon;
          return (
            <motion.div
              key={tab.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
              className="p-4 rounded-xl border"
              style={{
                background: "oklch(0.13 0.015 258)",
                borderColor: `${tab.color.replace(")", " / 0.3)")}`,
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: `${tab.color.replace(")", " / 0.15)")}`,
                  }}
                >
                  <Icon size={15} style={{ color: tab.color }} />
                </div>
                <h4
                  className="font-display font-bold text-sm"
                  style={{ color: tab.color }}
                >
                  {tab.name}
                </h4>
              </div>
              <ul className="space-y-1.5 mb-3">
                {tab.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-1.5 text-xs text-muted-foreground"
                  >
                    <ChevronRight
                      size={11}
                      className="mt-0.5 flex-shrink-0"
                      style={{ color: tab.color }}
                    />
                    {b}
                  </li>
                ))}
              </ul>
              <div
                className="px-3 py-2 rounded-lg text-xs"
                style={{
                  background: `${tab.color.replace(")", " / 0.08)")}`,
                  border: `1px solid ${tab.color.replace(")", " / 0.2)")}`,
                }}
              >
                <span className="font-bold" style={{ color: tab.color }}>
                  Pro tip:{" "}
                </span>
                <span className="text-muted-foreground">{tab.tip}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function DemoVideosSection() {
  const difficultyColor = (d: string) =>
    d === "Beginner"
      ? "oklch(0.75 0.2 150)"
      : d === "Intermediate"
        ? "oklch(0.8 0.2 60)"
        : "oklch(0.72 0.28 330)";
  const difficultyBg = (d: string) =>
    d === "Beginner"
      ? "oklch(0.75 0.2 150 / 0.12)"
      : d === "Intermediate"
        ? "oklch(0.8 0.2 60 / 0.12)"
        : "oklch(0.72 0.28 330 / 0.12)";

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h3 className="font-display font-bold text-xl text-foreground mb-2">
          Demo Videos
        </h3>
        <p className="text-sm text-muted-foreground">
          Animated previews showing each feature in action.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {DEMO_VIDEOS.map((demo, i) => {
          const { Animation } = demo;
          return (
            <motion.div
              key={demo.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
              className="rounded-xl border overflow-hidden"
              style={{
                background: "oklch(0.13 0.015 258)",
                borderColor: "oklch(0.22 0.03 265)",
              }}
            >
              <div
                className="h-28 overflow-hidden"
                style={{ background: "oklch(0.1 0.012 258)" }}
              >
                <Animation />
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between mb-1.5">
                  <h4 className="font-display font-bold text-sm text-foreground">
                    {demo.title}
                  </h4>
                  <div className="flex items-center gap-1.5">
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded-full font-mono"
                      style={{
                        background: "oklch(0.18 0.02 265)",
                        color: "oklch(0.55 0.03 260)",
                      }}
                    >
                      {demo.duration}
                    </span>
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded-full font-bold"
                      style={{
                        background: difficultyBg(demo.difficulty),
                        color: difficultyColor(demo.difficulty),
                      }}
                    >
                      {demo.difficulty}
                    </span>
                  </div>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  {demo.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function AIAssistantGuideSection() {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  function handleCopy(cmd: string) {
    navigator.clipboard.writeText(cmd).catch(() => {});
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 1500);
  }

  return (
    <div className="space-y-6">
      <div className="mb-2">
        <h3 className="font-display font-bold text-xl text-foreground mb-2">
          AI Assistant Guide
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          The AI Assistant (floating button bottom-right) understands natural
          language. Just describe what you want and it will update your project
          settings instantly. Click any command below to copy it.
        </p>
      </div>
      {AI_COMMANDS.map((section, si) => (
        <motion.div
          key={section.cat}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: si * 0.06, duration: 0.25 }}
          className="rounded-xl border p-4"
          style={{
            background: "oklch(0.13 0.015 258)",
            borderColor: `${section.color.replace(")", " / 0.25)")}`,
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-5 h-5 rounded-md flex items-center justify-center text-[9px] font-bold"
              style={{
                background: `${section.color.replace(")", " / 0.2)")}`,
                color: section.color,
              }}
            >
              {section.cat[0]}
            </div>
            <h4
              className="font-display font-bold text-sm"
              style={{ color: section.color }}
            >
              {section.cat} Commands
            </h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {section.commands.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => handleCopy(cmd)}
                title="Click to copy"
                className="relative px-2.5 py-1.5 rounded-lg text-[11px] font-mono transition-all duration-150 text-left"
                style={{
                  background:
                    copiedCmd === cmd
                      ? `${section.color.replace(")", " / 0.15)")}`
                      : "oklch(0.17 0.02 265)",
                  border: `1px solid ${copiedCmd === cmd ? section.color.replace(")", " / 0.5)") : "oklch(0.28 0.04 265)"}`,
                  color:
                    copiedCmd === cmd ? section.color : "oklch(0.65 0.04 260)",
                }}
              >
                {copiedCmd === cmd ? "✓ Copied!" : `"${cmd}"`}
              </button>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function QuickTipsSection() {
  return (
    <div className="space-y-4">
      <div className="mb-2">
        <h3 className="font-display font-bold text-xl text-foreground mb-2">
          Quick Tips
        </h3>
        <p className="text-sm text-muted-foreground">
          Power-user tips to get the most out of AI Avatar Studio.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {QUICK_TIPS.map((tip, i) => {
          const Icon = tip.icon;
          return (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.25 }}
              className="flex gap-3 p-4 rounded-xl border"
              style={{
                background: "oklch(0.13 0.015 258)",
                borderColor: `${tip.color.replace(")", " / 0.25)")}`,
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${tip.color.replace(")", " / 0.12)")}` }}
              >
                <Icon size={16} style={{ color: tip.color }} />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-foreground mb-1">
                  {tip.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {tip.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function HelpCenter({ isOpen, onClose }: HelpCenterProps) {
  const [activeSection, setActiveSection] =
    useState<Section>("getting-started");
  const [searchQuery, setSearchQuery] = useState("");

  function renderSection() {
    switch (activeSection) {
      case "getting-started":
        return <GettingStartedSection />;
      case "tab-tutorials":
        return <TabTutorialsSection />;
      case "demo-videos":
        return <DemoVideosSection />;
      case "ai-assistant":
        return <AIAssistantGuideSection />;
      case "quick-tips":
        return <QuickTipsSection />;
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          style={{ background: "oklch(0 0 0 / 0.75)" }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col rounded-2xl border overflow-hidden w-full max-w-5xl"
            style={{
              height: "min(90vh, 780px)",
              background: "oklch(0.11 0.015 260)",
              borderColor: "oklch(0.28 0.04 265)",
              boxShadow:
                "0 24px 80px oklch(0 0 0 / 0.7), 0 0 0 1px oklch(0.72 0.28 330 / 0.1)",
            }}
          >
            {/* Top accent line */}
            <div
              className="h-[2px] w-full flex-shrink-0"
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.72 0.28 330), oklch(0.68 0.25 200), oklch(0.75 0.2 150), oklch(0.72 0.28 290))",
              }}
            />

            {/* Header */}
            <div
              className="flex-shrink-0 flex items-center gap-4 px-6 py-4 border-b"
              style={{
                borderColor: "oklch(0.22 0.03 265)",
                background: "oklch(0.12 0.015 260)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.72 0.28 330 / 0.2), oklch(0.6 0.28 290 / 0.15))",
                    border: "1px solid oklch(0.72 0.28 330 / 0.4)",
                  }}
                >
                  <HelpCircle
                    size={16}
                    style={{ color: "oklch(0.82 0.22 330)" }}
                  />
                </div>
                <h2 className="font-display font-bold text-lg text-foreground">
                  Help & Tutorials
                </h2>
              </div>

              <div className="flex-1 max-w-xs">
                <div className="relative">
                  <Search
                    size={13}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search tutorials..."
                    className="pl-8 h-8 text-xs"
                    style={{
                      background: "oklch(0.17 0.02 265)",
                      borderColor: "oklch(0.28 0.04 265)",
                    }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="ml-auto w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
                aria-label="Close help center"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="flex flex-1 overflow-hidden">
              {/* Sidebar */}
              <div
                className="w-52 flex-shrink-0 py-3 border-r overflow-y-auto"
                style={{
                  borderColor: "oklch(0.2 0.03 265)",
                  background: "oklch(0.105 0.012 258)",
                }}
              >
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSection(item.id)}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium transition-all duration-150 relative"
                      style={{
                        background: isActive
                          ? "oklch(0.72 0.28 330 / 0.1)"
                          : "transparent",
                        color: isActive
                          ? "oklch(0.88 0.18 330)"
                          : "oklch(0.55 0.03 260)",
                        borderRight: isActive
                          ? "2px solid oklch(0.72 0.28 330)"
                          : "2px solid transparent",
                      }}
                    >
                      <Icon size={14} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Content */}
              <ScrollArea className="flex-1">
                <div className="p-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSection}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                    >
                      {renderSection()}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </ScrollArea>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
