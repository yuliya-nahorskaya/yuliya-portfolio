
const contacts = [
  {
    name: "Telegram",
    value: "@nahorskaya_design",
    href: "https://t.me/nahorskaya_design",
    hint: "Быстрый ответ",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M21.905 3.317a1.5 1.5 0 0 0-1.53-.24L2.94 10.03c-1.14.45-1.12 2.08.03 2.5l3.98 1.45 1.53 4.86c.3.96 1.52 1.28 2.25.58l2.2-2.13 4.16 3.06c.8.59 1.94.14 2.18-.86l3.5-14.5a1.5 1.5 0 0 0-.9-1.66zM9.3 13.6l7.86-4.95c.2-.12.4.14.24.3l-6.5 6.7-.26 2.95-1.34-4.99z" />
      </svg>
    ),
  },
  {
    name: "Email",
    value: "juliyanahorskaya@gmail.com",
    href: "mailto:juliyanahorskaya@gmail.com",
    hint: "Для брифов и файлов",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    value: "Yuliya Nagorskaya",
    href: "https://www.linkedin.com/in/юлия-нагорская-8123b1427/",
    hint: "Профессиональный профиль",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "FL.ru",
    value: "Профиль Юлии Нагорской",
    href: "https://www.fl.ru/users/3771667/",
    hint: "Профиль фрилансера",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
      </svg>
    ),
  },
];

export default function Contacts() {
  return (
    <section id="contacts" className="section-pad bg-surface-warm py-20 sm:py-28">
      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold tracking-widest text-teal-600 uppercase">
            Контакты
          </p>
          <h2 className="heading-display text-3xl font-semibold text-ink sm:text-4xl">
            Давайте на связи
          </h2>
          <p className="mt-4 text-base text-ink-soft sm:text-lg">
            Выберите удобный способ — отвечу и обсудим ваш проект.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {contacts.map((contact) => (
            <a
              key={contact.name}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card-hover group flex items-center gap-4 rounded-3xl border border-white bg-white p-5 shadow-sm ring-1 ring-ink/[0.04] sm:p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white">
                {contact.icon}
              </div>
              <div className="min-w-0 flex-1 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-ink">{contact.name}</span>
                  <span className="hidden text-xs text-ink-muted sm:inline">· {contact.hint}</span>
                </div>
                <p className="mt-0.5 truncate text-sm text-ink-soft transition group-hover:text-teal-700">
                  {contact.value}
                </p>
              </div>
              <svg
                className="h-4 w-4 shrink-0 text-ink-muted transition group-hover:translate-x-0.5 group-hover:text-teal-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
