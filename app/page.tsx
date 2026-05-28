import Link from "next/link";

const tools = [
  {
    href: "/prd",
    icon: "📋",
    title: "PRD Generator",
    description:
      "Turn a rough product idea into a structured Product Requirements Document — complete with problem statement, goals, user stories, and success metrics.",
    cta: "Generate PRD",
    color: "from-violet-500 to-indigo-600",
    border: "border-violet-200 hover:border-violet-400",
    badge: "bg-violet-100 text-violet-700",
  },
  {
    href: "/user-stories",
    icon: "🗂️",
    title: "User Story Generator",
    description:
      "Describe a feature and get a full set of user stories with acceptance criteria, ready to drop straight into your backlog.",
    cta: "Generate Stories",
    color: "from-emerald-500 to-teal-600",
    border: "border-emerald-200 hover:border-emerald-400",
    badge: "bg-emerald-100 text-emerald-700",
  },
  {
    href: "/competitive-analysis",
    icon: "🔍",
    title: "Competitive Analysis",
    description:
      "Describe your product and up to four competitors. Get a structured comparison matrix with positioning, strengths, weaknesses, and strategic gaps.",
    cta: "Analyze Competitors",
    color: "from-orange-500 to-rose-600",
    border: "border-orange-200 hover:border-orange-400",
    badge: "bg-orange-100 text-orange-700",
  },
];

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <span className="text-2xl">⚡</span>
          <div>
            <h1 className="text-lg font-semibold text-gray-900 leading-none">AI PM Toolkit</h1>
            <p className="text-xs text-gray-500 mt-0.5">Powered by Claude</p>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-white border-b border-gray-200 px-6 py-14">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Supercharge your PM workflow
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Three AI-powered tools that turn rough ideas into polished PM artifacts — in seconds.
          </p>
        </div>
      </section>

      {/* Tools */}
      <section className="flex-1 px-6 py-14">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className={`group bg-white rounded-2xl border-2 ${tool.border} p-7 flex flex-col transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5`}
            >
              <div className="flex items-start justify-between mb-5">
                <span className="text-3xl">{tool.icon}</span>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${tool.badge}`}>
                  AI-powered
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{tool.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed flex-1">{tool.description}</p>
              <div
                className={`mt-6 inline-flex items-center gap-2 text-sm font-medium bg-gradient-to-r ${tool.color} bg-clip-text text-transparent`}
              >
                {tool.cta}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 px-6 py-5 text-center text-xs text-gray-400">
        Built with Next.js, Tailwind CSS &amp; Claude · Kabir Dhankhar
      </footer>
    </main>
  );
}
