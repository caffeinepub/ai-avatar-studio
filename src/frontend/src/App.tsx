import Dashboard from "@/components/Dashboard";
import ProjectEditor from "@/components/ProjectEditor";
import { Toaster } from "@/components/ui/sonner";
import { StudioProvider } from "@/context/StudioContext";
import { useState } from "react";

type View = { type: "dashboard" } | { type: "editor"; projectId: string };

export default function App() {
  const [view, setView] = useState<View>({ type: "dashboard" });

  return (
    <StudioProvider>
      {view.type === "dashboard" ? (
        <Dashboard
          onOpenProject={(id) => setView({ type: "editor", projectId: id })}
        />
      ) : (
        <ProjectEditor
          projectId={view.projectId}
          onBack={() => setView({ type: "dashboard" })}
        />
      )}
      <Toaster position="bottom-right" />
    </StudioProvider>
  );
}
