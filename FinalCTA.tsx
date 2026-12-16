export default function FinalCTA() {
  return (
    <section id="cta" className="section-pad py-16 sm:py-24">
      <div className="container-wide">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-800 via-teal-700 to-teal-600 px-8 py-14 text-center shadow-2xl shadow-teal-900/20 sm:px-14 sm:py-20">
          {/* decorative shapes */}
          <div className="pointer-events-none absolute -top-16 -left-16 h-56 w-56 rounded-full bg-white/5 blur-2xl" />
          <div className="pointer-events-none absolute -right-10 -bottom-20 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl" />
          <div className="pointer-events-none absolute top-10 right-16 h-20 w-20 rounded-3xl border border-white/10" />
          <div className="pointer-events-none absolute bottom-12 left-12 h-12 w-12 rounded-full border border-white/15" />

          <div className="relative mx-auto max-w-2xl">
            <p className="mb-4 text-sm font-semibold tracking-widest text-teal-100/80 uppercase">
              Следующий шаг
            </p>
            <h2 className="heading-display text-3xl font-semibold text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              Готовы создать визуальный образ для вашего бизнеса?
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-teal-50/85 sm:text-lg">
              Расскажите о своей задаче — обсудим идею и подберём подходящее
              решение.
            </p>
            <a
              href="#contacts"
              className="mt-9 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-semibold text-teal-800 shadow-lg transition hover:bg-teal-50 hover:shadow-xl"
            >
              Обсудить проект
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
