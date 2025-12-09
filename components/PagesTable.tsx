"use client";

import { useState } from "react";
import { toast } from "sonner";

const pages = [
  {
    id: 1,
    name: "Course Launch Funnel",
    visits: 842,
    status: "published" as const,
    lastPublished: "2 days ago",
    createdBy: {
      name: "You",
      initials: "YO",
      color: "bg-[rgba(34,197,94,0.15)] text-emerald-300", // green hint
    },
    icon: "📚",
    iconBg: "bg-[rgba(59,130,246,0.15)]", // blue
    slug: "course-launch",
  },
  {
    id: 2,
    name: "Coaching Call Booking",
    visits: 324,
    status: "published" as const,
    lastPublished: "5 days ago",
    createdBy: {
      name: "You",
      initials: "YO",
      color: "bg-[rgba(34,197,94,0.15)] text-emerald-300",
    },
    icon: "📅",
    iconBg: "bg-[rgba(147,51,234,0.15)]", // purple
    slug: "coaching-call",
  },
  {
    id: 3,
    name: "Black Friday Sale",
    visits: 81,
    status: "draft" as const,
    lastPublished: "Not published",
    createdBy: {
      name: "You",
      initials: "YO",
      color: "bg-[rgba(59,130,246,0.15)] text-sky-300", // blue hint
    },
    icon: "🛍️",
    iconBg: "bg-[rgba(249,115,22,0.15)]", // orange
    slug: "black-friday",
  },
  {
    id: 4,
    name: "Free Guide Download",
    visits: 156,
    status: "published" as const,
    lastPublished: "1 week ago",
    createdBy: {
      name: "You",
      initials: "YO",
      color: "bg-[rgba(34,197,94,0.15)] text-emerald-300",
    },
    icon: "📥",
    iconBg: "bg-[rgba(236,72,153,0.15)]", // pink
    slug: "free-guide",
  },
];

function StatusBadge({ status }: { status: "published" | "draft" }) {
  const isPublished = status === "published";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${{
        published:
          "bg-[rgba(34,197,94,0.15)] text-emerald-300 border border-emerald-500/20",
        draft:
          "bg-[rgba(76,111,255,0.15)] text-[#4c6fff] border border-[#4c6fff]/30",
      }[status]}`}
    >
      {isPublished ? "Published" : "Draft"}
    </span>
  );
}

export default function PagesTable() {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const baseUrl = "https://funnelflow.app";

  const handleCopy = async (slug: string, id: number) => {
    const url = `${baseUrl}/${slug}`;
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setCopiedId(id);
        toast.success("Link copied to clipboard", {
          description: url,
        });
        setTimeout(() => {
          setCopiedId((current) => (current === id ? null : current));
        }, 1500);
      }
    } catch {
      toast.error("Unable to copy link. Please try again.");
    }
  };

  return (
    <section className="mt-10">
      <div className="overflow-x-auto rounded-2xl border border-[#2a2a2a] bg-[#111111]">
        <table className="min-w-[640px] text-sm sm:min-w-full">
          <thead className="bg-[#151515] text-xs font-medium uppercase tracking-wide text-zinc-400">
            <tr>
              <th scope="col" className="px-4 py-3 text-left">
                Page
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Visits
              </th>
              <th scope="col" className="px-4 py-3 text-left">
                Status
              </th>
              <th scope="col" className="px-4 py-3 text-left">
                Created by
              </th>
              <th scope="col" className="px-4 py-3 text-left">
                Last published
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2a2a2a]">
            {pages.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-6 text-center text-sm text-zinc-400"
                >
                  <span>No landing pages yet. </span>
                  <span className="text-zinc-200">
                    Create your first funnel from the builder.
                  </span>
                </td>
              </tr>
            )}
            {pages.map((page) => (
              <tr
                key={page.id}
                className="transition-colors hover:bg-[#1a1a1a]"
              >
                <td className="px-4 py-3 align-middle">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl text-lg ${page.iconBg}`}
                    >
                      <span>{page.icon}</span>
                    </div>
                    <div className="flex max-w-[200px] flex-col">
                      <span className="truncate text-sm font-medium text-zinc-100">
                        {page.name}
                      </span>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3 text-right align-middle text-zinc-200">
                  {page.visits.toLocaleString()}
                </td>

                <td className="px-4 py-3 align-middle">
                  <StatusBadge status={page.status} />
                </td>

                <td className="px-4 py-3 align-middle">
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold ${page.createdBy.color}`}
                    >
                      {page.createdBy.initials}
                    </div>
                    <span className="max-w-[140px] truncate text-sm text-zinc-200">
                      {page.createdBy.name}
                    </span>
                  </div>
                </td>

                <td className="px-4 py-3 align-middle text-sm text-zinc-300">
                  {page.lastPublished}
                </td>

                <td className="px-4 py-3 text-right align-middle">
                  <button
                    type="button"
                    onClick={() => handleCopy(page.slug, page.id)}
                    className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-medium shadow-sm transition-transform transition-colors duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4c6fff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] ${
                      copiedId === page.id
                        ? "bg-emerald-500 text-white hover:bg-emerald-500/90"
                        : "bg-[#4c6fff] text-white hover:bg-[#3f58d6]"
                    }`}
                  >
                    {copiedId === page.id ? "✓ Copied" : "Copy URL"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
