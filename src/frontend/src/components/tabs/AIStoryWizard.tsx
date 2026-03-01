import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { useStudio } from "@/context/StudioContext";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

interface AIStoryWizardProps {
  projectId: string;
}

const WIZARD_STEPS = [
  {
    id: "goal",
    question_en: "What is your video about?",
    question_hi: "आपका वीडियो किस बारे में है?",
    options: [
      {
        value: "motivational",
        label_en: "Motivational Story",
        label_hi: "प्रेरणादायक कहानी",
        emoji: "💪",
      },
      {
        value: "product",
        label_en: "Product Promo",
        label_hi: "प्रोडक्ट प्रचार",
        emoji: "🛍️",
      },
      {
        value: "educational",
        label_en: "Educational Explainer",
        label_hi: "शैक्षिक व्याख्या",
        emoji: "📚",
      },
      {
        value: "entertainment",
        label_en: "Entertainment",
        label_hi: "मनोरंजन",
        emoji: "🎭",
      },
      {
        value: "business",
        label_en: "Business Pitch",
        label_hi: "बिज़नेस पिच",
        emoji: "💼",
      },
      {
        value: "love",
        label_en: "Love Story",
        label_hi: "प्रेम कहानी",
        emoji: "❤️",
      },
      {
        value: "action",
        label_en: "Action / Adventure",
        label_hi: "एक्शन / एडवेंचर",
        emoji: "⚔️",
      },
      {
        value: "comedy",
        label_en: "Comedy Skit",
        label_hi: "कॉमेडी स्किट",
        emoji: "😂",
      },
    ],
  },
  {
    id: "audience",
    question_en: "Who is your target audience?",
    question_hi: "आपके दर्शक कौन हैं?",
    options: [
      {
        value: "kids",
        label_en: "Kids (6–12)",
        label_hi: "बच्चे (6–12)",
        emoji: "🧒",
      },
      {
        value: "teens",
        label_en: "Teens (13–19)",
        label_hi: "किशोर (13–19)",
        emoji: "🧑",
      },
      {
        value: "youngadult",
        label_en: "Young Adults (20–35)",
        label_hi: "युवा (20–35)",
        emoji: "👨",
      },
      {
        value: "adults",
        label_en: "Adults (35–55)",
        label_hi: "वयस्क (35–55)",
        emoji: "🧔",
      },
      {
        value: "all",
        label_en: "All Ages",
        label_hi: "सभी आयु",
        emoji: "👨‍👩‍👧‍👦",
      },
    ],
  },
  {
    id: "mood",
    question_en: "What mood or tone should your video have?",
    question_hi: "आपके वीडियो का मूड क्या हो?",
    options: [
      {
        value: "energetic",
        label_en: "Energetic & Exciting",
        label_hi: "ऊर्जावान और रोमांचक",
        emoji: "⚡",
      },
      {
        value: "calm",
        label_en: "Calm & Peaceful",
        label_hi: "शांत और सुखद",
        emoji: "🌿",
      },
      {
        value: "dramatic",
        label_en: "Dramatic & Intense",
        label_hi: "नाटकीय और तीव्र",
        emoji: "🎬",
      },
      {
        value: "funny",
        label_en: "Funny & Playful",
        label_hi: "मज़ेदार और चुलबुला",
        emoji: "😄",
      },
      {
        value: "romantic",
        label_en: "Romantic & Emotional",
        label_hi: "रोमांटिक और भावनात्मक",
        emoji: "💕",
      },
      {
        value: "professional",
        label_en: "Professional & Formal",
        label_hi: "पेशेवर और औपचारिक",
        emoji: "👔",
      },
    ],
  },
  {
    id: "setting",
    question_en: "Where does your story take place?",
    question_hi: "आपकी कहानी कहाँ होती है?",
    options: [
      {
        value: "futuristic",
        label_en: "Future World",
        label_hi: "भविष्य की दुनिया",
        emoji: "🚀",
      },
      {
        value: "outdoor",
        label_en: "Nature & Outdoors",
        label_hi: "प्रकृति और बाहर",
        emoji: "🌳",
      },
      {
        value: "fantasy",
        label_en: "Fantasy Kingdom",
        label_hi: "काल्पनिक राज्य",
        emoji: "🏰",
      },
      {
        value: "studio",
        label_en: "City Studio",
        label_hi: "सिटी स्टूडियो",
        emoji: "🏙️",
      },
      {
        value: "abstract",
        label_en: "Space & Galaxy",
        label_hi: "अंतरिक्ष और आकाशगंगा",
        emoji: "🌌",
      },
      {
        value: "custom",
        label_en: "Ancient India",
        label_hi: "प्राचीन भारत",
        emoji: "🕌",
      },
    ],
  },
  {
    id: "character",
    question_en: "What type of character leads your video?",
    question_hi: "आपके वीडियो का मुख्य पात्र कैसा है?",
    options: [
      {
        value: "hero",
        label_en: "Hero (Powerful, Confident)",
        label_hi: "नायक (शक्तिशाली)",
        emoji: "🦸",
      },
      {
        value: "friend",
        label_en: "Friend (Warm, Approachable)",
        label_hi: "दोस्त (गर्मजोशी)",
        emoji: "🤝",
      },
      {
        value: "teacher",
        label_en: "Teacher / Guide (Wise)",
        label_hi: "शिक्षक / मार्गदर्शक",
        emoji: "🧙",
      },
      {
        value: "villain",
        label_en: "Villain (Dramatic)",
        label_hi: "खलनायक (नाटकीय)",
        emoji: "😈",
      },
      {
        value: "chibi",
        label_en: "Cute Mascot (Chibi)",
        label_hi: "क्यूट मस्कॉट",
        emoji: "🐣",
      },
      {
        value: "business",
        label_en: "Business Person",
        label_hi: "व्यवसायी",
        emoji: "💼",
      },
    ],
  },
  {
    id: "style",
    question_en: "What visual style do you prefer?",
    question_hi: "आप कौन सा विज़ुअल स्टाइल पसंद करते हैं?",
    options: [
      {
        value: "normal",
        label_en: "Normal / Realistic",
        label_hi: "सामान्य / यथार्थवादी",
        emoji: "🎥",
      },
      {
        value: "anime",
        label_en: "Japanese Anime",
        label_hi: "जापानी एनीमे",
        emoji: "⛩️",
      },
      {
        value: "cinematic",
        label_en: "Cinematic",
        label_hi: "सिनेमाई",
        emoji: "🎞️",
      },
      { value: "cartoon", label_en: "Cartoon", label_hi: "कार्टून", emoji: "🎨" },
      {
        value: "documentary",
        label_en: "Documentary",
        label_hi: "डॉक्यूमेंट्री",
        emoji: "📹",
      },
    ],
  },
  {
    id: "duration",
    question_en: "How long should your video be?",
    question_hi: "आपका वीडियो कितना लंबा होना चाहिए?",
    options: [
      {
        value: "30",
        label_en: "30 Seconds — Quick Reel",
        label_hi: "30 सेकंड — क्विक रील",
        emoji: "⚡",
      },
      {
        value: "60",
        label_en: "1 Minute — Viral Short",
        label_hi: "1 मिनट — वायरल शॉर्ट",
        emoji: "🎯",
      },
      {
        value: "120",
        label_en: "2 Minutes — Story Format",
        label_hi: "2 मिनट — स्टोरी फॉर्मेट",
        emoji: "📖",
      },
      {
        value: "180",
        label_en: "3 Minutes — Full Video",
        label_hi: "3 मिनट — पूरा वीडियो",
        emoji: "🎬",
      },
    ],
  },
  {
    id: "platform",
    question_en: "Which platform are you creating for?",
    question_hi: "आप किस प्लेटफ़ॉर्म के लिए बना रहे हैं?",
    options: [
      {
        value: "tiktok",
        label_en: "TikTok / Shorts (9:16 Vertical)",
        label_hi: "टिकटॉक / शॉर्ट्स (9:16)",
        emoji: "📱",
      },
      {
        value: "youtube",
        label_en: "YouTube (16:9 Landscape)",
        label_hi: "यूट्यूब (16:9)",
        emoji: "▶️",
      },
      {
        value: "instagram",
        label_en: "Instagram Square (1:1)",
        label_hi: "इंस्टाग्राम स्क्वेयर (1:1)",
        emoji: "📷",
      },
      {
        value: "cinema",
        label_en: "Cinema Widescreen (21:9)",
        label_hi: "सिनेमा वाइडस्क्रीन (21:9)",
        emoji: "🎥",
      },
    ],
  },
];

