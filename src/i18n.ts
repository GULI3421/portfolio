/* ─────────────────────────────────────────────────────────────
   i18n.ts  —  словарь переводов для трёх языков
   Чтобы добавить новый текст:
     1. Добавь ключ в интерфейс Translations
     2. Пропиши значение для каждого языка: ru / ky / en
   ───────────────────────────────────────────────────────────── */

export type Lang = 'ru' | 'ky' | 'en'

export interface Translations {
  /* Nav */
  navProjects: string
  navSkills: string
  navAbout: string
  navContact: string
  navCta: string
  navMobileCta: string

  /* Hero */
  heroBadge: string
  heroGreeting: string   // "Привет, я" / "Саламатсыңбы, мен" / "Hi, I'm"
  heroName: string       // "Гульназ" / "Гульназ" / "Gulnaz"
  heroSub: string
  heroBtn1: string
  heroResumeLabel: string
  heroResumeRu: string
  heroResumeEn: string
  heroContactCopy: string
  heroContactCopied: string
  heroMetaLocation: string
  heroMetaOpen: string
  editorWindowStatus: string
  editorTabsLabel: string
  editorFullName: string
  editorRoleValue: string
  editorStackFocus: string

  /* Projects section */
  projectsLabel: string
  projectsTitle: string
  projectsDesc: string
  filterAll: string
  projectMoreBtn: string
  modalChallenge: string
  modalImplementation: string
  modalOpenGithub: string

  /* Project 1 — LMS */
  lmsSubtitle: string
  lmsDescription: string
  lmsChallenge: string
  lmsImplementation: string

  /* Project 2 — HeatFlow */
  hfSubtitle: string
  hfDescription: string
  hfChallenge: string
  hfImplementation: string

  /* Skills section */
  skillsLabel: string
  skillsTitle: string
  skillsDesc: string
  skillsCatFrontend: string
  skillsCatBackend: string
  skillsCatTools: string

  /* About section */
  aboutLabel: string
  aboutTitle: string
  aboutP1: string
  aboutP2: string
  aboutP3: string
  highlight1Title: string
  highlight1Desc: string
  highlight2Title: string
  highlight2Desc: string
  highlight3Title: string
  highlight3Desc: string

  /* Contact section */
  contactLabel: string
  contactTitle: string
  contactDesc: string
  contactHint: string
  contactCopy: string
  contactLocationValue: string
  formTitle: string
  formName: string
  formNamePlaceholder: string
  formEmail: string
  formEmailPlaceholder: string
  formMessage: string
  formMessagePlaceholder: string
  formSend: string
  formSending: string
  formSuccess: string
  formError: string
  formConfigError: string
  formSubject: string
  toastCopied: string   // "{label} скопирован ✓"
  toastCopyFailed: string

  /* Footer */
  footerMade: string
}

