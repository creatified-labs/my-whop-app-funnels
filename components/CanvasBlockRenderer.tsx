import React from "react";

export type CanvasBlockType =
  | "header"
  | "subheader"
  | "text-block"
  | "image"
  | "video"
  | "button"
  | "banner"
  | "countdown";

export type HeaderBlockSettings = {
  text: string;
  fontSize: number;
  color: string;
};

export type TextBlockSettings = {
  text: string;
  fontSize: number;
  color: string;
};

export type ImageBlockSettings = {
  url: string;
  height: number;
  alt: string;
};

export type VideoBlockSettings = {
  platform: "youtube" | "loom" | "vimeo";
  url: string;
};

export type ButtonBlockSettings = {
  label: string;
  url: string;
  color: string;
};

export type BannerBlockSettings = {
  text: string;
  subtext: string;
};

export type CountdownBlockSettings = {
  endDate: string; // ISO or empty
};

export type CanvasBlockModel =
  | {
      id: string;
      type: "header";
      name: string;
      settings: HeaderBlockSettings;
    }
  | {
      id: string;
      type: "subheader";
      name: string;
      settings: HeaderBlockSettings;
    }
  | {
      id: string;
      type: "text-block";
      name: string;
      settings: TextBlockSettings;
    }
  | {
      id: string;
      type: "image";
      name: string;
      settings: ImageBlockSettings;
    }
  | {
      id: string;
      type: "video";
      name: string;
      settings: VideoBlockSettings;
    }
  | {
      id: string;
      type: "button";
      name: string;
      settings: ButtonBlockSettings;
    }
  | {
      id: string;
      type: "banner";
      name: string;
      settings: BannerBlockSettings;
    }
  | {
      id: string;
      type: "countdown";
      name: string;
      settings: CountdownBlockSettings;
    };

type CanvasBlockRendererProps = {
  block: CanvasBlockModel;
  isSelected: boolean;
  onSelect: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDelete: () => void;
};

function HeaderBlock({ settings }: { settings: HeaderBlockSettings }) {
  return (
    <h1
      className="outline-none leading-tight font-bold"
      style={{ fontSize: settings.fontSize, color: settings.color }}
    >
      {settings.text}
    </h1>
  );
}

function SubheaderBlock({ settings }: { settings: HeaderBlockSettings }) {
  return (
    <h2
      className="outline-none leading-snug font-semibold"
      style={{ fontSize: settings.fontSize, color: settings.color }}
    >
      {settings.text}
    </h2>
  );
}

function TextBlock({ settings }: { settings: TextBlockSettings }) {
  return (
    <p
      className="outline-none leading-relaxed"
      style={{ fontSize: settings.fontSize, color: settings.color }}
    >
      {settings.text}
    </p>
  );
}

