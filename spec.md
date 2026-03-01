# AI Avatar Studio

## Current State

The app is a full-featured AI Avatar Video Studio with 10 editor tabs:
Avatar, Voice, Background, Sounds, Images, Video, Social, Anime, Wizard, Creator.
Plus an AI Assistant floating chat panel and a Dashboard with project cards.

Known bugs from prior audit:
- ImageGenerator stale closure for status updates
- Dashboard getCompletedSections double-counts soundEffects
- AIAvatarCreator local cfg not auto-synced to context
- Wizard duplicate layoutId="selectedCheck" per step
- VoiceStudio stop button doesn't fully reset
- ProjectEditor sidebar cuts off on small screens
- Range input thumb CSS missing
- AI Assistant suggestion chips for VFX/anime/wizard not handled
- Download Video button non-functional

## Requested Changes (Diff)

### Add

**Help & Tutorials System (new HelpCenter component)**
- A "?" help button in the ProjectEditor top bar (next to Render button)
- A full-screen HelpCenter modal/overlay that includes:
  - "Getting Started" guide (step-by-step walkthrough cards)
  - Per-tab tutorial cards — one for each of the 10 tabs explaining what it does and how to use it
  - "Demo Videos" section — 10 animated demo video cards (one per tab), each showing an embedded autoplay muted looping SVG animation that simulates a screen recording of using that feature
  - "AI Assistant Guide" — shows example commands users can type
  - "Quick Tips" section — power-user shortcuts and workflow tips
  - Search functionality to find help topics
  - Keyboard shortcut: press "?" to open help

**Onboarding Tour (new OnboardingTour component)**
- First-time users (no prior projects) see an auto-launched welcome tooltip tour
- 5-step guided tour: Dashboard → New Project → Editor overview → AI Assistant → Wizard tab
- Each step highlights the relevant UI element with a spotlight ring and tooltip
- Skip / Next / Previous controls
- Stores completion state in localStorage so it only runs once

**Tutorial Tab in ProjectEditor sidebar**
- New tab id "help" with a HelpBook icon
- Opens inline help content for whichever tab is currently active

**Demo video placeholders**
- Each demo video card shows a CSS/SVG animated preview that simulates a workflow (e.g. Avatar tab demo shows avatar customization animation, Voice tab shows waveform animation, etc.)
- Play button overlay that starts the animation loop
- Title, duration badge, and difficulty badge (Beginner/Intermediate)

### Modify

- ProjectEditor: add Help button to top bar, keyboard listener for "?"
- Dashboard: add "How to Use" link in hero area
- Fix all previously identified bugs (stale closure, double-count, layoutId, stop button, sidebar scroll)
- AIAssistant: add VFX toggle, anime style, wizard trigger, social niche command handlers
- VoiceStudio: estimated duration from word count
- VideoComposer: simulated download toast flow
- Social calendar: Schedule button per row

### Remove
- `void newId` suppression in ImageGenerator

## Implementation Plan

1. Create `HelpCenter.tsx` — full-screen overlay with search, Getting Started, per-tab tutorials, Demo Videos section (animated SVG demos), AI Assistant guide, Quick Tips
2. Create `OnboardingTour.tsx` — spotlight tour with 5 steps, localStorage persistence
3. Update `ProjectEditor.tsx` — add Help button to top bar, "?" keyboard shortcut, add tutorial tab
4. Update `Dashboard.tsx` — add "How to Use" / "Watch Tutorial" button in hero
5. Fix all bugs: ImageGenerator stale closure, Dashboard double-count, AIAvatarCreator auto-save, Wizard layoutId, VoiceStudio stop, sidebar scroll
6. Enhance AIAssistant command parser with VFX/anime/wizard/social handlers
7. Enhance VoiceStudio estimated duration
8. Enhance VideoComposer download simulation
9. Enhance Social calendar Schedule button
10. Add range input CSS thumb fix
