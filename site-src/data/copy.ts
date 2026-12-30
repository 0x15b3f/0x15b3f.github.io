import { START_YEAR } from '../lib/site';

export type Locale = 'en' | 'ar';

export const locales: Locale[] = ['en', 'ar'];

export const dir = (lang: Locale) => (lang === 'ar' ? 'rtl' : 'ltr');

export const base = (lang: Locale) => (lang === 'ar' ? '/ar' : '');

export const path = (lang: Locale, p: string) => `${base(lang)}${p}` || '/';

type Copy = {
  htmlLang: string;
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  pageMeta: Record<'about' | 'services' | 'work' | 'contact', { title: string; h1: string; description: string; keywords: string[] }>;
  ogTitle: string;
  ogDescription: string;
  skip: string;
  nav: { services: string; work: string; articles: string; stack: string; about: string; contact: string };
  navLabel: string;
  cv: string;
  cvShort: string;
  themeLabel: string;
  langLabel: string;
  openMenu: string;
  closeMenu: string;
  langSwitch: string;
  eyebrow: string;
  lede: string;
  stackline: string;
  heroCta: { cv: string; github: string; email: string };
  portraitAlt: string;
  portraitNote: string;
  stats: { years: string; tests: string; repos: string; listings: string };
  work: { title: string; note: string; cardLabel: string };
  articlesPage: { eyebrow: string; title: string; lede: string; read: string; note: string };
  moreWork: { title: string; items: { name: string; desc: string; href?: string }[]; note: string; noteLink: string };
  stack: { title: string; note: string; groups: { title: string; items: string[] }[] };
  about: {
    title: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };
  contact: {
    title: string;
    lede: string;
    emailBtn: string;
    cvBtn: string;
    whatsappBtn: string;
    rows: { label: string; value: string; href: string; external?: boolean; download?: boolean }[];
  };
  footer: { name: string; note: string; top: string };
  projectPage: {
    back: string;
    project: string;
    contents: string;
    install: string;
    screens: string;
    writing: string;
  };
};

