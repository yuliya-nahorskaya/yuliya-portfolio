export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-surface-warm via-white to-white pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pb-28"
    >
      {/* soft background accents */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-teal-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-40 h-80 w-80 rounded-full bg-teal-100/50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-40 w-96 rounded-full bg-teal-50/80 blur-3xl" />

      <div className="container-wide section-pad relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-teal-50/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-teal-800 uppercase sm:text-[13px]">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
              Freelance Graphic Designer
            </div>

            <h1 className="heading-display animate-fade-up delay-100 max-w-2xl text-4xl leading-[1.12] font-semibold text-ink sm:text-5xl lg:text-[3.5rem]">
              Дизайн, который помогает бизнесу{" "}
              <span className="relative inline-block text-teal-700">
                выделяться
                <svg
                  className="absolute -bottom-1 left-0 w-full text-teal-300"
                  viewBox="0 0 200 8"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M2 6C40 2 80 1 120 3C150 4.5 175 5 198 2"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="animate-fade-up delay-200 mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              Создаю визуальные решения для малого бизнеса и личных брендов: от
              логотипов и фирменного стиля до социальных сетей и рекламных
              материалов.
            </p>

            <div className="animate-fade-up delay-300 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-600 px-7 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-teal-600/25 transition hover:bg-teal-700 hover:shadow-xl hover:shadow-teal-600/30"
              >
                Посмотреть работы
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
              <a
                href="#cta"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/10 bg-white px-7 py-3.5 text-[15px] font-semibold text-ink shadow-sm transition hover:border-teal-300 hover:bg-teal-50/50 hover:text-teal-800"
              >
                Обсудить проект
              </a>
            </div>

            <div className="animate-fade-up delay-400 mt-12 flex flex-wrap items-center gap-6 border-t border-ink/5 pt-8 sm:gap-10">
              {[
                { value: "6+", label: "направлений дизайна" },
                { value: "1:1", label: "работа с клиентом" },
                { value: "100%", label: "внимание к деталям" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold tracking-tight text-teal-700">{stat.value}</div>
                  <div className="mt-0.5 text-xs text-ink-muted sm:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="animate-fade-up delay-200 relative mx-auto max-w-md lg:max-w-none">
              {/* decorative frames */}
              <div className="absolute -inset-3 rounded-[2rem] border border-teal-200/60 sm:-inset-4" />
              <div className="absolute -right-3 -bottom-3 h-24 w-24 rounded-3xl bg-teal-100/80 sm:-right-5 sm:-bottom-5 sm:h-32 sm:w-32" />
              <div className="absolute -top-4 -left-2 h-16 w-16 rounded-2xl border-2 border-teal-300/50 sm:-top-6 sm:-left-4" />

              <div className="animate-float relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-teal-50 to-white shadow-2xl shadow-teal-900/10 ring-1 ring-ink/5">
                <img
                src={`${import.meta.env.BASE_URL}hero-abstract.png`}
                  alt="Абстрактная геометрическая композиция"
                  className="aspect-[4/5] w-full object-cover sm:aspect-square lg:aspect-[4/5]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal-900/40 via-teal-900/10 to-transparent p-5 pt-16">
                  <div className="rounded-2xl border border-white/20 bg-white/90 p-4 shadow-lg backdrop-blur-sm">
                    <p className="text-xs font-semibold tracking-wide text-teal-700 uppercase">
                      Visual Identity
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink">
                      Чистый минимализм · Teal accent
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