const ru: Translations = {
  /* Nav */
  navProjects: 'Проекты',
  navSkills: 'Навыки',
  navAbout: 'О себе',
  navContact: 'Контакты',
  navCta: 'Связаться',
  navMobileCta: 'Написать в Telegram →',

  /* Hero */
  heroBadge: 'Junior Frontend-разработчик',
  heroGreeting: 'Привет, я',
  heroName: 'Гульназ',
  heroSub:
    'Создаю современные веб-интерфейсы на React, пишу на TypeScript и умею работать с облачными бэкендами — Supabase и Appwrite.',
  heroBtn1: 'Посмотреть проекты',
  heroResumeLabel: 'Скачать резюме',
  heroResumeRu: 'Резюме (RU)',
  heroResumeEn: 'Резюме (EN)',
  heroContactCopy: 'Скопировать Telegram',
  heroContactCopied: 'Telegram скопирован',
  heroMetaLocation: 'Бишкек, Кыргызстан',
  heroMetaOpen: 'Открыта к проектам',
  editorWindowStatus: 'на связи',
  editorTabsLabel: 'Файлы профиля и стека',
  editorFullName: 'Гульназ Орозгелдиева',
  editorRoleValue: 'Frontend-разработчик',
  editorStackFocus: 'Доступные, понятные интерфейсы',

  /* Projects */
  projectsLabel: 'Работы',
  projectsTitle: 'Проекты',
  projectsDesc: 'Реальные приложения, которые я разработала — от идеи до деплоя.',
  filterAll: 'Все',
  projectMoreBtn: 'Подробнее →',
  modalChallenge: 'Задача',
  modalImplementation: 'Реализация',
  modalOpenGithub: 'Открыть на GitHub',

  lmsSubtitle: 'Учебная платформа',
  lmsDescription:
    'Система управления обучением с модулями курсов, прогрессом студентов и административной панелью. Полноценный full-stack проект.',
  lmsChallenge:
    'Разработать масштабируемую платформу для управления учебным процессом: курсы, пользователи, прогресс, аутентификация.',
  lmsImplementation:
    'Фронтенд реализован на React + Vite с TypeScript. Бэкенд построен на NestJS, база данных и аутентификация — через Supabase. Реализованы защищённые маршруты, ролевой доступ и real-time обновления.',

  hfSubtitle: 'Веб-приложение',
  hfDescription:
    'Веб-приложение с бэкендом на Appwrite и деплоем на Vercel. Работа с реальными данными, авторизация и адаптивный интерфейс.',
  hfChallenge:
    'Создать приложение с облачным бэкендом, авторизацией пользователей и хранением данных без традиционного сервера.',
  hfImplementation:
    'Фронтенд — React с TypeScript. Бэкенд построен на Appwrite (BaaS): аутентификация, база данных, хранилище файлов. Задеплоен через Vercel с автоматическим CI/CD из GitHub.',

  /* Skills */
  skillsLabel: 'Технологии',
  skillsTitle: 'Стек навыков',
  skillsDesc: 'Инструменты, с которыми я работаю — от вёрстки до деплоя.',
  skillsCatFrontend: 'Frontend',
  skillsCatBackend: 'Backend & BaaS',
  skillsCatTools: 'Инструменты',

  /* About */
  aboutLabel: 'Немного обо мне',
  aboutTitle: 'О себе',
  aboutP1:
    'Я <strong>Junior Frontend Developer</strong> из Бишкека. Занимаюсь разработкой интерфейсов, которые приятно не только использовать, но и смотреть.',
  aboutP2:
    'В процессе обучения я работала над <strong>реальными проектами</strong>: учебной платформой LMS и веб-приложением HeatFlow. Оба охватывают полный цикл — от дизайна и вёрстки до интеграции с бэкендом и деплоя.',
  aboutP3:
    'Уделяю особое внимание <strong>визуалу и UX</strong>: хороший интерфейс должен быть интуитивным, доступным и эстетичным. Слежу за трендами и продолжаю расширять стек.',
  highlight1Title: 'Реальные проекты',
  highlight1Desc:
    'Опыт разработки от нуля до продакшн-деплоя с использованием современного стека.',
  highlight2Title: 'Внимание к деталям',
  highlight2Desc:
    'Работаю с Figma, слежу за типографикой, сеткой и визуальной консистентностью.',
  highlight3Title: 'Full-stack мышление',
  highlight3Desc:
    'Понимаю работу бэкенда через Supabase, Appwrite и NestJS — строю связанные решения.',

  /* Contact */
  contactLabel: 'Связаться',
  contactTitle: 'Контакты',
  contactDesc:
    'Открыта к предложениям о сотрудничестве, стажировке или интересным проектам.',
  contactHint: 'Нажмите на контакт, чтобы скопировать или открыть ссылку',
  contactCopy: 'Скопировать',
  contactLocationValue: 'Бишкек, Кыргызстан',
  formTitle: 'Написать мне',
  formName: 'Ваше имя',
  formNamePlaceholder: 'Имя Фамилия',
  formEmail: 'Email',
  formEmailPlaceholder: 'you@example.com',
  formMessage: 'Сообщение',
  formMessagePlaceholder: 'Расскажите о проекте или предложении...',
  formSend: 'Отправить',
  formSending: 'Отправка…',
  formSuccess: 'Сообщение отправлено! Отвечу в ближайшее время.',
  formError: 'Не удалось отправить сообщение. Попробуйте ещё раз или напишите мне в Telegram.',
  formConfigError: 'Форма не настроена: отсутствует ключ Web3Forms. Напишите мне в Telegram.',
  formSubject: 'Новое сообщение с портфолио от {name}',
  toastCopied: 'скопирован ✓',
  toastCopyFailed: 'Не удалось скопировать контакт',

  /* Footer */
  footerMade: 'Разработано с ❤️',
}

