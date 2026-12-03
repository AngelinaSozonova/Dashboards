import Link from "next/link";

interface DashboardLink {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  gradient: string;
  softBg: string;
  ring: string;
}

const dashboards: DashboardLink[] = [
  {
    title: "Остатки реактивов",
    description: "Актуальные остатки на текущую дату",
    href: "/dashboards/reagents",
    gradient: "from-emerald-500 to-teal-600",
    softBg: "from-emerald-50 to-teal-50",
    ring: "group-hover:ring-emerald-200 group-hover:shadow-emerald-200/50",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"
        />
      </svg>
    ),
  },
  {
    title: "Расход по анализаторам",
    description: "Потребление реагентов каждым анализатором",
    href: "/dashboards/analyzers",
    gradient: "from-violet-500 to-indigo-600",
    softBg: "from-violet-50 to-indigo-50",
    ring: "group-hover:ring-violet-200 group-hover:shadow-violet-200/50",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z"
        />
      </svg>
    ),
  },
  {
    title: "Финансовый учёт",
    description: "Доходы, расходы и движение средств",
    href: "/dashboards/finance",
    gradient: "from-amber-500 to-orange-600",
    softBg: "from-amber-50 to-orange-50",
    ring: "group-hover:ring-amber-200 group-hover:shadow-amber-200/50",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
        />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 px-4 py-16">
      {/* Мягкие пастельные пятна */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-200/30 blur-3xl" />
      </div>

      {/* Тонкая сетка */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #0f172a 1px, transparent 1px), linear-gradient(to bottom, #0f172a 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 w-full max-w-lg">
        {/* Заголовок */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-1.5 text-xs font-medium text-slate-600 shadow-sm backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Данные актуальны
          </div>
          <h1 className="bg-gradient-to-b from-slate-900 to-slate-500 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
            Дашборды
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Выберите раздел для просмотра аналитики
          </p>
        </div>

        {/* Ссылки */}
        <div className="flex flex-col gap-4">
          {dashboards.map((dashboard) => (
            <Link
              key={dashboard.href}
              href={dashboard.href}
              className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm ring-1 ring-transparent backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-xl ${dashboard.ring} focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400`}
            >
              {/* Мягкий градиент фона при hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${dashboard.softBg} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />

              {/* Градиентная полоска слева */}
              <div
                className={`absolute left-0 top-0 h-full w-1 bg-gradient-to-b ${dashboard.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />

              {/* Иконка */}
              <div
                className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${dashboard.gradient} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}
              >
                {dashboard.icon}
              </div>

              {/* Текст */}
              <div className="relative min-w-0 flex-1">
                <h2 className="font-semibold text-slate-900">
                  {dashboard.title}
                </h2>
                <p className="mt-0.5 truncate text-sm text-slate-500 transition-colors group-hover:text-slate-600">
                  {dashboard.description}
                </p>
              </div>

              {/* Стрелка */}
              <svg
                className="relative h-5 w-5 shrink-0 text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-slate-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