const TOTAL_STEPS = WIZARD_STEPS.length; // 8

type ScreenState = "language" | "story" | "questions" | "summary";

const moodToTone = (
  mood: string,
): "friendly" | "professional" | "dramatic" | "energetic" => {
  if (mood === "energetic" || mood === "funny") return "energetic";
  if (mood === "dramatic" || mood === "romantic") return "dramatic";
  if (mood === "professional") return "professional";
  return "friendly";
};

const styleToAvatarStyle = (
  style: string,
): "cartoon" | "realistic" | "anime" | "3d" => {
  if (style === "anime") return "anime";
  if (style === "cartoon") return "cartoon";
  if (style === "cinematic" || style === "documentary") return "realistic";
  return "realistic";
};

const characterToOutfit = (
  char: string,
): { gender: "male" | "female" | "non-binary"; outfitStyle: string } => {
  switch (char) {
    case "hero":
      return { gender: "male", outfitStyle: "Fantasy Armor" };
    case "friend":
      return { gender: "female", outfitStyle: "Casual" };
    case "teacher":
      return { gender: "male", outfitStyle: "Business" };
    case "villain":
      return { gender: "male", outfitStyle: "Sci-Fi" };
    case "chibi":
      return { gender: "female", outfitStyle: "Casual" };
    case "business":
      return { gender: "male", outfitStyle: "Business" };
    default:
      return { gender: "female", outfitStyle: "Casual" };
  }
};