const ky: Translations = {
  /* Nav */
  navProjects: 'Долбоорлор',
  navSkills: 'Көндүмдөр',
  navAbout: 'Өзүм жөнүндө',
  navContact: 'Байланыш',
  navCta: 'Байланышуу',
  navMobileCta: 'Telegram жазуу →',

  /* Hero */
  heroBadge: 'Junior Frontend иштеп чыгуучу',
  heroGreeting: 'Саламатсыңбы, мен —',
  heroName: 'Гульназ',
  heroSub:
    'React менен заманбап веб-интерфейстерди жасайм, TypeScript жазам жана Supabase, Appwrite сыяктуу булут бэкенддери менен иштей алам.',
  heroBtn1: 'Долбоорлорду көрүү',
  heroResumeLabel: 'Резюме жүктөө',
  heroResumeRu: 'Резюме (RU)',
  heroResumeEn: 'Резюме (EN)',
  heroContactCopy: 'Telegram байланышын көчүрүү',
  heroContactCopied: 'Telegram көчүрүлдү',
  heroMetaLocation: 'Бишкек, Кыргызстан',
  heroMetaOpen: 'Долбоорлорго ачык',
  editorWindowStatus: 'жеткиликтүү',
  editorTabsLabel: 'Профиль жана стек файлдары',
  editorFullName: 'Гульназ Орозгелдиева',
  editorRoleValue: 'Frontend иштеп чыгуучу',
  editorStackFocus: 'Жеткиликтүү, түшүнүктүү интерфейстер',

  /* Projects */
  projectsLabel: 'Иштер',
  projectsTitle: 'Долбоорлор',
  projectsDesc: 'Идеядан деплойго чейин өзүм иштеп чыккан колдонмолор.',
  filterAll: 'Баары',
  projectMoreBtn: 'Толугураак →',
  modalChallenge: 'Милдет',
  modalImplementation: 'Ишке ашыруу',
  modalOpenGithub: 'GitHub ачуу',

  lmsSubtitle: 'Окуу платформасы',
  lmsDescription:
    'Курс модулдары, студенттердин жетишкендиктери жана административдик панели бар окутуу башкаруу системасы. Толук stack долбоору.',
  lmsChallenge:
    'Курстарды, колдонуучуларды, жетишкендиктерди жана аутентификацияны камтыган масштабдуу окутуу платформасын иштеп чыгуу.',
  lmsImplementation:
    'Фронтенд React + Vite менен TypeScript колдонуп жасалган. Бэкенд NestJS негизинде, маалымат базасы жана аутентификация — Supabase аркылуу. Корголгон маршруттар, ролдук мүмкүнчүлүк жана real-time жаңыртуулар ишке ашырылган.',

  hfSubtitle: 'Веб-колдонмо',
  hfDescription:
    'Appwrite бэкенди жана Vercel деплойи бар веб-колдонмо. Реалдуу маалыматтар, авторизация жана адаптивдүү интерфейс.',
  hfChallenge:
    'Салттуу сервер жок, булут бэкенди, колдонуучу авторизациясы жана маалымат сактоо бар колдонмо жасоо.',
  hfImplementation:
    'Фронтенд — React + TypeScript. Бэкенд Appwrite (BaaS) негизинде: аутентификация, маалымат базасы, файл сактагыч. GitHub аркылуу Vercel CI/CD менен деплой жасалган.',

  /* Skills */
  skillsLabel: 'Технологиялар',
  skillsTitle: 'Технологиялык стек',
  skillsDesc: 'Вёрсткадан деплойго чейин колдонгон куралдарым.',
  skillsCatFrontend: 'Frontend',
  skillsCatBackend: 'Backend & BaaS',
  skillsCatTools: 'Куралдар',

  /* About */
  aboutLabel: 'Мен жөнүндө',
  aboutTitle: 'Өзүм жөнүндө',
  aboutP1:
    'Мен Бишкектеги <strong>Junior Frontend Developer</strong>мин. Колдонуу да, кароо да жагымдуу интерфейстерди жасоого кумармын.',
  aboutP2:
    'Окуу учурунда <strong>реалдуу долбоорлорду</strong> иштедим: LMS окуу платформасы жана HeatFlow веб-колдонмосу. Экөө тең толук циклди камтыйт — дизайндан жана вёрсткадан бэкенд интеграциясына жана деплойго чейин.',
  aboutP3:
    '<strong>Визуалга жана UX</strong>га өзгөчө көңүл бурам: жакшы интерфейс интуитивдүү, жеткиликтүү жана эстетикалуу болушу керек. Трендтерди жана замандуу ыкмаларды колдоном.',
  highlight1Title: 'Реалдуу долбоорлор',
  highlight1Desc: 'Нөлдөн продакшн деплойго чейинки тажрыйба.',
  highlight2Title: 'Деталдарга көңүл',
  highlight2Desc: 'Figma менен иштейм, типографика жана визуалдык бирдиктиликке кам көрөм.',
  highlight3Title: 'Full-stack ой жүгүртүү',
  highlight3Desc: 'Supabase, Appwrite жана NestJS аркылуу бэкенд иштөөсүн түшүнөм.',

  /* Contact */
  contactLabel: 'Байланышуу',
  contactTitle: 'Байланыш',
  contactDesc: 'Кызматташуу, стажировка же кызыктуу долбоорлорго ачыкмын.',
  contactHint: 'Байланышты көчүрүү же ачуу үчүн басыңыз',
  contactCopy: 'Көчүрүү',
  contactLocationValue: 'Бишкек, Кыргызстан',
  formTitle: 'Мага жазуу',
  formName: 'Атыңыз',
  formNamePlaceholder: 'Аты Фамилиясы',
  formEmail: 'Email',
  formEmailPlaceholder: 'you@example.com',
  formMessage: 'Кат',
  formMessagePlaceholder: 'Долбоор же сунуш жөнүндө айтыңыз...',
  formSend: 'Жөнөтүү',
  formSending: 'Жөнөтүлүүдө…',
  formSuccess: 'Кат жөнөтүлдү! Жакын арада жооп берем.',
  formError: 'Билдирүү жөнөтүлгөн жок. Кайра аракет кылыңыз же Telegram аркылуу жазыңыз.',
  formConfigError: 'Форма туураланган эмес: Web3Forms ачкычы жок. Telegram аркылуу жазыңыз.',
  formSubject: 'Портфолиодон жаңы билдирүү: {name}',
  toastCopied: 'көчүрүлдү ✓',
  toastCopyFailed: 'Байланышты көчүрүү мүмкүн болгон жок',

  /* Footer */
  footerMade: '❤️ менен жасалды',
}

