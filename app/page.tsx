import Link from "next/link";
import { Header } from "@/components/Header";
import { FileText, ListChecks, BarChart2, ArrowRight } from "lucide-react";

const tools = [
  {
    href: "/prd",
    icon: FileText,
    title: "PRD Generator",
    description:
      "Turn a rough product idea into a structured PRD — problem statement, goals, personas, features, and success metrics.",
    iconClass: "bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400",
  },
  {
    href: "/user-stories",
    icon: ListChecks,
    title: "User Story Generator",
    description:
      "Describe a feature and get a full set of user stories with acceptance criteria, ready for your backlog.",
    iconClass: "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400",
  },
  {
    href: "/competitive-analysis",
    icon: BarChart2,
    title: "Competitive Analysis",
    description:
      "Describe your product and competitors to get a structured comparison matrix with strategic gaps and positioning.",
    iconClass: "bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-zinc-200 dark:border-zinc-800 px-6 py-16 bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-900/40 dark:to-zinc-950">
          <div className="max-w-5xl mx-auto">
            <p className="text-xs font-medium text-indigo-500 dark:text-indigo-400 uppercase tracking-widest mb-4">
              AI-powered
            </p>
            <h1 className="text-4xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight mb-3">
              Tools for product managers.
            </h1>
            <p className="text-base text-zinc-500 dark:text-zinc-400 max-w-lg leading-relaxed">
              Generate PRDs, user stories, and competitive analyses in seconds. Powered by Claude.
            </p>
          </div>
        </section>

        {/* Tool cards */}
        <section className="px-6 py-12">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group flex flex-col p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-sm transition-all duration-150"
                >
                  <div className={`mb-5 inline-flex p-2.5 rounded-lg w-fit ${tool.iconClass}`}>
                    <Icon size={17} />
                  </div>
                  <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                    {tool.title}
                  </h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed flex-1">
                    {tool.description}
                  </p>
                  <div className="mt-5 flex items-center gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
                    Open tool
                    <ArrowRight
                      size={11}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="text-xs text-zinc-400 dark:text-zinc-600">
            PM Toolkit · Kabir Dhankhar
          </span>
          <span className="text-xs text-zinc-400 dark:text-zinc-600">
            Powered by Claude
          </span>
        </div>
      </footer>
    </div>
  );
}
