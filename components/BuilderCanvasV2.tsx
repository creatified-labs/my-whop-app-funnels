"use client";

import { useState } from "react";
import { useDrop, type DropTargetMonitor } from "react-dnd";
import { useRouter } from "next/navigation";
import CanvasBlockRenderer, {
  CanvasBlockType,
} from "@/components/CanvasBlockRenderer";
import { useBuilderState, usePlanState, usePricingModalState } from "@/components/AppStateProvider";
import { DRAG_TYPE } from "@/components/BuilderComponentsPanel";
import { toast } from "sonner";

type DroppedItem = {
  id: CanvasBlockType;
  name: string;
};

export default function BuilderCanvasV2() {
  const router = useRouter();
	const [isSaving, setIsSaving] = useState(false);
	const [isPublishing, setIsPublishing] = useState(false);
  const {
    blocks,
    selectedBlockId,
    addBlock,
    moveBlock,
    removeBlock,
    selectBlock,
  } = useBuilderState();
	const { isFree } = usePlanState();
	const { openPricing } = usePricingModalState();

  const [{ isOver, canDrop }, dropRef] = useDrop<
    DroppedItem,
    void,
    { isOver: boolean; canDrop: boolean }
  >({
    accept: DRAG_TYPE,
    drop: (item: DroppedItem) => {
      if (isFree) {
        const limits: Partial<Record<CanvasBlockType, number>> = {
          video: 1,
          image: 2,
          button: 1,
        };
        const limit = limits[item.id];
        if (limit != null) {
          const currentCount = blocks.filter((b) => b.type === item.id).length;
          if (currentCount >= limit) {
            toast.error("Limit reached on Free plan", {
              description:
                "Upgrade to Pro to add more " +
                (item.id === "image"
                  ? "images."
                  : item.id === "video"
                  ? "videos."
                  : "buttons."),
            });
            openPricing();
            return;
          }
        }
      }

      addBlock(item.id, item.name);
    },
    collect: (monitor: DropTargetMonitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  });

  const showHighlight = isOver && canDrop;

	const handleSave = () => {
		if (isSaving) return;
		setIsSaving(true);
		setTimeout(() => {
			setIsSaving(false);
			toast.success("Layout saved", {
				description: "Your current builder layout has been saved locally.",
			});
		}, 700);
	};

	const handlePublish = () => {
		if (isPublishing) return;
		setIsPublishing(true);
		setTimeout(() => {
			setIsPublishing(false);
			toast.success("Published", {
				description: "Your funnel would now be live (demo state).",
			});
		}, 900);
	};

  return (
    <section className="flex h-full min-h-[600px] flex-1 flex-col rounded-2xl border border-[#2a2a2a] bg-[#111111] text-zinc-100">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-[#2a2a2a] px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center rounded-full border border-[#2a2a2a] bg-[#181818] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-transform transition-colors duration-200 hover:border-[#4c6fff] hover:text-white active:scale-95"
            onClick={() => router.push("/dashboard")}
          >
            ← Back
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center rounded-full border border-[#2a2a2a] bg-[#181818] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-transform transition-colors duration-200 hover:border-[#4c6fff] hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? "Saving..." : "💾 Save"}
          </button>

          <button
            type="button"
            onClick={handlePublish}
            disabled={isPublishing}
            className="inline-flex items-center rounded-full bg-[#4c6fff] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-transform transition-colors duration-200 hover:bg-[#3f58d6] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4c6fff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] disabled:cursor-not-allowed disabled:opacity-75"
          >
            {isPublishing ? "Publishing..." : "🚀 Publish"}
          </button>

          <button
            type="button"
            className="inline-flex items-center rounded-full border border-[#2a2a2a] bg-[#181818] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-[#4c6fff] hover:text-white"
          >
            👁️ Preview
          </button>
        </div>
      </div>

      {/* Canvas wrapper */}
      <div className="flex-1 overflow-auto bg-[#050505] p-4 sm:p-6">
        <div
          ref={(node) => {
            dropRef(node);
          }}
          className={`relative mx-auto flex min-h-[480px] max-w-4xl flex-col gap-3 rounded-2xl bg-white p-6 shadow-[0_0_0_1px_rgba(0,0,0,0.04)] transition-shadow ${
            showHighlight
              ? "shadow-[0_0_0_2px_rgba(76,111,255,0.6)]"
              : ""
          }`}
        >
          {blocks.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-zinc-500 transition-opacity">
              <div className="text-5xl">🎨</div>
              <div>
                <p className="text-sm font-medium text-zinc-700">
                  Drag components here to build
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  Start by dragging a header, text block, or button from the
                  left panel.
                </p>
              </div>
            </div>
          ) : (
            blocks.map((block) => (
              <CanvasBlockRenderer
                key={block.id}
                block={block}
                isSelected={block.id === selectedBlockId}
                onSelect={() => selectBlock(block.id)}
                onMoveUp={() => moveBlock(block.id, "up")}
                onMoveDown={() => moveBlock(block.id, "down")}
                onDelete={() => removeBlock(block.id)}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
