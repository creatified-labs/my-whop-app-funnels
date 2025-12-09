"use client";

import React from "react";
import { useBuilderState } from "@/components/AppStateProvider";
import type {
  BannerBlockSettings,
  ButtonBlockSettings,
  CanvasBlockModel,
  CountdownBlockSettings,
  HeaderBlockSettings,
  ImageBlockSettings,
  TextBlockSettings,
  VideoBlockSettings,
} from "@/components/CanvasBlockRenderer";

type BuilderSettingsPanelProps = {};

function isLikelyValidUrl(value: string) {
	if (!value) return true;
	try {
		const url = new URL(value);
		return url.protocol === "http:" || url.protocol === "https:";
	} catch {
		return false;
	}
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
      {children}
    </p>
  );
}

function TextField({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-[#2a2a2a] bg-[#141414] px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#4c6fff] focus:ring-offset-0"
    />
  );
}

function RangeField({
  value,
  onChange,
  min = 12,
  max = 64,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full accent-[#4c6fff]"
    />
  );
}

function ColorField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <input
      type="color"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-8 w-10 cursor-pointer rounded border border-[#2a2a2a] bg-[#141414] p-1"
    />
  );
}

function UrlField({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <input
      type="url"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-[#2a2a2a] bg-[#141414] px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#4c6fff] focus:ring-offset-0"
    />
  );
}

function DateTimeField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <input
      type="datetime-local"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-[#2a2a2a] bg-[#141414] px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#4c6fff] focus:ring-offset-0"
    />
  );
}

function SelectField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <select
      className="w-full rounded-lg border border-[#2a2a2a] bg-[#141414] px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#4c6fff] focus:ring-offset-0"
    >
      <option value="youtube" selected={value === "youtube"}>
        YouTube
      </option>
      <option value="loom" selected={value === "loom"}>
        Loom
      </option>
      <option value="vimeo" selected={value === "vimeo"}>
        Vimeo
      </option>
    </select>
  );
}

function HeaderSettings({
  settings,
  onChange,
}: {
  settings: HeaderBlockSettings;
  onChange: (settings: HeaderBlockSettings) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <SectionLabel>Text</SectionLabel>
        <TextField
          value={settings.text}
          onChange={(text) => onChange({ ...settings, text })}
          placeholder="Main heading text"
        />
      </div>
      <div>
        <SectionLabel>Font size</SectionLabel>
        <RangeField
          value={settings.fontSize}
          onChange={(fontSize) => onChange({ ...settings, fontSize })}
          min={16}
          max={64}
        />
      </div>
      <div>
        <SectionLabel>Color</SectionLabel>
        <ColorField
          value={settings.color}
          onChange={(color) => onChange({ ...settings, color })}
        />
      </div>
    </div>
  );
}

function ImageSettings({
  settings,
  onChange,
}: {
  settings: ImageBlockSettings;
  onChange: (settings: ImageBlockSettings) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <SectionLabel>Image URL</SectionLabel>
        <UrlField
          value={settings.url}
          onChange={(url) => onChange({ ...settings, url })}
          placeholder="https://..."
        />
        {!isLikelyValidUrl(settings.url) && (
          <p className="mt-1 text-[10px] text-red-400">
            Enter a valid image URL starting with http:// or https://
          </p>
        )}
      </div>
      <div>
        <SectionLabel>Height</SectionLabel>
        <RangeField
          value={settings.height}
          onChange={(height) => onChange({ ...settings, height })}
          min={120}
          max={600}
        />
      </div>
    </div>
  );
}

function VideoSettings({
  settings,
  onChange,
}: {
  settings: VideoBlockSettings;
  onChange: (settings: VideoBlockSettings) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <SectionLabel>Platform</SectionLabel>
        <SelectField
          value={settings.platform}
          onChange={(platform) =>
            onChange({
              ...settings,
              platform: platform as VideoBlockSettings["platform"],
            })
          }
        />
      </div>
      <div>
        <SectionLabel>Video URL</SectionLabel>
        <UrlField
          value={settings.url}
          onChange={(url) => onChange({ ...settings, url })}
          placeholder="https://..."
        />
        {!isLikelyValidUrl(settings.url) && (
          <p className="mt-1 text-[10px] text-red-400">
            Enter a valid video URL starting with http:// or https://
          </p>
        )}
      </div>
    </div>
  );
}

function ButtonSettings({
  settings,
  onChange,
}: {
  settings: ButtonBlockSettings;
  onChange: (settings: ButtonBlockSettings) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <SectionLabel>Label</SectionLabel>
        <TextField
          value={settings.label}
          onChange={(label) => onChange({ ...settings, label })}
          placeholder="Button text"
        />
      </div>
      <div>
        <SectionLabel>Link URL</SectionLabel>
        <UrlField
          value={settings.url}
          onChange={(url) => onChange({ ...settings, url })}
          placeholder="https://..."
        />
        {!isLikelyValidUrl(settings.url) && (
          <p className="mt-1 text-[10px] text-red-400">
            Enter a valid link URL starting with http:// or https://
          </p>
        )}
      </div>
      <div>
        <SectionLabel>Color</SectionLabel>
        <ColorField
          value={settings.color}
          onChange={(color) => onChange({ ...settings, color })}
        />
      </div>
    </div>
  );
}

