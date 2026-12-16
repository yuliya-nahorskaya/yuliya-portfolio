export default function About() {
  return (
    <section id="about" className="section-pad bg-white py-20 sm:py-28">
      <div className="container-wide">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-teal-100/60 to-transparent sm:-inset-6" />
            <div className="relative overflow-hidden rounded-[1.75rem] shadow-xl shadow-teal-900/8 ring-1 ring-ink/5">
              <img
                src={`${import.meta.env.BASE_URL}about-portrait.png`}
                alt="Абстрактный портрет дизайнера"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -right-2 -bottom-4 rounded-2xl border border-teal-100 bg-white p-4 shadow-lg sm:-right-6 sm:bottom-8 sm:p-5">
              <p className="text-xs font-semibold tracking-wide text-teal-600 uppercase">Фокус</p>
              <p className="mt-1 max-w-[10rem] text-sm font-medium leading-snug text-ink">
                Малый бизнес и личные бренды
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="mb-3 text-sm font-semibold tracking-widest text-teal-600 uppercase">
              Знакомство
            </p>
            <h2 className="heading-display text-3xl font-semibold text-ink sm:text-4xl">
              Обо мне
            </h2>
            <div className="mt-3 h-1 w-14 rounded-full bg-teal-500" />

            <p className="mt-7 text-base leading-relaxed text-ink-soft sm:text-lg">
              Я начинающий графический дизайнер, создаю современные и понятные
              визуальные решения для бизнеса. Помогаю превратить идеи в цельный
              визуальный образ, который выглядит профессионально и запоминается.
            </p>

            <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              Для меня дизайн — это не просто красивые картинки, а инструмент,
              который помогает бренду звучать увереннее и выделяться среди
              конкурентов. Работаю спокойно, структурно и с вниманием к каждой
              детали.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Логотипы и айдентика",
                "Соцсети и контент",
                "Рекламные материалы",
                "Презентации и полиграфия",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-ink"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
