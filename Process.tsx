const steps = [
  {
    num: "01",
    title: "Обсуждаем задачу",
    description:
      "Выясняем цели, аудиторию и пожелания. Формируем понятный бриф без лишней сложности.",
  },
  {
    num: "02",
    title: "Разрабатываем концепцию",
    description:
      "Предлагаю направление и ключевые визуальные идеи, чтобы вы сразу видели общий вектор.",
  },
  {
    num: "03",
    title: "Создаю дизайн",
    description:
      "Прорабатываю детали, композицию и типографику. Вношу правки до финального результата.",
  },
  {
    num: "04",
    title: "Передаю готовый результат",
    description:
      "Отдаю файлы в удобных форматах и краткие рекомендации по использованию дизайна.",
  },
];

export default function Process() {
  return (
    <section id="process" className="section-pad bg-surface-warm py-20 sm:py-28">
      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold tracking-widest text-teal-600 uppercase">
            Процесс
          </p>
          <h2 className="heading-display text-3xl font-semibold text-ink sm:text-4xl">
            Как я работаю
          </h2>
          <p className="mt-4 text-base text-ink-soft sm:text-lg">
            Прозрачный путь от идеи до готовых материалов — спокойно и по шагам.
          </p>
        </div>

        <div className="relative mt-16">
          {/* desktop horizontal line */}
          <div className="timeline-line-h absolute top-8 right-[12%] left-[12%] hidden h-px md:block" />

          <ol className="grid gap-8 md:grid-cols-4 md:gap-6">
            {steps.map((step, i) => (
              <li key={step.num} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
                {/* mobile vertical connector */}
                {i < steps.length - 1 && (
                  <div className="timeline-line absolute top-14 bottom-[-2rem] left-[1.35rem] w-px md:hidden" />
                )}

                <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-sm font-bold text-white shadow-lg shadow-teal-600/30 md:h-16 md:w-16 md:rounded-2xl md:text-base">
                  {step.num}
                </div>

                <div className="pt-1 md:pt-6">
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft md:max-w-[15rem]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