function BannerSettings({
	settings,
	onChange,
}: {
	settings: BannerBlockSettings;
	onChange: (settings: BannerBlockSettings) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <SectionLabel>Text</SectionLabel>
        <TextField
          value={settings.text}
          onChange={(text) => onChange({ ...settings, text })}
          placeholder="Banner text"
        />
      </div>
      <div>
        <SectionLabel>Subtext</SectionLabel>
        <TextField
          value={settings.subtext}
          onChange={(subtext) => onChange({ ...settings, subtext })}
          placeholder="Supporting copy"
        />
      </div>
    </div>
  );
}

function CountdownSettings({
  settings,
  onChange,
}: {
  settings: CountdownBlockSettings;
  onChange: (settings: CountdownBlockSettings) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <SectionLabel>End date & time</SectionLabel>
        <DateTimeField
          value={settings.endDate}
          onChange={(endDate) => onChange({ ...settings, endDate })}
        />
      </div>
    </div>
  );
}

function TextLikeSettings({
  settings,
  onChange,
  placeholder,
}: {
  settings: HeaderBlockSettings | TextBlockSettings;
  onChange: (settings: HeaderBlockSettings | TextBlockSettings) => void;
  placeholder: string;
}) {
  return (
    <div className="space-y-4">
      <div>
        <SectionLabel>Text</SectionLabel>
        <TextField
          value={settings.text}
          onChange={(text) => onChange({ ...settings, text })}
          placeholder={placeholder}
        />
      </div>
    </div>
  );
}

export default function BuilderSettingsPanel({}: BuilderSettingsPanelProps) {
  const { blocks, selectedBlockId, updateBlock } = useBuilderState();
  const selectedBlock =
    blocks.find((block: CanvasBlockModel) => block.id === selectedBlockId) ||
    null;
  const selectedType = selectedBlock?.type;
  const title = selectedBlock?.name ||
    (selectedType
      ? selectedType.replace("-", " ").replace(/^./, (c) => c.toUpperCase())
      : "");

  let content: React.ReactNode = null;

  if (selectedBlock) {
    switch (selectedBlock.type) {
      case "header":
        content = (
          <HeaderSettings
            settings={selectedBlock.settings}
            onChange={(settings) =>
              updateBlock(selectedBlock.id, (block) =>
                block.type === "header" ? { ...block, settings } : block,
              )
            }
          />
        );
        break;
      case "subheader":
        content = (
          <TextLikeSettings
            settings={selectedBlock.settings}
            onChange={(settings) =>
              updateBlock(selectedBlock.id, (block) =>
                block.type === "subheader" ? { ...block, settings } : block,
              )
            }
            placeholder="Subheading text"
          />
        );
        break;
      case "text-block":
        content = (
          <TextLikeSettings
            settings={selectedBlock.settings}
            onChange={(settings) =>
              updateBlock(selectedBlock.id, (block) =>
                block.type === "text-block" ? { ...block, settings } : block,
              )
            }
            placeholder="Paragraph text"
          />
        );
        break;
      case "image":
        content = (
          <ImageSettings
            settings={selectedBlock.settings}
            onChange={(settings) =>
              updateBlock(selectedBlock.id, (block) =>
                block.type === "image" ? { ...block, settings } : block,
              )
            }
          />
        );
        break;
      case "video":
        content = (
          <VideoSettings
            settings={selectedBlock.settings}
            onChange={(settings) =>
              updateBlock(selectedBlock.id, (block) =>
                block.type === "video" ? { ...block, settings } : block,
              )
            }
          />
        );
        break;
      case "button":
        content = (
          <ButtonSettings
            settings={selectedBlock.settings}
            onChange={(settings) =>
              updateBlock(selectedBlock.id, (block) =>
                block.type === "button" ? { ...block, settings } : block,
              )
            }
          />
        );
        break;
      case "banner":
        content = (
          <BannerSettings
            settings={selectedBlock.settings}
            onChange={(settings) =>
              updateBlock(selectedBlock.id, (block) =>
                block.type === "banner" ? { ...block, settings } : block,
              )
            }
          />
        );
        break;
      case "countdown":
        content = (
          <CountdownSettings
            settings={selectedBlock.settings}
            onChange={(settings) =>
              updateBlock(selectedBlock.id, (block) =>
                block.type === "countdown" ? { ...block, settings } : block,
              )
            }
          />
        );
        break;
      default:
        content = null;
    }
  }

  return (
    <aside className="flex h-full w-[320px] flex-col rounded-2xl border border-[#2a2a2a] bg-[#1a1a1a] p-4 text-zinc-100">
      <div className="mb-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
          Settings
        </p>
        {selectedBlock ? (
          <p className="mt-1 text-sm font-medium text-zinc-100">{title}</p>
        ) : (
          <p className="mt-1 text-sm font-medium text-zinc-400">
            Select a component
          </p>
        )}
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto pr-1 text-xs">
        {selectedType ? (
          content
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-zinc-500">
            <span className="text-2xl">⚙️</span>
            <p className="text-xs">Choose a block on the canvas to edit its settings.</p>
          </div>
        )}
      </div>
    </aside>
  );
}
