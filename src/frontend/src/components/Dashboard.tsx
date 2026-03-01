import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { type ProjectData, useStudio } from "@/context/StudioContext";
import {
  Clock,
  Film,
  Pencil,
  PlayCircle,
  Plus,
  Sparkles,
  Trash2,
  Wand2,
  Zap,
} from "lucide-react";
import { AnimatePresence, type Variants, motion } from "motion/react";
import { useState } from "react";
import HelpCenter from "./HelpCenter";
import OnboardingTour, { useTourState } from "./OnboardingTour";

interface DashboardProps {
  onOpenProject: (projectId: string) => void;
}

function getCompletedSections(pd: ProjectData): number {
  let count = 0;
  if (pd.avatar.style) count++; // 1. avatar configured
  if (pd.voice.voiceType) count++; // 2. voice configured
  if (pd.background.sceneType !== "studio") count++; // 3. background configured
  if (pd.soundEffects.length > 0) count++; // 4. sounds added
  if (pd.imagePrompts.some((ip) => ip.status === "done")) count++; // 5. images generated
  if (pd.videoConfig.renderStatus === "done") count++; // 6. video rendered
  if (pd.animeConfig?.conversionStatus === "done") count++; // 7. anime converted
  if (pd.wizardConfig?.isComplete) count++; // 8. wizard complete
  return Math.min(count, 8);
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date instanceof Date ? date : new Date(date));
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const heroStats = [
  { label: "AI Voices", value: "24+", color: "oklch(0.72 0.28 330)" },
  { label: "Avatar Styles", value: "4", color: "oklch(0.68 0.25 200)" },
  { label: "Export Res", value: "4K", color: "oklch(0.75 0.2 150)" },
];

