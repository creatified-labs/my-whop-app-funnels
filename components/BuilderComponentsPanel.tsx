"use client";

import { useDrag } from "react-dnd";

export const DRAG_TYPE = "BUILDER_COMPONENT";

type BuilderComponent = {
  id: string;
  icon: string;
  name: string;
  description: string;
  usageWarning?: string;
};

const COMPONENTS: BuilderComponent[] = [
  {
    id: "header",
    icon: "📝",
    name: "Header",
    description: "Main heading",
  },
  {
    id: "subheader",
    icon: "📄",
    name: "Subheader",
    description: "Secondary heading",
  },
  {
    id: "text-block",
    icon: "📋",
    name: "Text Block",
    description: "Paragraph text",
  },
  {
    id: "image",
    icon: "🖼️",
    name: "Image",
    description: "Upload image",
    usageWarning: "⚠️ Free: 2/2 used",
  },
  {
    id: "video",
    icon: "🎥",
    name: "Video",
    description: "Embed video",
    usageWarning: "⚠️ Free: 1/1 used",
  },
  {
    id: "button",
    icon: "🎯",
    name: "Button",
    description: "Call-to-action",
    usageWarning: "⚠️ Free: 1/1 used",
  },
  {
    id: "banner",
    icon: "🎉",
    name: "Banner",
    description: "Promo banner",
  },
  {
    id: "countdown",
    icon: "⏰",
    name: "Countdown",
    description: "Timer",
  },
];

type BuilderComponentCardProps = {
  component: BuilderComponent;
};

function BuilderComponentCard({ component }: BuilderComponentCardProps) {
  const [{ isDragging }, dragRef] = useDrag(
    () => ({
      type: DRAG_TYPE,
      item: { id: component.id, name: component.name },
      collect: (monitor: any) => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [component.id, component.name]
  );

  return (
    <button
      ref={(node) => {
        dragRef(node);
      }}
      type="button"
      className="flex w-full cursor-move items-start gap-3 rounded-xl border border-[#2a2a2a] bg-[#1f1f1f] p-3 text-left transition-colors transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#4c6fff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4c6fff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1a1a]"
      style={{ opacity: isDragging ? 0.55 : 1, transform: isDragging ? "scale(0.97)" : "scale(1)" }}
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#262626] text-lg">
        <span>{component.icon}</span>
      </div>

      <div className="flex flex-1 flex-col">
        <span className="text-sm font-medium text-zinc-100">
          {component.name}
        </span>
        <span className="text-xs text-zinc-400">{component.description}</span>
        {component.usageWarning && (
          <span className="mt-1 inline-flex items-center rounded-full border border-amber-500/40 bg-[rgba(234,179,8,0.15)] px-2 py-0.5 text-[10px] font-medium text-amber-300">
            {component.usageWarning}
          </span>
        )}
      </div>
    </button>
  );
}

export default function BuilderComponentsPanel() {
  return (
    <aside className="flex h-full w-[280px] flex-col gap-3 rounded-2xl border border-[#2a2a2a] bg-[#1a1a1a] p-4 text-zinc-100">
      <div className="mb-1">
        <h2 className="text-sm font-semibold tracking-tight">Components</h2>
        <p className="mt-1 text-xs text-zinc-500">
          Drag components onto your page canvas.
        </p>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto pr-1">
        {COMPONENTS.map((component) => (
          <BuilderComponentCard key={component.id} component={component} />
        ))}
      </div>
    </aside>
  );
}
