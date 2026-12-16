
const projects = [
  {
    title: "Branding",
    titleRu: "Фирменный стиль",
    category: "Айдентика",
    description: "Логотип, носители и визуальная система для локального бренда",
    image: `${import.meta.env.BASE_URL}portfolio-branding.jpg`,
    wide: true,
  },
  {
    title: "Social media design",
    titleRu: "Социальные сети",
    category: "SMM-дизайн",
    description: "Единый визуальный стиль ленты и шаблоны для контента",
    image: `${import.meta.env.BASE_URL}portfolio-social.jpg`,
    wide: false,
  },
  {
    title: "Advertising banner",
    titleRu: "Рекламный баннер",
    category: "Реклама",
    description: "Промо-креативы для digital-кампаний малого бизнеса",
    image: `${import.meta.env.BASE_URL}portfolio-banner.jpg`,
    wide: false,
  },
  {
    title: "Presentation design",
    titleRu: "Презентация",
    category: "Презентации",
    description: "Структурированная презентация с сильной визуальной иерархией",
    image: `${import.meta.env.BASE_URL}portfolio-presentation.jpg`,
    wide: true,
  },
  {
    title: "Product card",
    titleRu: "Карточка товара",
    category: "Маркетплейсы",
    description: "Продающее оформление карточки для e-commerce",
    image: `${import.meta.env.BASE_URL}portfolio-product.jpg`,
    wide: false,
  },
  {
    title: "Print design",
    titleRu: "Полиграфия",
    category: "Печать",
    description: "Буклеты и печатные материалы с аккуратной типографикой",
    image: `${import.meta.env.BASE_URL}portfolio-print.jpg`,
    wide: true,
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="section-pad bg-white py-20 sm:py-28">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-sm font-semibold tracking-widest text-teal-600 uppercase">
              Портфолио
            </p>
            <h2 className="heading-display text-3xl font-semibold text-ink sm:text-4xl">
              Избранные работы
            </h2>
            <p className="mt-4 text-base text-ink-soft sm:text-lg">
              Подборка проектов, где визуальный язык помогает бренду звучать
              яснее и увереннее.
            </p>
          </div>
          <a
            href="#cta"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-teal-700 transition hover:text-teal-800"
          >
            Заказать похожий проект
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className={`group relative overflow-hidden rounded-3xl bg-surface-warm shadow-md shadow-ink/5 ring-1 ring-ink/[0.04] ${
                project.wide ? "lg:col-span-2" : ""
              }`}
            >
              <div
                className={`relative overflow-hidden ${
                  project.wide
                    ? "aspect-[16/10] sm:aspect-[21/10]"
                    : "aspect-[4/5] sm:aspect-[4/4.2]"
                }`}
              >
                <img
                  src={project.image}
                  alt={project.titleRu}
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                  onError={(e) => {
                    console.error("Не удалось загрузить изображение:", project.image);
                    e.currentTarget.style.opacity = "0";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent opacity-90 transition duration-500 group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-white/90 uppercase backdrop-blur-sm ring-1 ring-white/20">
                    {project.category}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {project.titleRu}
                  </h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-white/75">
                    {project.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-sm font-medium text-teal-200 opacity-0 transition duration-300 group-hover:opacity-100">
                    <span>{project.title}</span>
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