function ImageBlock({ settings }: { settings: ImageBlockSettings }) {
  if (settings.url) {
    return (
      <div className="flex items-center justify-center overflow-hidden rounded-2xl bg-black/5">
        <img
          src={settings.url}
          alt={settings.alt || "Landing page image"}
          style={{ height: settings.height, width: "100%", objectFit: "cover" }}
        />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#4f46e5] via-[#ec4899] to-[#f97316] text-white" style={{ height: settings.height }}>
      <div className="rounded-md bg-black/25 px-4 py-2 text-sm">
        Image placeholder – add an image URL in settings
      </div>
    </div>
  );
}

function VideoBlock({ settings }: { settings: VideoBlockSettings }) {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-[#111827]">
      <div className="aspect-video flex items-center justify-center">
        <button
          type="button"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white shadow-lg backdrop-blur hover:bg-white/20"
        >
          <span className="ml-0.5 text-lg">▶</span>
        </button>
      </div>
      <div className="border-t border-white/10 bg-black/30 px-4 py-2 text-xs text-zinc-200">
        <span className="font-medium capitalize">{settings.platform}</span>
        {settings.url && (
          <span className="ml-2 break-all text-zinc-400">{settings.url}</span>
        )}
        {!settings.url && (
          <span className="ml-2 text-zinc-500">
            Paste a YouTube, Loom, or Vimeo URL in settings
          </span>
        )}
      </div>
    </div>
  );
}

function ButtonBlock({ settings }: { settings: ButtonBlockSettings }) {
  return (
    <div className="flex justify-start">
      <button
        type="button"
        className="rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        style={{ backgroundColor: settings.color }}
      >
        {settings.label}
      </button>
    </div>
  );
}

function BannerBlock({ settings }: { settings: BannerBlockSettings }) {
  return (
    <div className="rounded-2xl bg-gradient-to-r from-[#f093fb] to-[#f5576c] px-5 py-3 text-white shadow-sm">
      <div className="text-sm font-semibold">{settings.text}</div>
      <div className="text-xs text-white/90">{settings.subtext}</div>
    </div>
  );
}

function CountdownBlock({ settings }: { settings: CountdownBlockSettings }) {
  return (
    <div className="inline-flex flex-col gap-2 rounded-2xl bg-[#f9fafb] px-4 py-3 text-[#111827]">
      <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#6b7280]">
        Offer ends in
      </span>
      <div className="grid grid-flow-col gap-2 text-center">
        {["Hours", "Minutes", "Seconds"].map((label) => (
          <div
            key={label}
            className="flex flex-col items-center justify-center rounded-xl border border-[#e5e7eb] bg-white px-3 py-2"
          >
            <span className="text-lg font-semibold leading-none">00</span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#6b7280]">
              {label}
            </span>
          </div>
        ))}
      </div>
      {settings.endDate && (
        <p className="mt-2 text-[11px] text-[#6b7280]">
          Ends at: {settings.endDate}
        </p>
      )}
    </div>
  );
}

export function createDefaultBlock(
  type: CanvasBlockType,
  id: string,
  name: string,
): CanvasBlockModel {
  switch (type) {
    case "header":
      return {
        id,
        type,
        name,
        settings: {
          text: "Your main headline goes here",
          fontSize: 42,
          color: "#1f2937",
        },
      };
    case "subheader":
      return {
        id,
        type,
        name,
        settings: {
          text: "A clear supporting subheading that explains the value",
          fontSize: 24,
          color: "#374151",
        },
      };
    case "text-block":
      return {
        id,
        type,
        name,
        settings: {
          text:
            "Use this text block to describe your offer, explain benefits, or tell a short story.",
          fontSize: 16,
          color: "#4b5563",
        },
      };
    case "image":
      return {
        id,
        type,
        name,
        settings: {
          url: "",
          height: 300,
          alt: "",
        },
      };
    case "video":
      return {
        id,
        type,
        name,
        settings: {
          platform: "youtube",
          url: "",
        },
      };
    case "button":
      return {
        id,
        type,
        name,
        settings: {
          label: "Get started",
          url: "#",
          color: "#4c6fff",
        },
      };
    case "banner":
      return {
        id,
        type,
        name,
        settings: {
          text: "Limited-time offer – enroll today and lock in founder pricing.",
          subtext:
            "Add urgency, bonuses, or discounts here to drive conversions.",
        },
      };
    case "countdown":
      return {
        id,
        type,
        name,
        settings: {
          endDate: "",
        },
      };
    default:
      // Fallback should not happen, but keep type safety
      return {
        id,
        type: "text-block",
        name,
        settings: {
          text: "",
          fontSize: 16,
          color: "#4b5563",
        },
      };
  }
}

export default function CanvasBlockRenderer({
  block,
  isSelected,
  onSelect,
  onMoveUp,
  onMoveDown,
  onDelete,
}: CanvasBlockRendererProps) {
  const content = (() => {
    switch (block.type) {
      case "header":
        return <HeaderBlock settings={block.settings} />;
      case "subheader":
        return <SubheaderBlock settings={block.settings} />;
      case "text-block":
        return <TextBlock settings={block.settings} />;
      case "image":
        return <ImageBlock settings={block.settings} />;
      case "video":
        return <VideoBlock settings={block.settings} />;
      case "button":
        return <ButtonBlock settings={block.settings} />;
      case "banner":
        return <BannerBlock settings={block.settings} />;
      case "countdown":
        return <CountdownBlock settings={block.settings} />;
      default:
        return null;
    }
  })();

  return (
    <div
      className="group relative"
      onClick={onSelect}
    >
      <div
        className={`cursor-pointer rounded-xl border bg-white p-5 text-left text-sm transition-shadow ${
          isSelected
            ? "border-[#4c6fff] shadow-[0_0_0_1px_rgba(76,111,255,0.35)]"
            : "border-zinc-200 hover:border-zinc-300 hover:shadow-sm"
        }`}
      >
        {content}
      </div>

      {/* Hover controls */}
      <div className="pointer-events-none absolute right-2 top-2 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        <button
          type="button"
          className="pointer-events-auto rounded-full border border-zinc-200 bg-white px-1.5 py-0.5 text-[10px] text-zinc-600 hover:bg-zinc-50"
          onClick={(e) => {
            e.stopPropagation();
            onMoveUp();
          }}
        >
          ↑
        </button>
        <button
          type="button"
          className="pointer-events-auto rounded-full border border-zinc-200 bg-white px-1.5 py-0.5 text-[10px] text-zinc-600 hover:bg-zinc-50"
          onClick={(e) => {
            e.stopPropagation();
            onMoveDown();
          }}
        >
          ↓
        </button>
        <button
          type="button"
          className="pointer-events-auto rounded-full border border-red-200 bg-white px-1.5 py-0.5 text-[10px] text-red-500 hover:bg-red-50"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          ×
        </button>
      </div>
    </div>
  );
}