export const copy: Record<Locale, Copy> = {
  en: {
    htmlLang: 'en',
    title: 'Ismail Mohamed — Software Engineer, PHP & Laravel',
    titleTemplate: '%s — Ismail Mohamed',
    description:
      'Laravel developer in Egypt. I build invoicing, inventory and order systems with Livewire and MySQL, REST APIs for Flutter apps, and the tests that keep the numbers right.',
    keywords: [
      'laravel developer egypt',
      'backend engineer',
      'php laravel developer',
      'livewire developer',
      'api development',
      'flutter backend',
      'inventory system developer',
      'erp developer egypt',
    ],
    pageMeta: {
      about: {
        title: 'About — backend developer in Egypt',
        h1: 'Backend developer in Egypt',
        description:
          'Backend engineer in Dakahlia, Egypt. Six years of PHP and Laravel: business systems, REST APIs for Flutter clients, and the database work behind both. I also teach programming.',
        keywords: ['laravel developer egypt', 'backend engineer egypt', 'php developer', 'laravel', 'mysql', 'rest api'],
      },
      services: {
        title: 'Laravel development services',
        h1: 'Laravel development services',
        description:
          'Laravel work end to end: a business system from scratch, an API for a mobile app, taking over a codebase someone else wrote, and a security and correctness review.',
        keywords: ['laravel development services', 'laravel developer egypt', 'api development', 'livewire', 'laravel security review', 'flutter backend'],
      },
      work: {
        title: 'Laravel projects and systems',
        h1: 'Laravel projects',
        description:
          'Eleven systems I designed and built: an Arabic admin panel for Next.js, invoicing and inventory for a dairy manufacturer, payment gateways for Egypt, a POS, and a village services directory.',
        keywords: ['laravel projects', 'laravel portfolio', 'invoicing system', 'inventory system', 'payment gateway egypt', 'pos system'],
      },
      contact: {
        title: 'Contact — freelance Laravel developer',
        h1: 'Contact',
        description:
          'Email or WhatsApp about Laravel work: a new build, an API for a mobile app, or finishing a system someone else started. Based in Egypt, working remotely.',
        keywords: ['hire laravel developer', 'laravel developer egypt', 'backend developer for hire', 'freelance laravel developer'],
      },
    },
    ogTitle: 'Ismail Mohamed — Software Engineer',
    ogDescription:
      'Business systems in Laravel: invoicing, inventory, orders. REST APIs, admin panels, tests and Flutter clients.',
    skip: 'Skip to content',
    nav: { services: 'Services', work: 'Work', articles: 'Articles', stack: 'Stack', about: 'About', contact: 'Contact' },
    navLabel: 'Sections',
    cv: 'Download CV',
    cvShort: 'CV',
    themeLabel: 'Switch theme',
    langLabel: 'التبديل إلى العربية',
    openMenu: 'Open the section menu',
    closeMenu: 'Close the section menu',
    langSwitch: 'العربية',
    eyebrow: 'Laravel developer in Egypt · Dakahlia',
    lede: 'I\u2019m a Laravel developer in Egypt. Most of my work is the boring part of a business: the invoice that has to match the warehouse, the return a rep cannot print until an admin approves it, the check that stops a branch manager opening another branch\u2019s customers. Unglamorous, and it is most of what a company runs on. I write the API and the admin screens, plus the tests that keep the totals honest. If the team needs a phone app, I build the Flutter client too.',
    stackline: 'PHP · Laravel 12 · Livewire · MySQL · REST APIs · Flutter',
    heroCta: { cv: 'Download CV', github: 'GitHub', email: 'Email' },
    portraitAlt: 'Ismail Mohamed, black and white portrait with arms crossed',
    portraitNote: 'Open to backend work',
    stats: {
      years: 'years writing PHP and Laravel for real users, not demos',
      tests: 'automated tests across the systems below',
      repos: 'public repositories on GitHub',
      listings: 'listings live on the Tera directory',
    },
    work: {
      title: 'Selected work',
      note: 'Eleven systems I designed and built. Client work stays private, so the links here are the ones that can be opened.',
      cardLabel: 'Open the project page for',
    },
    articlesPage: {
      eyebrow: 'Articles',
      title: 'Writing',
      lede: 'Notes from building the systems above: the rules that were hard to get right, the decisions behind them, and what I would do differently next time.',
      read: 'Read the article',
      note: 'Every article comes from a system I built and still maintain. The numbers in them are the numbers in the code, not estimates.',
    },
    moreWork: {
      title: 'More work',
      items: [
        {
          name: 'Sakan Al-Amen',
          desc: 'Student housing platform: verified units, booking requests, owner and admin approval, then a contract signed by both sides. Laravel 12, Blade, MySQL.',
        },
        {
          name: 'CareHub',
          desc: 'A 36-page healthcare design rebuilt as a Laravel 12 app on a supplied database schema, with working authentication. Laravel 12, Blade, MySQL.',
        },
        {
          name: 'YouTube pipeline',
          desc: 'Topic to finished video: script, voice, stock images and an FFmpeg render, with Python doing the heavy steps and Laravel queues plus n8n running the sequence.',
        },
        {
          name: 'ICPC 2026 solver',
          desc: 'Toolkit for the Huawei-sponsored optimisation problem on Codeforces 2291: instance parser, scoring through the official checker, and a C++ solver that submitted 854.191.',
        },
        {
          name: 'Products CRUD',
          desc: 'A Livewire table with live search, pagination, modal create and edit forms and a dark mode toggle. Laravel 12, Livewire, Tailwind.',
          href: 'https://github.com/0x15b3f/livewire-crud-product',
        },
      ],
      note: 'Most of these are private repos. The public ones are on',
      noteLink: 'github.com/0x15b3f',
    },
    stack: {
      title: 'Stack',
      note: 'What I reach for, in the order I reach for it.',
      groups: [
        {
          title: 'Backend',
          items: ['PHP', 'Laravel 12', 'Livewire', 'Eloquent', 'Blade', 'REST APIs', 'Sanctum', 'Role-based access'],
        },
        { title: 'Data', items: ['MySQL', 'SQLite', 'Schema design', 'Migrations', 'Seeders', 'Query tuning'] },
        {
          title: 'Frontend & mobile',
          items: ['JavaScript', 'TypeScript', 'Tailwind CSS', 'React', 'Flutter', 'Dart', 'Firebase Cloud Messaging'],
        },
        {
          title: 'Testing & security',
          items: ['Pest', 'PHPUnit', 'OWASP Top 10 review', 'Validation', 'Auth & permissions'],
        },
        { title: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Postman', 'Composer', 'npm', 'Deployment'] },
        { title: 'Also writes', items: ['Python', 'C++', 'SQL', 'HTML', 'CSS'] },
      ],
    },
    about: {
      title: 'About',
      paragraphs: [
        `Returns nearly sank the dairy system I built. A rep could print one, the stock never matched afterwards, and nobody could say which depot the milk left from. The fix was an admin approving every return before it could be printed, which sounds like bureaucracy until you have watched a stock count fail twice in one week. That system now runs on 39 Livewire screens, 14 API routes and 45 tests, and the approval rule is still the part I would defend hardest.`,
        `Most of my work looks like that. PHP and Laravel, one rule the business cares about, and a number that has to come out right at the end. I have been doing it since ${START_YEAR}, from the schema through to the deploy. In the evenings I teach programming and AI to school students at iWeb, where a fifteen-year-old asks why the loop starts at zero, and you find out quickly whether you actually know.`,
      ],
      facts: [
        { label: 'Based in', value: 'Dakahlia, Egypt' },
        { label: 'Working since', value: `${START_YEAR}, freelance and client projects` },
        { label: 'Education', value: 'MET Academy, Information Systems (2020–2024) · ITI software engineering courses (2022–2024)' },
        { label: 'Teaching', value: 'Programming and AI instructor at iWeb, 2026 to now' },
      ],
    },
    contact: {
      title: 'Get in touch',
      lede: 'Open to backend work: a Laravel build from scratch, an API for a mobile app, or taking an existing system the rest of the way. Email or WhatsApp is the fastest way to reach me.',
      emailBtn: 'Email me',
      cvBtn: 'Download CV',
      whatsappBtn: 'WhatsApp',
      rows: [
        { label: 'Email', value: '0x15b3f@gmail.com', href: 'mailto:0x15b3f@gmail.com' },
        {
          label: 'WhatsApp',
          value: '+20 101 628 3173',
          href: 'https://wa.me/201016283173?text=Hi+Ismail%2C+I+found+your+site+and+wanted+to+get+in+touch.',
          external: true,
        },
        { label: 'GitHub', value: 'github.com/0x15b3f', href: 'https://github.com/0x15b3f', external: true },
        { label: 'Facebook', value: 'facebook.com/0x15b3f', href: 'https://facebook.com/0x15b3f', external: true },
        { label: 'CV', value: 'Download the PDF', href: '/assets/ismail-mohamed-cv.pdf', download: true },
      ],
    },
    footer: {
      name: 'Ismail Mohamed · 0x15b3f',
      note: 'Next.js and hand-written CSS, exported as static files.',
      top: 'Back to top',
    },
    projectPage: {
      back: '← All work',
      project: 'Project',
      contents: 'What is in it',
      install: 'Install',
      screens: 'Screens',
      writing: 'Writing about it',
    },
  },
  ar: {
    htmlLang: 'ar',
    title: 'إسماعيل محمد — مهندس برمجيات، PHP و Laravel',
    titleTemplate: '%s — إسماعيل محمد',
    description:
      'مطور Laravel في مصر. أبني أنظمة فواتير ومخزون وطلبات بـ Livewire و MySQL، وواجهات REST لتطبيقات Flutter، والاختبارات التي تحفظ الأرقام.',
    keywords: [
      'مطور لارافيل',
      'مطور باك اند مصر',
      'مطور php',
      'لارافيل مصر',
      'تطوير api',
      'باك اند فلاتر',
      'نظام إدارة مخزون',
    ],
    pageMeta: {
      about: {
        title: 'عني — مطور باك اند في مصر',
        h1: 'مطور باك اند في مصر',
        description:
          'مطور باك اند في الدقهلية، مصر. ست سنوات في PHP و Laravel: أنظمة أعمال، وواجهات REST لتطبيقات Flutter، وقاعدة البيانات التي تحمل الاثنين. وأدرّس البرمجة أيضًا.',
        keywords: ['مطور لارافيل', 'مطور باك اند مصر', 'مطور php', 'لارافيل', 'قواعد بيانات', 'واجهات api'],
      },
      services: {
        title: 'خدمات تطوير Laravel',
        h1: 'خدمات تطوير Laravel',
        description:
          'عمل Laravel من أوله إلى آخره: نظام أعمال من الصفر، أو API لتطبيق موبايل، أو استلام كود كتبه غيرك، أو مراجعة أمان وصحة حسابات.',
        keywords: ['تطوير لارافيل', 'مطور لارافيل مصر', 'تطوير api', 'باك اند فلاتر', 'مراجعة أمان', 'livewire'],
      },
      work: {
        title: 'أنظمة ومشاريع Laravel',
        h1: 'مشاريع Laravel',
        description:
          'أحد عشر نظامًا صممتها وبنيتها: لوحة إدارة عربية على Next.js، وفواتير ومخزون لمصنع ألبان، وبوابات دفع لمصر، وكاشير، ودليل خدمات قرية.',
        keywords: ['مشاريع لارافيل', 'أعمال لارافيل', 'نظام فواتير', 'إدارة مخزون', 'بوابة دفع مصر', 'نظام كاشير'],
      },
      contact: {
        title: 'تواصل — مطور Laravel للعمل الحر',
        h1: 'تواصل',
        description:
          'راسلني بالبريد أو واتساب للحديث عن عمل في Laravel: بناء جديد، أو API لتطبيق موبايل، أو إكمال نظام بدأه غيرك. من مصر، وأعمل عن بُعد.',
        keywords: ['توظيف مطور لارافيل', 'مطور لارافيل مصر', 'مطور باك اند', 'عمل حر لارافيل'],
      },
    },
    ogTitle: 'إسماعيل محمد — مهندس برمجيات',
    ogDescription:
      'أنظمة أعمال بـ Laravel: فواتير ومخزون وطلبات، وواجهات REST ولوحات تحكم واختبارات وتطبيقات Flutter.',
    skip: 'تخطَّ إلى المحتوى',
    nav: { services: 'الخدمات', work: 'أعمالي', articles: 'مقالات', stack: 'التقنيات', about: 'عني', contact: 'تواصل' },
    navLabel: 'الأقسام',
    cv: 'تحميل السيرة الذاتية',
    cvShort: 'السيرة',
    themeLabel: 'تبديل الوضع',
    langLabel: 'Switch to English',
    openMenu: 'فتح قائمة الأقسام',
    closeMenu: 'إغلاق قائمة الأقسام',
    langSwitch: 'EN',
    eyebrow: 'مطور Laravel في مصر · الدقهلية',
    lede: 'مطور Laravel في مصر. معظم شغلي هو الجزء الممل في الشركة: الفاتورة اللي لازم تطابق المخزن، والمرتجع اللي المندوب ما يقدرش يطبعه قبل موافقة الأدمن، والصلاحية اللي بتمنع مدير فرع من إنه يفتح عملاء فرع تاني. شغل مش لامع، لكنه معظم اللي الشركة ماشية بيه. أكتب الـ API وشاشات الإدارة، وأكتب الاختبارات اللي بتحفظ الإجماليات. ولو الفريق محتاج تطبيق موبايل، أبني عميل Flutter كمان.',
    stackline: 'PHP · Laravel 12 · Livewire · MySQL · REST APIs · Flutter',
    heroCta: { cv: 'تحميل السيرة', github: 'GitHub', email: 'البريد' },
    portraitAlt: 'إسماعيل محمد، صورة شخصية بالأبيض والأسود وذراعاه مضمومتان',
    portraitNote: 'متاح للعمل في تطوير الأنظمة',
    stats: {
      years: 'سنوات في كتابة PHP و Laravel لمستخدمين حقيقيين، لا لعروض تجريبية',
      tests: 'اختبارًا آليًا على الأنظمة بالأسفل',
      repos: 'مستودعًا عامًا على GitHub',
      listings: 'خدمة منشورة على دليل تيره',
    },
    work: {
      title: 'أعمال مختارة',
      note: 'أحد عشر نظامًا صممتها وبنيتها. أعمال العملاء تبقى خاصة، فالمعروض هنا هو الروابط اللي تنفع تفتحها.',
      cardLabel: 'افتح صفحة مشروع',
    },
    articlesPage: {
      eyebrow: 'مقالات',
      title: 'كتابات',
      lede: 'ملاحظات من بناء الأنظمة اللي فوق: القواعد اللي كان صعب ضبطها، والقرارات اللي وراها، واللي هعمله بشكل مختلف المرة الجاية.',
      read: 'اقرا المقال',
      note: 'كل مقال خارج من نظام بنيته ولسه بصيانته. والأرقام اللي فيه هي أرقام الكود، مش تقديرات.',
    },
    moreWork: {
      title: 'أعمال أخرى',
      items: [
        {
          name: 'سكن الأمين',
          desc: 'منصة سكن طلابي: وحدات موثّقة، وطلبات حجز، وموافقة المالك والإدارة، ثم عقد يوقّعه الطرفان. Laravel 12 و Blade و MySQL.',
        },
        {
          name: 'CareHub',
          desc: 'تصميم رعاية صحية من 36 صفحة أُعيد بناؤه كتطبيق Laravel 12 على مخطط قاعدة بيانات مُسلَّم، مع مصادقة تعمل. Laravel 12 و Blade و MySQL.',
        },
        {
          name: 'خط إنتاج الفيديو',
          desc: 'من الموضوع إلى فيديو جاهز: نص، وتعليق صوتي، وصور، ومونتاج بـ FFmpeg، مع Python في الخطوات الثقيلة وطوابير Laravel و n8n لإدارة التسلسل.',
        },
        {
          name: 'حل مسألة ICPC 2026',
          desc: 'أدوات لمسألة التحسين المدعومة من هواوي على Codeforces 2291: قارئ للمدخلات، وتقييم عبر الحكم الرسمي، وحل بـ C++ سجّل 854.191.',
        },
        {
          name: 'Products CRUD',
          desc: 'جدول Livewire ببحث فوري وتقسيم صفحات ونوافذ إنشاء وتعديل وزر للوضع الليلي. Laravel 12 و Livewire و Tailwind.',
          href: 'https://github.com/0x15b3f/livewire-crud-product',
        },
      ],
      note: 'معظم هذه المستودعات خاصة. العام منها على',
      noteLink: 'github.com/0x15b3f',
    },
    stack: {
      title: 'التقنيات',
      note: 'ما أرجع إليه، بالترتيب الذي أرجع به إليه.',
      groups: [
        {
          title: 'الخادم',
          items: ['PHP', 'Laravel 12', 'Livewire', 'Eloquent', 'Blade', 'REST APIs', 'Sanctum', 'صلاحيات حسب الدور'],
        },
        { title: 'البيانات', items: ['MySQL', 'SQLite', 'تصميم المخطط', 'Migrations', 'Seeders', 'تحسين الاستعلامات'] },
        {
          title: 'الواجهة والموبايل',
          items: ['JavaScript', 'TypeScript', 'Tailwind CSS', 'React', 'Flutter', 'Dart', 'Firebase Cloud Messaging'],
        },
        { title: 'الاختبار والأمان', items: ['Pest', 'PHPUnit', 'مراجعة OWASP Top 10', 'التحقق من المدخلات', 'المصادقة والصلاحيات'] },
        { title: 'الأدوات', items: ['Git', 'GitHub', 'Docker', 'Postman', 'Composer', 'npm', 'النشر'] },
        { title: 'أكتب أيضًا', items: ['Python', 'C++', 'SQL', 'HTML', 'CSS'] },
      ],
    },
    about: {
      title: 'عني',
      paragraphs: [
        `المرتجعات كادت تغرق نظام مصنع الألبان اللي بنيته. المندوب كان يقدر يطبع مرتجع، والمخزون ما يطابقش بعدها، ومحدش يعرف الشحنة طلعت من أنهي مخزن. الحل كان إن الأدمن يوافق على كل مرتجع قبل الطباعة، وده يبان روتين زيادة لحد ما تشوف جرد بيفشل مرتين في أسبوع. النظام دلوقتي 39 شاشة Livewire و14 مسار API و45 اختبار، وقاعدة الموافقة لسه هي الحاجة اللي هدافع عنها.`,
        `معظم شغلي شبه ده. PHP و Laravel، وقاعدة واحدة الشركة مهتمة بيها، ورقم لازم يطلع صح في الآخر. بعمل ده من ${START_YEAR}، من المخطط لحد النشر. وبالليل بدرّس برمجة وذكاء اصطناعي لطلاب مدارس في iWeb، وهناك طالب عنده خمسطاشر سنة يسألك ليه الـ loop بتبدأ من صفر، وتعرف بسرعة إذا كنت فاهم ولا لأ.`,
      ],
      facts: [
        { label: 'المقر', value: 'الدقهلية، مصر' },
        { label: 'أعمل منذ', value: `${START_YEAR}، عمل حر ومشاريع عملاء` },
        { label: 'التعليم', value: 'أكاديمية MET، نظم المعلومات (2020–2024) · دورات هندسة البرمجيات في ITI (2022–2024)' },
        { label: 'التدريس', value: 'مدرّس برمجة وذكاء اصطناعي في iWeb، 2026 حتى الآن' },
      ],
    },
    contact: {
      title: 'تواصل معي',
      lede: 'متاح لعمل في تطوير الأنظمة: بناء Laravel من الصفر، أو API لتطبيق موبايل، أو إكمال نظام قائم إلى آخره. البريد أو واتساب أسرع طريقة للوصول إليّ.',
      emailBtn: 'راسلني بالبريد',
      cvBtn: 'تحميل السيرة',
      whatsappBtn: 'واتساب',
      rows: [
        { label: 'البريد', value: '0x15b3f@gmail.com', href: 'mailto:0x15b3f@gmail.com' },
        {
          label: 'واتساب',
          value: '+20 101 628 3173',
          href: 'https://wa.me/201016283173?text=Hi+Ismail%2C+I+found+your+site+and+wanted+to+get+in+touch.',
          external: true,
        },
        { label: 'GitHub', value: 'github.com/0x15b3f', href: 'https://github.com/0x15b3f', external: true },
        { label: 'فيسبوك', value: 'facebook.com/0x15b3f', href: 'https://facebook.com/0x15b3f', external: true },
        { label: 'السيرة', value: 'تحميل ملف PDF', href: '/assets/ismail-mohamed-cv.pdf', download: true },
      ],
    },
    footer: {
      name: 'إسماعيل محمد · 0x15b3f',
      note: 'Next.js و CSS مكتوب يدويًا، يُصدَّر كملفات ثابتة.',
      top: 'إلى الأعلى',
    },
    projectPage: {
      back: '→ كل الأعمال',
      project: 'مشروع',
      contents: 'ما يحتويه',
      install: 'التثبيت',
      screens: 'شاشات',
      writing: 'مقالات عنه',
    },
  },
};
