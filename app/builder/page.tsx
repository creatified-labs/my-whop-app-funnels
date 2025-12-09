"use client";

import { useState } from "react";
import Navigation from "@/components/Navigation";
import BuilderComponentsPanel from "@/components/BuilderComponentsPanel";
import BuilderSettingsPanel from "@/components/BuilderSettingsPanel";
import BuilderCanvasV2 from "@/components/BuilderCanvasV2";
import { useBuilderState } from "@/components/AppStateProvider";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

export default function BuilderPage() {
  const { blocks, selectedBlockId } = useBuilderState();
  const selectedBlock = blocks.find((block) => block.id === selectedBlockId) || null;
  const [activeTab, setActiveTab] = useState<"components" | "canvas" | "settings">(
    "canvas",
  );

  return (
    <div className="page-fade-in min-h-screen bg-[#050505] text-zinc-100">
      <Navigation />

      <DndProvider backend={HTML5Backend}>
			<main className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
				{/* Mobile tabs */}
				<div className="flex overflow-hidden rounded-full border border-[#2a2a2a] bg-[#111111] text-xs font-medium text-zinc-300 md:hidden">
					<button
						type="button"
						onClick={() => setActiveTab("components")}
						className={`flex-1 px-3 py-2.5 text-center transition-colors ${
							activeTab === "components"
								? "bg-[#1a1a1a] text-zinc-50"
								: "hover:bg-[#181818]"
						}`}
					>
						Components
					</button>
					<button
						type="button"
						onClick={() => setActiveTab("canvas")}
						className={`flex-1 px-3 py-2.5 text-center transition-colors ${
							activeTab === "canvas"
								? "bg-[#1a1a1a] text-zinc-50"
								: "hover:bg-[#181818]"
						}`}
					>
						Canvas
					</button>
					<button
						type="button"
						onClick={() => setActiveTab("settings")}
						className={`flex-1 px-3 py-2.5 text-center transition-colors ${
							activeTab === "settings"
								? "bg-[#1a1a1a] text-zinc-50"
								: "hover:bg-[#181818]"
						}`}
					>
						Settings
					</button>
				</div>

				{/* Desktop layout */}
				<div className="mt-4 hidden gap-4 md:flex">
					<BuilderComponentsPanel />
					<BuilderCanvasV2 />
					<BuilderSettingsPanel />
				</div>

				{/* Mobile layout: single active tab */}
				<div className="mt-4 space-y-4 md:hidden">
					{activeTab === "components" && <BuilderComponentsPanel />}
					{activeTab === "canvas" && <BuilderCanvasV2 />}
					{activeTab === "settings" && <BuilderSettingsPanel />}
				</div>
			</main>
      </DndProvider>
    </div>
  );
}