export default function Dashboard({ onOpenProject }: DashboardProps) {
  const { projects, createProject, deleteProject } = useStudio();
  const [showNewDialog, setShowNewDialog] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const { shouldShow, completeTour, skipTour } = useTourState();
  const [tourVisible, setTourVisible] = useState(
    () => shouldShow() && projects.length === 0,
  );

  function handleCreate() {
    if (!newProjectName.trim()) return;
    const pd = createProject(newProjectName.trim());
    setNewProjectName("");
    setShowNewDialog(false);
    onOpenProject(pd.project.id);
  }

  function handleDelete(id: string) {
    deleteProject(id);
    setDeleteConfirmId(null);
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background atmosphere — layered depth */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 90% 60% at 50% -5%, oklch(0.24 0.07 308 / 0.45), transparent),
            radial-gradient(ellipse 60% 50% at 85% 75%, oklch(0.2 0.06 200 / 0.3), transparent),
            radial-gradient(ellipse 70% 70% at 15% 85%, oklch(0.16 0.05 290 / 0.25), transparent),
            radial-gradient(ellipse 40% 30% at 60% 40%, oklch(0.18 0.04 330 / 0.12), transparent)
          `,
        }}
      />
      {/* Grid texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.7 0.1 308) 1px, transparent 1px), linear-gradient(90deg, oklch(0.7 0.1 308) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16"
        >
          {/* Left-aligned asymmetric hero layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-end">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border mb-5"
                style={{
                  borderColor: "oklch(0.72 0.28 330 / 0.4)",
                  background: "oklch(0.72 0.28 330 / 0.07)",
                }}
              >
                <Sparkles size={13} style={{ color: "oklch(0.72 0.28 330)" }} />
                <span
                  className="text-xs font-mono uppercase tracking-widest"
                  style={{ color: "oklch(0.78 0.2 330)" }}
                >
                  AI-Powered Creative Studio
                </span>
              </motion.div>

              <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-black mb-5 leading-[0.92] tracking-tight">
                <span className="text-gradient-primary">AI Avatar</span>
                <br />
                <span className="text-foreground opacity-90">Studio</span>
              </h1>

              <p className="text-muted-foreground text-lg max-w-lg mb-8 leading-relaxed">
                Craft cinematic AI avatar videos with custom voices, immersive
                backgrounds, and AI-generated imagery — all in one studio.
              </p>

              <div className="flex items-center gap-3 flex-wrap">
                <Button
                  size="lg"
                  onClick={() => setShowNewDialog(true)}
                  className="font-display font-bold text-base px-8 py-6 rounded-xl glow-primary transition-all duration-300 hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.72 0.28 330), oklch(0.6 0.28 290))",
                    color: "oklch(0.98 0 0)",
                    border: "none",
                  }}
                >
                  <Plus size={18} className="mr-2" />
                  New Project
                </Button>
                <button
                  type="button"
                  onClick={() => setHelpOpen(true)}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium transition-all duration-200 hover:border-border hover:text-foreground"
                  style={{
                    borderColor: "oklch(0.28 0.04 265)",
                    background: "oklch(0.14 0.018 260 / 0.6)",
                    color: "oklch(0.6 0.03 260)",
                  }}
                >
                  <PlayCircle
                    size={16}
                    style={{ color: "oklch(0.72 0.28 330)" }}
                  />
                  Watch Tutorials
                </button>
                <div
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border text-sm text-muted-foreground"
                  style={{
                    borderColor: "oklch(0.28 0.04 265)",
                    background: "oklch(0.14 0.018 260 / 0.6)",
                  }}
                >
                  <Zap size={14} style={{ color: "oklch(0.8 0.2 60)" }} />
                  Instant generation
                </div>
              </div>
            </div>

            {/* Stats column — right side, bottom-aligned */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-row lg:flex-col gap-3 lg:items-end"
            >
              {heroStats.map(({ label, value, color }) => (
                <div
                  key={label}
                  className="flex flex-col lg:flex-row items-center lg:items-end gap-1.5 px-5 py-3 rounded-2xl border"
                  style={{
                    borderColor: `${color.replace(")", " / 0.25)")}`,
                    background: `${color.replace(")", " / 0.06)")}`,
                    minWidth: "100px",
                  }}
                >
                  <span
                    className="font-display font-black text-3xl leading-none"
                    style={{ color }}
                  >
                    {value}
                  </span>
                  <span className="text-xs text-muted-foreground font-medium lg:mb-0.5">
                    {label}
                  </span>
                </div>
              ))}
              <div
                className="hidden lg:flex items-center gap-2 px-5 py-3 rounded-2xl border"
                style={{
                  borderColor: "oklch(0.28 0.04 265)",
                  background: "oklch(0.14 0.018 260 / 0.5)",
                }}
              >
                <Wand2 size={14} style={{ color: "oklch(0.72 0.28 330)" }} />
                <span className="text-xs text-muted-foreground font-medium">
                  AI-assisted
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-foreground">
            Your Projects
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              ({projects.length})
            </span>
          </h2>
        </div>

        {projects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 rounded-2xl border border-dashed"
            style={{ borderColor: "oklch(0.3 0.04 265)" }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: "oklch(0.18 0.025 265)" }}
            >
              <Film size={28} style={{ color: "oklch(0.72 0.28 330)" }} />
            </div>
            <h3 className="font-display text-xl font-bold mb-2">
              No projects yet
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Create your first avatar video project to get started
            </p>
            <Button
              variant="outline"
              onClick={() => setShowNewDialog(true)}
              className="border-border hover:border-primary hover:bg-accent/20"
            >
              <Plus size={16} className="mr-2" />
              Create Project
            </Button>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence>
              {projects.map((pd) => {
                const completed = getCompletedSections(pd);
                return (
                  <motion.div
                    key={pd.project.id}
                    variants={cardVariants}
                    layout
                    exit={{
                      opacity: 0,
                      scale: 0.9,
                      transition: { duration: 0.2 },
                    }}
                    whileHover={{ y: -4, scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="group relative rounded-2xl border overflow-hidden cursor-pointer"
                    style={{
                      background: "oklch(0.135 0.018 258)",
                      borderColor: "oklch(0.24 0.04 265)",
                      boxShadow: "0 2px 8px oklch(0 0 0 / 0.3)",
                    }}
                    onClick={() => onOpenProject(pd.project.id)}
                  >
                    {/* Subtle gradient glow on hover via pseudo-layer */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-400 rounded-2xl"
                      style={{
                        background:
                          "radial-gradient(ellipse 80% 50% at 50% 0%, oklch(0.72 0.28 330 / 0.07), transparent)",
                        boxShadow:
                          "0 8px 32px oklch(0 0 0 / 0.5), 0 0 0 1px oklch(0.72 0.28 330 / 0.22)",
                      }}
                    />

                    <div className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-display font-bold text-lg text-foreground group-hover:text-gradient-primary transition-all line-clamp-1 flex-1 pr-2">
                          {pd.project.name}
                        </h3>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenProject(pd.project.id);
                            }}
                            className="p-1.5 rounded-lg hover:bg-accent/20 text-muted-foreground hover:text-foreground transition-colors"
                            title="Edit project"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteConfirmId(pd.project.id);
                            }}
                            className="p-1.5 rounded-lg hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors"
                            title="Delete project"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Progress indicator */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs text-muted-foreground">
                            {completed}/8 sections configured
                          </span>
                          <span
                            className="text-xs font-mono"
                            style={{ color: "oklch(0.72 0.28 330)" }}
                          >
                            {Math.round((completed / 8) * 100)}%
                          </span>
                        </div>
                        <div
                          className="h-1.5 rounded-full overflow-hidden"
                          style={{ background: "oklch(0.2 0.02 265)" }}
                        >
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${(completed / 8) * 100}%`,
                              background:
                                "linear-gradient(90deg, oklch(0.72 0.28 330), oklch(0.68 0.25 200))",
                            }}
                          />
                        </div>
                      </div>

                      {/* Meta */}
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock size={11} />
                        <span>Updated {formatDate(pd.project.updatedAt)}</span>
                      </div>

                      {/* Section badges */}
                      <div className="flex flex-wrap gap-1 mt-3">
                        {[
                          { label: "Avatar", done: !!pd.avatar.style },
                          { label: "Voice", done: !!pd.voice.voiceType },
                          {
                            label: "BG",
                            done: pd.background.sceneType !== "studio",
                          },
                          { label: "Sounds", done: pd.soundEffects.length > 0 },
                          { label: "Images", done: pd.imagePrompts.length > 0 },
                          {
                            label: "Video",
                            done: pd.videoConfig.renderStatus === "done",
                          },
                          {
                            label: "Social",
                            done: !!pd.socialMedia?.isConfigured,
                          },
                          {
                            label: "Anime",
                            done:
                              !!pd.animeConfig?.conversionStatus &&
                              pd.animeConfig.conversionStatus === "done",
                          },
                          {
                            label: "Wizard",
                            done: !!pd.wizardConfig?.isComplete,
                          },
                        ].map(({ label, done }) => (
                          <span
                            key={label}
                            className="px-2 py-0.5 rounded-full text-xs font-medium"
                            style={{
                              background: done
                                ? "oklch(0.72 0.28 330 / 0.15)"
                                : "oklch(0.2 0.02 265)",
                              color: done
                                ? "oklch(0.85 0.2 330)"
                                : "oklch(0.5 0.02 260)",
                            }}
                          >
                            {label}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Add New Card */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -3, scale: 1.01 }}
              onClick={() => setShowNewDialog(true)}
              className="rounded-2xl border border-dashed cursor-pointer flex flex-col items-center justify-center py-12 transition-all duration-300 group"
              style={{
                borderColor: "oklch(0.3 0.04 265)",
                background: "oklch(0.12 0.01 260 / 0.5)",
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: "oklch(0.72 0.28 330 / 0.1)",
                  border: "1px solid oklch(0.72 0.28 330 / 0.3)",
                }}
              >
                <Plus size={20} style={{ color: "oklch(0.72 0.28 330)" }} />
              </div>
              <span
                className="font-display font-semibold text-sm"
                style={{ color: "oklch(0.72 0.28 330)" }}
              >
                New Project
              </span>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* New Project Dialog */}
      <Dialog open={showNewDialog} onOpenChange={setShowNewDialog}>
        <DialogContent
          className="border"
          style={{
            background: "oklch(0.14 0.015 255)",
            borderColor: "oklch(0.28 0.04 265)",
          }}
        >
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              Create New Project
            </DialogTitle>
          </DialogHeader>
          <div className="py-2">
            <Input
              placeholder="Enter project name..."
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              className="text-base"
              style={{
                background: "oklch(0.18 0.02 265)",
                borderColor: "oklch(0.3 0.04 265)",
              }}
              autoFocus
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowNewDialog(false)}
              style={{ borderColor: "oklch(0.3 0.04 265)" }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreate}
              disabled={!newProjectName.trim()}
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.28 330), oklch(0.6 0.28 290))",
                color: "oklch(0.98 0 0)",
                border: "none",
              }}
            >
              <Plus size={16} className="mr-2" />
              Create Project
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm Dialog */}
      <Dialog
        open={!!deleteConfirmId}
        onOpenChange={(open) => !open && setDeleteConfirmId(null)}
      >
        <DialogContent
          style={{
            background: "oklch(0.14 0.015 255)",
            borderColor: "oklch(0.28 0.04 265)",
          }}
        >
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              Delete Project?
            </DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground text-sm py-2">
            This will permanently delete the project and all its settings. This
            cannot be undone.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}
            >
              <Trash2 size={14} className="mr-2" />
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 text-xs text-muted-foreground">
        © {new Date().getFullYear()}. Built with{" "}
        <span style={{ color: "oklch(0.72 0.28 330)" }}>♥</span> using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
          style={{ color: "oklch(0.65 0.2 308)" }}
        >
          caffeine.ai
        </a>
      </footer>

      {/* Help Center modal */}
      <HelpCenter isOpen={helpOpen} onClose={() => setHelpOpen(false)} />

      {/* Onboarding Tour */}
      <OnboardingTour
        isVisible={tourVisible}
        onComplete={() => {
          completeTour();
          setTourVisible(false);
        }}
        onSkip={() => {
          skipTour();
          setTourVisible(false);
        }}
      />
    </div>
  );
}
