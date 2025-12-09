import type { ReactNode } from "react";

interface DashboardTopBarProps {
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
}

export function DashboardTopBar({
  title,
  subtitle,
  rightSlot,
}: DashboardTopBarProps) {
  return (
    // Added 'pt-20' (padding-top) to account for the space the fixed Navbar takes up
    <div className="mb-8 flex flex-col gap-4 pt-20 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-sm font-normal text-zinc-400">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-1 text-xs text-zinc-500 max-w-2xl">
            {subtitle}
          </p>
        ) : null}
      </div>

      {rightSlot ? (
        <div className="flex items-center gap-2 sm:gap-3 justify-end">
          {rightSlot}
        </div>
      ) : null}
    </div>
  );
}