const en: Translations = {
  /* Nav */
  navProjects: 'Projects',
  navSkills: 'Skills',
  navAbout: 'About',
  navContact: 'Contact',
  navCta: 'Get in touch',
  navMobileCta: 'Message on Telegram →',

  /* Hero */
  heroBadge: 'Junior Frontend Developer',
  heroGreeting: "Hi, I'm",
  heroName: 'Gulnaz',
  heroSub:
    'I build modern web interfaces with React, write TypeScript, and work with cloud backends — Supabase and Appwrite.',
  heroBtn1: 'View projects',
  heroResumeLabel: 'Download CV',
  heroResumeRu: 'Resume (RU)',
  heroResumeEn: 'Resume (EN)',
  heroContactCopy: 'Copy Telegram contact',
  heroContactCopied: 'Telegram copied',
  heroMetaLocation: 'Bishkek, Kyrgyzstan',
  heroMetaOpen: 'Open to opportunities',
  editorWindowStatus: 'online',
  editorTabsLabel: 'Profile and stack files',
  editorFullName: 'Gulnaz Orozgeldieva',
  editorRoleValue: 'Frontend Developer',
  editorStackFocus: 'Accessible, thoughtful interfaces',

  /* Projects */
  projectsLabel: 'Work',
  projectsTitle: 'Projects',
  projectsDesc: 'Real-world apps I built end-to-end — from idea to deployment.',
  filterAll: 'All',
  projectMoreBtn: 'Details →',
  modalChallenge: 'Challenge',
  modalImplementation: 'Implementation',
  modalOpenGithub: 'Open on GitHub',

  lmsSubtitle: 'Learning Platform',
  lmsDescription:
    'A learning management system with course modules, student progress tracking, and an admin panel. A full-stack project from scratch.',
  lmsChallenge:
    'Build a scalable LMS covering courses, users, progress tracking, and authentication.',
  lmsImplementation:
    'Frontend built with React + Vite and TypeScript. Backend on NestJS, database and auth via Supabase. Features protected routes, role-based access, and real-time updates.',

  hfSubtitle: 'Web Application',
  hfDescription:
    'A web app with an Appwrite backend deployed on Vercel. Real data, user auth, and a fully responsive UI.',
  hfChallenge:
    'Create an app with a serverless cloud backend, user authentication, and persistent data storage.',
  hfImplementation:
    'Frontend — React with TypeScript. Backend on Appwrite (BaaS): auth, database, file storage. Deployed to Vercel with automatic CI/CD from GitHub.',

  /* Skills */
  skillsLabel: 'Stack',
  skillsTitle: 'Tech stack',
  skillsDesc: 'Tools I use daily — from markup to deployment.',
  skillsCatFrontend: 'Frontend',
  skillsCatBackend: 'Backend & BaaS',
  skillsCatTools: 'Tools',

  /* About */
  aboutLabel: 'A bit about me',
  aboutTitle: 'About me',
  aboutP1:
    "I'm a <strong>Junior Frontend Developer</strong> from Bishkek. I focus on building interfaces that are as pleasant to look at as they are to use.",
  aboutP2:
    'During my studies I worked on <strong>real projects</strong>: an LMS learning platform and the HeatFlow web app. Both cover the full cycle — from design and markup to backend integration and deployment.',
  aboutP3:
    'I pay close attention to <strong>visuals and UX</strong>: a great interface should be intuitive, accessible, and aesthetically clean. I keep up with design trends and continually expand my stack.',
  highlight1Title: 'Real-world projects',
  highlight1Desc: 'End-to-end experience: from zero to production deployment.',
  highlight2Title: 'Eye for detail',
  highlight2Desc: 'I work with Figma and care about typography, grids, and visual consistency.',
  highlight3Title: 'Full-stack thinking',
  highlight3Desc: 'I understand backend mechanics through Supabase, Appwrite, and NestJS.',

  /* Contact */
  contactLabel: 'Reach out',
  contactTitle: 'Contact',
  contactDesc: 'Open to collaboration, internships, or interesting projects.',
  contactHint: 'Click a contact to copy or open the link',
  contactCopy: 'Copy',
  contactLocationValue: 'Bishkek, Kyrgyzstan',
  formTitle: 'Send me a message',
  formName: 'Your name',
  formNamePlaceholder: 'First Last',
  formEmail: 'Email',
  formEmailPlaceholder: 'you@example.com',
  formMessage: 'Message',
  formMessagePlaceholder: 'Tell me about your project or idea...',
  formSend: 'Send',
  formSending: 'Sending…',
  formSuccess: "Message sent! I'll get back to you soon.",
  formError: "Couldn't send your message. Please try again or reach me on Telegram.",
  formConfigError: 'The form is not configured: the Web3Forms access key is missing. Please contact me on Telegram.',
  formSubject: 'New portfolio message from {name}',
  toastCopied: 'copied ✓',
  toastCopyFailed: 'Could not copy contact',

  /* Footer */
  footerMade: 'Built with ❤️ by',
}

export const translations: Record<Lang, Translations> = { ru, ky, en }