const platformToRatio = (platform: string): string => {
  switch (platform) {
    case "tiktok":
      return "9:16";
    case "youtube":
      return "16:9";
    case "instagram":
      return "1:1";
    case "cinema":
      return "21:9";
    default:
      return "16:9";
  }
};

const moodToSoundEffect = (mood: string): string => {
  switch (mood) {
    case "energetic":
      return "Epic Electronic Beat";
    case "dramatic":
      return "Cinematic Orchestra";
    case "romantic":
      return "Soft Piano & Strings";
    case "calm":
      return "Nature Ambient Sounds";
    case "funny":
      return "Playful Cartoon Music";
    case "professional":
      return "Corporate Background Music";
    default:
      return "Ambient Background";
  }
};

const ACCENT_COLOR = "oklch(0.78 0.28 280)";

export default function AIStoryWizard({ projectId }: AIStoryWizardProps) {
  const {
    projects,
    setWizardConfig,
    setAvatar,
    setVoice,
    setBackground,
    setVideoConfig,
    setAnimeConfig,
    addSoundEffect,
    addImagePrompt,
  } = useStudio();

  const pd = projects.find((p) => p.project.id === projectId);
  const wc = pd?.wizardConfig;

  const [screen, setScreen] = useState<ScreenState>(
    wc?.isComplete ? "summary" : "language",
  );
  const [language, setLanguage] = useState<"en" | "hi">(wc?.language ?? "en");
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(
    wc?.answers ?? {},
  );
  const [storyText, setStoryText] = useState(wc?.storyText ?? "");
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isComplete, setIsComplete] = useState(wc?.isComplete ?? false);

  const currentStep = WIZARD_STEPS[stepIndex];
  const progressPct =
    screen === "language"
      ? 0
      : screen === "story"
        ? (1 / (TOTAL_STEPS + 2)) * 100
        : screen === "questions"
          ? ((stepIndex + 2) / (TOTAL_STEPS + 2)) * 100
          : 100;

  function chooseLanguage(lang: "en" | "hi") {
    setLanguage(lang);
    setWizardConfig(projectId, { language: lang });
    setDirection(1);
    setScreen("story");
  }

  function goToQuestions() {
    setWizardConfig(projectId, { storyText });
    setDirection(1);
    setStepIndex(0);
    setScreen("questions");
  }

  function selectOption(stepId: string, value: string) {
    setAnswers((prev) => ({ ...prev, [stepId]: value }));
  }

  function goNext() {
    if (stepIndex < TOTAL_STEPS - 1) {
      setDirection(1);
      setStepIndex((i) => i + 1);
    } else {
      setWizardConfig(projectId, { answers, isActive: true });
      setDirection(1);
      setScreen("summary");
    }
  }

  function goBack() {
    if (screen === "story") {
      setDirection(-1);
      setScreen("language");
    } else if (screen === "questions") {
      if (stepIndex === 0) {
        setDirection(-1);
        setScreen("story");
      } else {
        setDirection(-1);
        setStepIndex((i) => i - 1);
      }
    } else if (screen === "summary") {
      setDirection(-1);
      setStepIndex(TOTAL_STEPS - 1);
      setScreen("questions");
    }
  }

  function applyWizardToProject() {
    const setting = answers.setting as
      | "studio"
      | "outdoor"
      | "fantasy"
      | "futuristic"
      | "abstract"
      | "custom";
    const settingLabels: Record<string, string> = {
      futuristic: "Future World",
      outdoor: "Nature & Outdoors",
      fantasy: "Fantasy Kingdom",
      studio: "City Studio",
      abstract: "Space & Galaxy",
      custom: "Ancient India",
    };

    setBackground(projectId, {
      sceneType: setting || "studio",
      label: settingLabels[setting] ?? "City Studio",
    });

    const charInfo = characterToOutfit(answers.character ?? "hero");
    const avatarStyle = styleToAvatarStyle(answers.style ?? "normal");
    setAvatar(projectId, {
      style: avatarStyle,
      gender: charInfo.gender,
      outfitStyle: charInfo.outfitStyle,
    });

    const duration = Number.parseInt(answers.duration ?? "60", 10);
    setVideoConfig(projectId, { duration, resolution: "1080p" });

    const tone = moodToTone(answers.mood ?? "energetic");
    setVoice(projectId, { tone, scriptText: storyText });

    addSoundEffect(projectId, {
      name: moodToSoundEffect(answers.mood ?? "energetic"),
      category: "music",
      volume: 60,
      enabled: true,
    });

    if (storyText.trim()) {
      addImagePrompt(projectId, storyText.slice(0, 200));
    }

    if (answers.style === "anime") {
      setAnimeConfig(projectId, {
        animeStyle: "shonen",
        conversionStatus: "idle",
      });
    }

    const goalLabels: Record<string, string> = {
      motivational: "Motivational",
      product: "Product Promo",
      educational: "Educational",
      entertainment: "Entertainment",
      business: "Business",
      love: "Love Story",
      action: "Action Adventure",
      comedy: "Comedy",
    };
    const generatedTitle = `${goalLabels[answers.goal] ?? "My"} Video — ${settingLabels[answers.setting] ?? "Studio"}`;

    setWizardConfig(projectId, {
      isComplete: true,
      isActive: false,
      answers,
      storyText,
      generatedTitle,
    });

    setIsComplete(true);
    toast.success("Your video has been fully configured! 🎬");
  }

  function startOver() {
    setScreen("language");
    setAnswers({});
    setStoryText("");
    setStepIndex(0);
    setIsComplete(false);
    setWizardConfig(projectId, {
      isActive: false,
      isComplete: false,
      currentStep: 0,
      answers: {},
      storyText: "",
      generatedTitle: "",
    });
  }

  const q = currentStep
    ? language === "en"
      ? currentStep.question_en
      : currentStep.question_hi
    : "";
  const qAlt = currentStep
    ? language === "en"
      ? currentStep.question_hi
      : currentStep.question_en
    : "";

  const stepVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress bar + step info */}
      {screen !== "language" && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground font-mono">
              {screen === "story"
                ? language === "en"
                  ? "Step: Story Description"
                  : "चरण: कहानी विवरण"
                : screen === "questions"
                  ? `${language === "en" ? "Step" : "चरण"} ${stepIndex + 1} / ${TOTAL_STEPS}`
                  : language === "en"
                    ? "Complete!"
                    : "पूर्ण!"}
            </span>
            <button
              type="button"
              onClick={() => setLanguage((l) => (l === "en" ? "hi" : "en"))}
              className="text-xs px-3 py-1 rounded-full border font-medium transition-all hover:scale-105"
              style={{
                borderColor: `${ACCENT_COLOR.replace(")", " / 0.5)")}`,
                color: ACCENT_COLOR,
                background: `${ACCENT_COLOR.replace(")", " / 0.08)")}`,
              }}
            >
              {language === "en" ? "🇮🇳 हिंदी" : "🇬🇧 English"}
            </button>
          </div>
          <div
            className="h-1.5 rounded-full overflow-hidden"
            style={{ background: "oklch(0.2 0.02 280)" }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${ACCENT_COLOR}, oklch(0.68 0.28 330))`,
              }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>

          {/* Dots */}
          {screen === "questions" && (
            <div className="flex items-center gap-1.5 mt-3 justify-center">
              {WIZARD_STEPS.map((step, i) => (
                <motion.div
                  key={step.id}
                  className="rounded-full"
                  animate={{
                    width: i === stepIndex ? 20 : 8,
                    height: 8,
                    background:
                      i < stepIndex
                        ? ACCENT_COLOR
                        : i === stepIndex
                          ? ACCENT_COLOR
                          : "oklch(0.25 0.03 280)",
                    opacity: i <= stepIndex ? 1 : 0.4,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <AnimatePresence mode="wait" custom={direction}>
        {/* ── Language Selection ── */}
        {screen === "language" && (
          <motion.div
            key="language"
            custom={direction}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="text-center mb-10">
              <h2
                className="font-display font-black text-3xl md:text-4xl mb-3"
                style={{ color: ACCENT_COLOR }}
              >
                Choose Your Language
              </h2>
              <p className="text-muted-foreground text-lg">अपनी भाषा चुनें</p>
            </div>
            <div className="grid grid-cols-2 gap-5 max-w-md mx-auto">
              {[
                {
                  lang: "en" as const,
                  title: "English",
                  subtitle: "Let's create your video",
                  flag: "🇬🇧",
                },
                {
                  lang: "hi" as const,
                  title: "हिंदी",
                  subtitle: "आइए आपका वीडियो बनाएं",
                  flag: "🇮🇳",
                },
              ].map(({ lang, title, subtitle, flag }) => (
                <motion.button
                  key={lang}
                  type="button"
                  onClick={() => chooseLanguage(lang)}
                  whileHover={{ scale: 1.04, y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex flex-col items-center gap-4 p-8 rounded-2xl border transition-all duration-200 cursor-pointer"
                  style={{
                    background: "oklch(0.14 0.02 280)",
                    borderColor: "oklch(0.28 0.06 280)",
                    boxShadow: "0 4px 24px oklch(0 0 0 / 0.3)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      ACCENT_COLOR;
                    (e.currentTarget as HTMLButtonElement).style.boxShadow =
                      `0 8px 32px ${ACCENT_COLOR.replace(")", " / 0.25)")}`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      "oklch(0.28 0.06 280)";
                    (e.currentTarget as HTMLButtonElement).style.boxShadow =
                      "0 4px 24px oklch(0 0 0 / 0.3)";
                  }}
                >
                  <span className="text-5xl">{flag}</span>
                  <div className="text-center">
                    <div className="font-display font-bold text-xl text-foreground">
                      {title}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {subtitle}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── Story Description ── */}
        {screen === "story" && (
          <motion.div
            key="story"
            custom={direction}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="mb-8">
              <h2
                className="font-display font-black text-2xl md:text-3xl mb-2"
                style={{ color: ACCENT_COLOR }}
              >
                {language === "en"
                  ? "Describe your video idea"
                  : "अपना वीडियो आइडिया बताएं"}
              </h2>
              <p className="text-muted-foreground">
                {language === "en"
                  ? "Write in Hindi or English — your imagination, our AI"
                  : "हिंदी या अंग्रेज़ी में लिखें — आपकी कल्पना, हमारा AI"}
              </p>
            </div>
            <div
              className="rounded-2xl p-5 border mb-6"
              style={{
                background: "oklch(0.14 0.02 280)",
                borderColor: "oklch(0.28 0.06 280)",
              }}
            >
              <Textarea
                value={storyText}
                onChange={(e) => setStoryText(e.target.value.slice(0, 300))}
                placeholder={
                  language === "en"
                    ? "e.g. A young warrior from ancient India discovers a magical sword and becomes the hero of his village..."
                    : "जैसे: एक युवा योद्धा प्राचीन भारत से एक जादुई तलवार खोजता है और अपने गाँव का नायक बनता है..."
                }
                className="min-h-[120px] resize-none border-0 bg-transparent text-base text-foreground placeholder:text-muted-foreground/50 focus-visible:ring-0 focus-visible:ring-offset-0"
                rows={5}
              />
              <div className="flex justify-end mt-2">
                <span className="text-xs text-muted-foreground font-mono">
                  {storyText.length}/300
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                onClick={goBack}
                className="text-muted-foreground hover:text-foreground"
              >
                ← {language === "en" ? "Back" : "वापस"}
              </Button>
              <Button
                onClick={goToQuestions}
                className="font-semibold px-8 py-2.5 rounded-xl"
                style={{
                  background: `linear-gradient(135deg, ${ACCENT_COLOR}, oklch(0.68 0.28 330))`,
                  color: "oklch(0.98 0 0)",
                  border: "none",
                }}
              >
                {language === "en" ? "Next →" : "आगे →"}
              </Button>
            </div>
          </motion.div>
        )}

        {/* ── Questions ── */}
        {screen === "questions" && currentStep && (
          <motion.div
            key={`step-${stepIndex}`}
            custom={direction}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="mb-7">
              <h2
                className="font-display font-black text-2xl md:text-3xl mb-1"
                style={{ color: ACCENT_COLOR }}
              >
                {q}
              </h2>
              <p className="text-muted-foreground text-sm">{qAlt}</p>
            </div>

            <div
              className={`grid gap-3 mb-8 ${
                currentStep.options.length <= 4
                  ? "grid-cols-2"
                  : currentStep.options.length <= 6
                    ? "grid-cols-2 md:grid-cols-3"
                    : "grid-cols-2 md:grid-cols-4"
              }`}
            >
              {currentStep.options.map((opt) => {
                const isSelected = answers[currentStep.id] === opt.value;
                return (
                  <motion.button
                    key={opt.value}
                    type="button"
                    onClick={() => selectOption(currentStep.id, opt.value)}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex flex-col items-start gap-2.5 p-4 rounded-xl border text-left transition-all duration-150 cursor-pointer"
                    style={{
                      background: isSelected
                        ? `${ACCENT_COLOR.replace(")", " / 0.14)")}`
                        : "oklch(0.14 0.02 280)",
                      borderColor: isSelected
                        ? ACCENT_COLOR
                        : "oklch(0.26 0.05 280)",
                      boxShadow: isSelected
                        ? `0 0 20px ${ACCENT_COLOR.replace(")", " / 0.22)")}, 0 4px 12px oklch(0 0 0 / 0.3)`
                        : "0 2px 8px oklch(0 0 0 / 0.2)",
                    }}
                  >
                    <span className="text-2xl">{opt.emoji}</span>
                    <div>
                      <div
                        className="font-semibold text-sm leading-tight"
                        style={{
                          color: isSelected
                            ? ACCENT_COLOR
                            : "oklch(0.85 0.05 280)",
                        }}
                      >
                        {language === "en" ? opt.label_en : opt.label_hi}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {language === "en" ? opt.label_hi : opt.label_en}
                      </div>
                    </div>
                    {isSelected && (
                      <motion.div
                        layoutId={`selectedCheck-${stepIndex}`}
                        className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                        style={{
                          background: ACCENT_COLOR,
                          color: "oklch(0.98 0 0)",
                        }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        ✓
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                onClick={goBack}
                className="text-muted-foreground hover:text-foreground"
              >
                ← {language === "en" ? "Back" : "वापस"}
              </Button>
              <Button
                onClick={goNext}
                disabled={!answers[currentStep.id]}
                className="font-semibold px-8 py-2.5 rounded-xl"
                style={{
                  background: answers[currentStep.id]
                    ? `linear-gradient(135deg, ${ACCENT_COLOR}, oklch(0.68 0.28 330))`
                    : "oklch(0.22 0.03 280)",
                  color: "oklch(0.98 0 0)",
                  border: "none",
                  opacity: answers[currentStep.id] ? 1 : 0.5,
                }}
              >
                {stepIndex < TOTAL_STEPS - 1
                  ? language === "en"
                    ? "Next →"
                    : "आगे →"
                  : language === "en"
                    ? "See Summary →"
                    : "सारांश देखें →"}
              </Button>
            </div>
          </motion.div>
        )}

        {/* ── Summary ── */}
        {screen === "summary" && (
          <motion.div
            key="summary"
            custom={direction}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="mb-6">
              <h2
                className="font-display font-black text-2xl md:text-3xl mb-2"
                style={{ color: ACCENT_COLOR }}
              >
                {language === "en"
                  ? "Your Video Blueprint is Ready!"
                  : "आपका वीडियो ब्लूप्रिंट तैयार है!"}
              </h2>
              <p className="text-muted-foreground text-sm">
                {language === "en"
                  ? "Review your choices and generate the fully configured project."
                  : "अपनी पसंद की समीक्षा करें और पूरी तरह कॉन्फ़िगर प्रोजेक्ट बनाएं।"}
              </p>
            </div>

            {/* Summary card */}
            <div
              className="rounded-2xl border p-6 mb-6 relative overflow-hidden"
              style={{
                background: "oklch(0.13 0.025 280)",
                borderColor: `${ACCENT_COLOR.replace(")", " / 0.3)")}`,
                boxShadow: `0 8px 40px ${ACCENT_COLOR.replace(")", " / 0.12)")}`,
              }}
            >
              {/* Glow blob */}
              <div
                className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none opacity-20"
                style={{
                  background: ACCENT_COLOR,
                  filter: "blur(60px)",
                  transform: "translate(30%, -30%)",
                }}
              />

              {/* Platform ratio badge */}
              {answers.platform && (
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono mb-4"
                  style={{
                    borderColor: `${ACCENT_COLOR.replace(")", " / 0.4)")}`,
                    color: ACCENT_COLOR,
                    background: `${ACCENT_COLOR.replace(")", " / 0.08)")}`,
                  }}
                >
                  📐 {platformToRatio(answers.platform)}
                </div>
              )}

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {WIZARD_STEPS.map((step) => {
                  const ans = answers[step.id];
                  if (!ans) return null;
                  const opt = step.options.find((o) => o.value === ans);
                  if (!opt) return null;
                  return (
                    <div
                      key={step.id}
                      className="flex items-center gap-2.5 p-3 rounded-xl"
                      style={{ background: "oklch(0.18 0.03 280)" }}
                    >
                      <span className="text-xl">{opt.emoji}</span>
                      <div>
                        <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">
                          {language === "en"
                            ? step.question_en.split(" ").slice(0, 3).join(" ")
                            : step.question_hi.split(" ").slice(0, 2).join(" ")}
                        </div>
                        <div className="text-xs font-semibold text-foreground">
                          {language === "en" ? opt.label_en : opt.label_hi}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {storyText && (
                <div
                  className="mt-4 p-3 rounded-xl"
                  style={{ background: "oklch(0.18 0.03 280)" }}
                >
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                    📝 Story
                  </div>
                  <p className="text-xs text-foreground/80 line-clamp-3">
                    {storyText}
                  </p>
                </div>
              )}
            </div>

            {!isComplete ? (
              <div className="flex items-center justify-between gap-4">
                <Button
                  variant="ghost"
                  onClick={goBack}
                  className="text-muted-foreground hover:text-foreground"
                >
                  ← {language === "en" ? "Back" : "वापस"}
                </Button>
                <motion.button
                  type="button"
                  onClick={applyWizardToProject}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 max-w-xs py-4 rounded-2xl font-display font-bold text-lg flex items-center justify-center gap-3"
                  style={{
                    background: `linear-gradient(135deg, ${ACCENT_COLOR}, oklch(0.68 0.28 330), oklch(0.72 0.28 280))`,
                    color: "oklch(0.98 0 0)",
                    boxShadow: `0 8px 32px ${ACCENT_COLOR.replace(")", " / 0.4)")}`,
                  }}
                >
                  🎬{" "}
                  {language === "en"
                    ? "Generate My Video →"
                    : "मेरा वीडियो बनाएं →"}
                </motion.button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <div
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border mb-5 text-sm font-semibold"
                  style={{
                    borderColor: "oklch(0.75 0.2 150 / 0.5)",
                    background: "oklch(0.75 0.2 150 / 0.1)",
                    color: "oklch(0.75 0.2 150)",
                  }}
                >
                  ✅{" "}
                  {language === "en"
                    ? "Project fully configured! Switch to other tabs to view your settings."
                    : "प्रोजेक्ट पूरी तरह कॉन्फ़िगर हो गया! अन्य टैब पर जाएं।"}
                </div>
                <div>
                  <Button
                    variant="ghost"
                    onClick={startOver}
                    className="text-muted-foreground hover:text-foreground text-sm"
                  >
                    🔄 {language === "en" ? "Start Over" : "फिर से शुरू करें"}
                  </Button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
