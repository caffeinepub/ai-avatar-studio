import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { useStudio } from "@/context/StudioContext";
import {
  type AIActions,
  parseAndExecuteCommand,
  simulateImageGeneration,
} from "@/utils/aiAssistant";
import { Bot, ChevronDown, Send, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: Date;
}

interface AIAssistantProps {
  projectId: string;
}

// ─── Suggestion chips ─────────────────────────────────────────────────────────

const SUGGESTION_CHIPS = [
  "Make the avatar anime style with fantasy outfit",
  "Add ambient music and set professional tone",
  "Generate image of futuristic cityscape at night",
  "Set background to fantasy and render at 1080p",
  "Create viral TikTok about finance tips",
  "Generate 1-minute YouTube Shorts script",
  "Convert project to Studio Ghibli anime style",
  "Add energy aura and speed lines VFX",
  "Use Wizard to auto-configure my video",
  "Create anime warrior avatar with glowing eyes",
];

// ─── Typing indicator ─────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: "oklch(0.72 0.28 330)" }}
          animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
          transition={{
            duration: 0.8,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.18,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// ─── Message bubble ────────────────────────────────────────────────────────────

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  // Simple markdown-like renderer for bold (**text**)
  function renderText(text: string) {
    const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return parts.map((part) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        const content = part.slice(2, -2);
        return (
          <strong
            key={`bold-${content}`}
            style={{ color: "oklch(0.88 0.18 330)" }}
          >
            {content}
          </strong>
        );
      }
      if (part.startsWith("*") && part.endsWith("*")) {
        const content = part.slice(1, -1);
        return (
          <em
            key={`em-${content}`}
            style={{ color: "oklch(0.75 0.12 260)", fontStyle: "italic" }}
          >
            {content}
          </em>
        );
      }
      return <span key={`text-${part.slice(0, 12)}`}>{part}</span>;
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`flex gap-2.5 mb-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      {/* AI avatar icon */}
      {!isUser && (
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.72 0.28 330 / 0.25), oklch(0.6 0.28 290 / 0.2))",
            border: "1px solid oklch(0.72 0.28 330 / 0.3)",
            boxShadow: "0 0 8px oklch(0.72 0.28 330 / 0.15)",
          }}
        >
          <Sparkles size={13} style={{ color: "oklch(0.72 0.28 330)" }} />
        </div>
      )}

      {/* Bubble */}
      <div
        className="max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line"
        style={
          isUser
            ? {
                background:
                  "linear-gradient(135deg, oklch(0.72 0.28 330), oklch(0.6 0.28 290))",
                color: "oklch(0.98 0 0)",
                borderBottomRightRadius: "4px",
              }
            : {
                background: "oklch(0.16 0.02 260)",
                border: "1px solid oklch(0.28 0.04 265)",
                color: "oklch(0.82 0.04 260)",
                borderBottomLeftRadius: "4px",
                boxShadow: "0 0 12px oklch(0.72 0.28 330 / 0.06)",
              }
        }
      >
        {renderText(message.text)}
      </div>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AIAssistant({ projectId }: AIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: 'Hi! I\'m your AI studio assistant. Tell me what you\'d like to change and I\'ll update your project instantly.\n\nTry: *"Make the avatar anime style"* or *"Add ambient music"*',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const studio = useStudio();
  const { projects } = studio;

  const project = projects.find((p) => p.project.id === projectId);

  // Scroll to bottom on new messages
  // biome-ignore lint/correctness/useExhaustiveDependencies: messages and isTyping changes are the trigger
  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  // Focus input when opening
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
      setHasUnread(false);
    }
  }, [isOpen]);

  const buildActions = useCallback(
    (): AIActions => ({
      setAvatar: studio.setAvatar,
      setVoice: studio.setVoice,
      setBackground: studio.setBackground,
      addSoundEffect: studio.addSoundEffect,
      removeSoundEffect: studio.removeSoundEffect,
      updateSoundEffectVolume: studio.updateSoundEffectVolume,
      addImagePrompt: (pid, promptText) => {
        studio.addImagePrompt(pid, promptText);
        // Simulate generation after a short delay
        // We need the new prompt ID — use a timeout to find it after state updates
        setTimeout(() => {
          const updatedProjects = projects;
          const proj = updatedProjects.find((p) => p.project.id === pid);
          if (proj) {
            const latestPrompt =
              proj.imagePrompts[proj.imagePrompts.length - 1];
            if (latestPrompt) {
              simulateImageGeneration(
                pid,
                latestPrompt.id,
                studio.setImagePromptStatus,
              );
            }
          }
        }, 100);
      },
      setImagePromptStatus: studio.setImagePromptStatus,
      setVideoConfig: studio.setVideoConfig,
      triggerRender: studio.triggerRender,
      // Extended actions
      toggleVFXLayer: studio.toggleVFXLayer,
      setAnimeConfig: studio.setAnimeConfig,
      setSocialMedia: studio.setSocialMedia,
      setWizardConfig: studio.setWizardConfig,
    }),
    [studio, projects],
  );

  function sendMessage(text: string) {
    if (!text.trim() || !project) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}-user`,
      role: "user",
      text: text.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Execute command after typing delay
    setTimeout(() => {
      const actions = buildActions();
      // Re-fetch the latest project state
      const currentProject = projects.find((p) => p.project.id === projectId);
      const reply = currentProject
        ? parseAndExecuteCommand(text.trim(), currentProject, actions)
        : "I couldn't find the project. Please try again.";

      const aiMessage: Message = {
        id: `msg-${Date.now()}-ai`,
        role: "assistant",
        text: reply,
        timestamp: new Date(),
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, aiMessage]);

      if (!isOpen) {
        setHasUnread(true);
      }
    }, 600);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputValue);
    }
  }

  function handleChipClick(chip: string) {
    sendMessage(chip);
  }

  return (
    <>
      {/* ── Floating Toggle Button ────────────────────────────────────────── */}
      <motion.button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          setHasUnread(false);
        }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl"
        style={{
          background: isOpen
            ? "oklch(0.18 0.025 265)"
            : "linear-gradient(135deg, oklch(0.72 0.28 330), oklch(0.6 0.28 290))",
          border: isOpen
            ? "1px solid oklch(0.35 0.06 265)"
            : "1px solid oklch(0.72 0.28 330 / 0.5)",
          boxShadow: isOpen
            ? "0 4px 24px oklch(0 0 0 / 0.4)"
            : "0 4px 24px oklch(0.72 0.28 330 / 0.35), 0 0 0 0 oklch(0.72 0.28 330 / 0.4)",
        }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        animate={
          !isOpen
            ? {
                boxShadow: [
                  "0 4px 24px oklch(0.72 0.28 330 / 0.3), 0 0 0 0px oklch(0.72 0.28 330 / 0.3)",
                  "0 4px 24px oklch(0.72 0.28 330 / 0.4), 0 0 0 8px oklch(0.72 0.28 330 / 0)",
                  "0 4px 24px oklch(0.72 0.28 330 / 0.3), 0 0 0 0px oklch(0.72 0.28 330 / 0)",
                ],
              }
            : {}
        }
        transition={
          !isOpen
            ? {
                duration: 2.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }
            : { duration: 0.2 }
        }
        aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={22} style={{ color: "oklch(0.75 0.05 260)" }} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Bot size={22} style={{ color: "oklch(0.98 0 0)" }} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Unread badge */}
        {hasUnread && !isOpen && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center"
            style={{
              background: "oklch(0.75 0.2 150)",
              color: "oklch(0.1 0.01 150)",
            }}
          >
            1
          </motion.div>
        )}
      </motion.button>

      {/* ── Chat Panel ────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-6 z-50 flex flex-col rounded-2xl overflow-hidden shadow-2xl"
            style={{
              width: "400px",
              height: "560px",
              background: "oklch(0.11 0.015 260)",
              border: "1px solid oklch(0.28 0.04 265)",
              boxShadow:
                "0 24px 80px oklch(0 0 0 / 0.7), 0 0 0 1px oklch(0.72 0.28 330 / 0.1), inset 0 1px 0 oklch(1 0 0 / 0.04)",
            }}
          >
            {/* Header */}
            <div
              className="flex-shrink-0 overflow-hidden"
              style={{
                background: "oklch(0.135 0.02 260)",
                borderBottom: "1px solid oklch(0.22 0.03 265)",
              }}
            >
              {/* Top accent line — gradient shimmer */}
              <div
                className="h-[2px] w-full"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.72 0.28 330), oklch(0.68 0.25 200), oklch(0.75 0.2 150), oklch(0.72 0.28 290))",
                }}
              />
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.72 0.28 330 / 0.22), oklch(0.6 0.28 290 / 0.18))",
                      border: "1px solid oklch(0.72 0.28 330 / 0.4)",
                      boxShadow: "0 0 12px oklch(0.72 0.28 330 / 0.2)",
                    }}
                  >
                    <Sparkles
                      size={15}
                      style={{ color: "oklch(0.82 0.22 330)" }}
                    />
                  </div>
                  <div>
                    <div className="text-sm font-display font-bold text-foreground leading-tight tracking-tight">
                      AI Studio Assistant
                    </div>
                    <div className="text-[10px] text-muted-foreground leading-tight flex items-center gap-1.5 mt-0.5">
                      <motion.span
                        className="w-1.5 h-1.5 rounded-full inline-block"
                        style={{ background: "oklch(0.75 0.2 150)" }}
                        animate={{ opacity: [1, 0.4, 1] }}
                        transition={{
                          duration: 2.5,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeInOut",
                        }}
                      />
                      <span>Active · ready to help</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
                  aria-label="Minimize"
                >
                  <ChevronDown size={16} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 px-4 py-3">
              <div>
                {messages.map((msg) => (
                  <MessageBubble key={msg.id} message={msg} />
                ))}

                {/* Typing indicator */}
                <AnimatePresence>
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      className="flex items-start gap-2.5 mb-3"
                    >
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{
                          background:
                            "linear-gradient(135deg, oklch(0.72 0.28 330 / 0.2), oklch(0.6 0.28 290 / 0.15))",
                          border: "1px solid oklch(0.72 0.28 330 / 0.3)",
                        }}
                      >
                        <Sparkles
                          size={13}
                          style={{ color: "oklch(0.72 0.28 330)" }}
                        />
                      </div>
                      <div
                        className="rounded-2xl rounded-bl-[4px] overflow-hidden"
                        style={{
                          background: "oklch(0.16 0.02 260)",
                          border: "1px solid oklch(0.28 0.04 265)",
                        }}
                      >
                        <TypingIndicator />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div ref={scrollEndRef} />
              </div>
            </ScrollArea>

            {/* Suggestion chips */}
            <div
              className="px-3 pt-2 pb-1 flex-shrink-0"
              style={{ borderTop: "1px solid oklch(0.2 0.025 265)" }}
            >
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
                {SUGGESTION_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleChipClick(chip)}
                    className="suggestion-chip flex-shrink-0 px-2.5 py-1 rounded-full text-[11px] font-medium"
                  >
                    {chip.length > 36 ? `${chip.slice(0, 34)}…` : chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Input area */}
            <div
              className="px-3 pt-2 pb-3 flex-shrink-0"
              style={{ borderTop: "1px solid oklch(0.18 0.02 265)" }}
            >
              <div
                className="flex items-end gap-2 rounded-xl p-2"
                style={{
                  background: "oklch(0.15 0.02 260)",
                  border: "1px solid oklch(0.28 0.04 265)",
                  transition: "border-color 0.15s",
                }}
                onFocusCapture={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "oklch(0.72 0.28 330 / 0.5)";
                }}
                onBlurCapture={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "oklch(0.28 0.04 265)";
                }}
              >
                <Textarea
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me to update your project…"
                  className="flex-1 min-h-[36px] max-h-[96px] resize-none border-0 bg-transparent p-0 text-sm text-foreground placeholder:text-muted-foreground/50 focus-visible:ring-0 focus-visible:ring-offset-0"
                  rows={1}
                  style={{ lineHeight: "1.5" }}
                />
                <Button
                  type="button"
                  size="sm"
                  onClick={() => sendMessage(inputValue)}
                  disabled={!inputValue.trim() || isTyping}
                  className="flex-shrink-0 w-8 h-8 rounded-lg p-0"
                  style={{
                    background:
                      inputValue.trim() && !isTyping
                        ? "linear-gradient(135deg, oklch(0.72 0.28 330), oklch(0.6 0.28 290))"
                        : "oklch(0.22 0.025 265)",
                    border: "none",
                    transition: "background 0.2s",
                  }}
                  aria-label="Send message"
                >
                  <Send size={14} style={{ color: "oklch(0.98 0 0)" }} />
                </Button>
              </div>
              <p className="text-[10px] text-muted-foreground/40 mt-1.5 text-center">
                Press Enter to send · Shift+Enter for newline
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
