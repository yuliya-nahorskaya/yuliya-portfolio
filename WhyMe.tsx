const advantages = [
  {
    title: "Индивидуальный подход",
    description:
      "Не шаблоны «для всех», а решения под ваш продукт, тон голоса и аудиторию.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
  {
    title: "Внимание к деталям",
    description:
      "Выравнивание, отступы, контраст и ритм — всё, что делает дизайн «дорогим».",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
      </svg>
    ),
  },
  {
    title: "Современный визуальный стиль",
    description:
      "Актуальная эстетика без визуального шума — чисто, свежо и узнаваемо.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
  },
  {
    title: "Соблюдение сроков",
    description:
      "Чёткие этапы и договорённости по времени — вы всегда понимаете, что происходит.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function WhyMe() {
  return (
    <section className="section-pad bg-white py-20 sm:py-28">
      <div className="container-wide">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="mb-3 text-sm font-semibold tracking-widest text-teal-600 uppercase">
              Преимущества
            </p>
            <h2 className="heading-display text-3xl font-semibold text-ink sm:text-4xl">
              Почему со мной удобно работать
            </h2>
            <div className="mt-3 h-1 w-14 rounded-full bg-teal-500" />
            <p className="mt-6 text-base leading-relaxed text-ink-soft">
              Я выстраиваю процесс так, чтобы вам было спокойно и понятно на
              каждом этапе — от первого сообщения до финальных файлов.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {advantages.map((item) => (
              <article
                key={item.title}
                className="card-hover rounded-3xl border border-ink/[0.04] bg-surface-warm p-6 sm:p-7"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-teal-700 shadow-sm ring-1 ring-teal-100">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
