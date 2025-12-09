const templates = [
  {
    id: 1,
    fromIcon: "📝",
    toIcon: "🎯",
    title: "Simple VSL funnel with video and CTA",
    fromBg: "bg-[rgba(34,197,94,0.15)]", // green
    toBg: "bg-[rgba(236,72,153,0.15)]", // pink
  },
  {
    id: 2,
    fromIcon: "🚀",
    toIcon: "🎯",
    title: "Product launch with countdown timer",
    fromBg: "bg-[rgba(249,115,22,0.15)]", // orange
    toBg: "bg-[rgba(236,72,153,0.15)]", // pink
  },
  {
    id: 3,
    fromIcon: "📞",
    toIcon: "📅",
    title: "Coaching call booking page",
    fromBg: "bg-[rgba(147,51,234,0.15)]", // purple
    toBg: "bg-[rgba(59,130,246,0.15)]", // blue
  },
  {
    id: 4,
    fromIcon: "📥",
    toIcon: "🎁",
    title: "Lead magnet download page",
    fromBg: "bg-[rgba(59,130,246,0.15)]", // blue
    toBg: "bg-[rgba(236,72,153,0.15)]", // pink
  },
];

export default function TemplateCards() {
  return (
    <section className="mt-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 md:gap-6">
        {templates.map((template) => (
          <article
            key={template.id}
            className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-[#2a2a2a] bg-[#1a1a1a] p-5 transition-colors transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#4c6fff]"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg ${template.fromBg}`}
                >
                  <span>{template.fromIcon}</span>
                </div>

                <div className="flex flex-1 items-center justify-center text-zinc-400">
                  <span className="text-lg">→</span>
                </div>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg ${template.toBg}`}
                >
                  <span>{template.toIcon}</span>
                </div>
              </div>

              <h3 className="text-sm font-medium leading-snug text-zinc-100">
                {template.title}
              </h3>
            </div>

            <button
              type="button"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-zinc-100 px-4 py-1.5 text-xs font-semibold text-black shadow-sm transition-transform transition-colors duration-200 hover:bg-white active:scale-95"
            >
              Use template
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
