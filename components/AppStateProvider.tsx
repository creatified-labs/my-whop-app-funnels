"use client";

import React, { createContext, useContext, useState } from "react";
import type {
  CanvasBlockModel,
  CanvasBlockType,
} from "@/components/CanvasBlockRenderer";
import { createDefaultBlock } from "@/components/CanvasBlockRenderer";

type PlanId = "free" | "pro" | "lifetime";

type LandingPageStatus = "published" | "draft";

type LandingPage = {
  id: string;
  name: string;
  visits: number;
  status: LandingPageStatus;
  lastPublished: string;
  url: string;
};

type BuilderDirection = "up" | "down";

type BuilderState = {
  blocks: CanvasBlockModel[];
  selectedBlockId: string | null;
  nextBlockId: number;
};

type BuilderActions = {
  addBlock: (type: CanvasBlockType, name: string) => void;
  moveBlock: (id: string, direction: BuilderDirection) => void;
  removeBlock: (id: string) => void;
  selectBlock: (id: string | null) => void;
  updateBlock: (id: string, updater: (block: CanvasBlockModel) => CanvasBlockModel) => void;
  clear: () => void;
};

type AppState = {
  pages: LandingPage[];
  setPages: React.Dispatch<React.SetStateAction<LandingPage[]>>;
  plan: PlanId;
  setPlan: (plan: PlanId) => void;
  pricingOpen: boolean;
  openPricing: () => void;
  closePricing: () => void;
  builder: BuilderState & BuilderActions;
};

const AppStateContext = createContext<AppState | undefined>(undefined);

const initialPages: LandingPage[] = [
  {
    id: "course-launch",
    name: "Course Launch Funnel",
    visits: 842,
    status: "published",
    lastPublished: "2 days ago",
    url: "https://example.com/course-launch",
  },
  {
    id: "coaching-call",
    name: "Coaching Call Booking",
    visits: 324,
    status: "published",
    lastPublished: "5 days ago",
    url: "https://example.com/coaching-call",
  },
  {
    id: "black-friday",
    name: "Black Friday Sale",
    visits: 81,
    status: "draft",
    lastPublished: "Not published",
    url: "https://example.com/black-friday",
  },
  {
    id: "free-guide",
    name: "Free Guide Download",
    visits: 156,
    status: "published",
    lastPublished: "1 week ago",
    url: "https://example.com/free-guide",
  },
];

export function AppStateProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [pages, setPages] = useState<LandingPage[]>(initialPages);
  const [plan, setPlanInternal] = useState<PlanId>("free");
  const [pricingOpen, setPricingOpen] = useState(false);
  const [builderState, setBuilderState] = useState<BuilderState>({
    blocks: [],
    selectedBlockId: null,
    nextBlockId: 1,
  });

  const addBlock: BuilderActions["addBlock"] = (type, name) => {
    setBuilderState((prev) => {
      const id = `${type}-${prev.nextBlockId}`;
      return {
        ...prev,
        nextBlockId: prev.nextBlockId + 1,
        blocks: [...prev.blocks, createDefaultBlock(type, id, name)],
      };
    });
  };

  const moveBlock: BuilderActions["moveBlock"] = (id, direction) => {
    setBuilderState((prev) => {
      const index = prev.blocks.findIndex((b) => b.id === id);
      if (index === -1) return prev;

      const newIndex = direction === "up" ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= prev.blocks.length) return prev;

      const nextBlocks = [...prev.blocks];
      const [moved] = nextBlocks.splice(index, 1);
      nextBlocks.splice(newIndex, 0, moved);

      return {
        ...prev,
        blocks: nextBlocks,
      };
    });
  };

  const removeBlock: BuilderActions["removeBlock"] = (id) => {
    setBuilderState((prev) => ({
      ...prev,
      blocks: prev.blocks.filter((b) => b.id !== id),
      selectedBlockId: prev.selectedBlockId === id ? null : prev.selectedBlockId,
    }));
  };

  const selectBlock: BuilderActions["selectBlock"] = (id) => {
    setBuilderState((prev) => ({
      ...prev,
      selectedBlockId: id,
    }));
  };

  const updateBlock: BuilderActions["updateBlock"] = (id, updater) => {
    setBuilderState((prev) => ({
      ...prev,
      blocks: prev.blocks.map((block) => (block.id === id ? updater(block) : block)),
    }));
  };

  const clear: BuilderActions["clear"] = () => {
    setBuilderState({ blocks: [], selectedBlockId: null, nextBlockId: 1 });
  };

  const value: AppState = {
    pages,
    setPages,
    plan,
    setPlan: setPlanInternal,
    pricingOpen,
    openPricing: () => setPricingOpen(true),
    closePricing: () => setPricingOpen(false),
    builder: {
      blocks: builderState.blocks,
      selectedBlockId: builderState.selectedBlockId,
      nextBlockId: builderState.nextBlockId,
      addBlock,
      moveBlock,
      removeBlock,
      selectBlock,
      updateBlock,
      clear,
    },
  };

  return (
    <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used within an AppStateProvider");
  }
  return context;
}

export function usePagesState() {
  const { pages, setPages } = useAppState();

  const addPage = (page: LandingPage) => {
    setPages((prev) => [...prev, page]);
  };

  const updatePage = (
    id: string,
    updater: (page: LandingPage) => LandingPage,
  ) => {
    setPages((prev) => prev.map((page) => (page.id === id ? updater(page) : page)));
  };

  const removePage = (id: string) => {
    setPages((prev) => prev.filter((page) => page.id !== id));
  };

  return { pages, addPage, updatePage, removePage };
}

export function usePlanState() {
  const { plan, setPlan } = useAppState();

  const isFree = plan === "free";
  const isPro = plan === "pro";
  const isLifetime = plan === "lifetime";

  return { plan, setPlan, isFree, isPro, isLifetime };
}

export function usePricingModalState() {
  const { pricingOpen, openPricing, closePricing } = useAppState();
  return { pricingOpen, openPricing, closePricing };
}

export function useBuilderState() {
  const { builder } = useAppState();
  return builder;
}
