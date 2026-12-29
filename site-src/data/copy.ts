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
      'Software engineer working in PHP and Laravel. Business systems for invoicing, inventory and orders, REST APIs for Flutter clients, and the tests behind them.',
    ogTitle: 'Ismail Mohamed — Software Engineer',
    ogDescription:
      'Laravel systems for invoicing, inventory and orders. REST APIs, admin panels, tests and Flutter clients.',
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
    eyebrow: 'Software engineer · Dakahlia, Egypt',
    lede: 'I build Laravel systems that businesses actually run on: invoicing, stock, orders and roles, with REST APIs for Flutter clients and the tests that keep the numbers right.',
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
      note: 'Ten systems I designed and built. Client work stays private, so the links are the ones that can be opened.',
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
        `I work in PHP and Laravel, mostly on business software where the rules matter: invoices that have to add up, stock that has to balance, roles that must not leak. Since ${START_YEAR} I\u2019ve taken projects from schema to deployment: database design, API, admin panel, tests, security review. When the job needs a phone app, I build the Flutter client too.`,
        'I also teach programming and artificial intelligence to preparatory and secondary students at iWeb, which is the fastest way to find out whether you really understand something. When there\u2019s a contest worth entering, I enter it.',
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
      'مهندس برمجيات يعمل بـ PHP و Laravel. أنظمة أعمال للفواتير والمخزون والطلبات، وواجهات REST لتطبيقات Flutter، والاختبارات التي تحفظ الأرقام.',
    ogTitle: 'إسماعيل محمد — مهندس برمجيات',
    ogDescription:
      'أنظمة Laravel للفواتير والمخزون والطلبات. واجهات REST ولوحات تحكم واختبارات وتطبيقات Flutter.',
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
    eyebrow: 'مهندس برمجيات · الدقهلية، مصر',
    lede: 'أبني أنظمة Laravel تعمل عليها شركات فعلًا: فواتير ومخزون وطلبات وصلاحيات، مع واجهات REST لتطبيقات Flutter، والاختبارات التي تحفظ الأرقام.',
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
      note: 'عشرة أنظمة صممتها وبنيتها. أعمال العملاء تبقى خاصة، فما هنا هو الروابط التي يمكن فتحها.',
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
        `أعمل بـ PHP و Laravel، وغالبًا على برمجيات أعمال تكون فيها القواعد هي المهم: فواتير يجب أن تُجمع صح، ومخزون يجب أن يتوازن، وصلاحيات لا يجب أن تتسرّب. منذ ${START_YEAR} آخذ المشاريع من المخطط إلى النشر: تصميم قاعدة البيانات، والـ API، ولوحة التحكم، والاختبارات، ومراجعة الأمان. وحين يحتاج العمل تطبيق موبايل، أبني عميل Flutter أيضًا.`,
        'أدرّس كذلك البرمجة والذكاء الاصطناعي لطلاب الإعدادي والثانوي في iWeb، وهي أسرع طريقة لتعرف إن كنت تفهم الشيء فعلًا. وحين تظهر مسابقة تستحق، أشارك فيها.',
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
