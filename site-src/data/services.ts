import type { Locale } from './copy';

export type ServiceItem = { title: string; body: string; points: string[] };

export type ServicesCopy = {
  eyebrow: string;
  title: string;
  lede: string;
  items: ServiceItem[];
  closing: { title: string; body: string; cta: string };
};

export const services: Record<Locale, ServicesCopy> = {
  en: {
    eyebrow: 'Services',
    title: 'What I build',
    lede: 'Backend work, end to end: the database, the API, the screens the staff actually use, and the tests that keep them honest. If a phone app is part of the job, I build the Flutter client too.',
    items: [
      {
        title: 'A Laravel system from scratch',
        body: 'A business runs on rules, and the software has to hold them. I start from the schema and work outward: invoices that add up, stock that balances, permissions that do not leak.',
        points: [
          'Database design and migrations',
          'Admin panel in Livewire or Blade',
          'PDF invoices, exports and reports',
          'Seeded demo data so you can see it before it is finished',
        ],
      },
      {
        title: 'An API for a mobile app',
        body: 'A Laravel API with token auth that a Flutter or React Native client can live on: predictable responses, pagination that holds, and error shapes the app can render.',
        points: [
          'REST endpoints with Sanctum tokens',
          'Role-based access, checked per record',
          'Versioned, documented in Postman',
          'The Flutter client, if you need it built',
        ],
      },
      {
        title: 'Taking over a system that already exists',
        body: 'The hardest work is usually in code someone else wrote. I read it first, write tests around what it does today, then change it without breaking the parts that work.',
        points: [
          'A written read of the codebase before any change',
          'Tests around the flows that must not break',
          'Performance work on the slow screens and queries',
          'A migration path instead of a rewrite, when a rewrite is not earned',
        ],
      },
      {
        title: 'Security and correctness review',
        body: 'The bugs that cost money are usually boring: a route that skips a permission check, a total that trusts the client, a query that leaks another branch\u2019s rows.',
        points: [
          'OWASP Top 10 pass over the routes and forms',
          'Authorization checked per record, not per page',
          'Validation and mass-assignment review',
          'A short written report with the fixes, not just the findings',
        ],
      },
      {
        title: 'Getting it live',
        body: 'A system is not finished when it runs on your laptop. I deploy it, keep the data safe, and leave the client able to run it without me.',
        points: [
          'Deployment, environment config and backups',
          'Sitemap, metadata and Search Console when the site needs to be found',
          'Handover notes for whoever comes next',
        ],
      },
    ],
    closing: {
      title: 'How it usually runs',
      body: 'A short call about what the business does and where it hurts, then a written scope with what is included and what is not. I build in steps you can look at, and you get the code and the database at the end.',
      cta: 'Tell me about the work',
    },
  },
  ar: {
    eyebrow: 'الخدمات',
    title: 'ما أبنيه',
    lede: 'عمل على الخادم من أوله إلى آخره: قاعدة البيانات، والـ API، والشاشات التي يستخدمها الفريق فعلًا، والاختبارات التي تحفظها. وإن كان في العمل تطبيق موبايل، أبني عميل Flutter أيضًا.',
    items: [
      {
        title: 'نظام Laravel من الصفر',
        body: 'العمل يسير بقواعد، والبرنامج يجب أن يحفظها. أبدأ من المخطط وأتوسّع للخارج: فواتير تُجمع صح، ومخزون يتوازن، وصلاحيات لا تتسرّب.',
        points: [
          'تصميم قاعدة البيانات وملفات الترحيل',
          'لوحة تحكم بـ Livewire أو Blade',
          'فواتير PDF وتصدير وتقارير',
          'بيانات تجريبية لتري النظام قبل أن يكتمل',
        ],
      },
      {
        title: 'واجهة API لتطبيق موبايل',
        body: 'واجهة Laravel بمصادقة بالتوكن يعتمد عليها تطبيق Flutter أو React Native: ردود ثابتة الشكل، وتقسيم صفحات يصمد، وأخطاء يستطيع التطبيق عرضها.',
        points: [
          'مسارات REST بتوكنات Sanctum',
          'صلاحيات حسب الدور، مفحوصة لكل سجل',
          'نسخ موثّقة ومجموعة Postman',
          'وتطبيق Flutter إن أردت بنائه',
        ],
      },
      {
        title: 'استلام نظام قائم بالفعل',
        body: 'أصعب العمل غالبًا في كود كتبه غيرك. أقرأه أولًا، وأكتب اختبارات حول ما يفعله اليوم، ثم أغيّره دون كسر ما يعمل.',
        points: [
          'قراءة مكتوبة للكود قبل أي تعديل',
          'اختبارات حول المسارات التي لا يجب أن تنكسر',
          'معالجة البطء في الشاشات والاستعلامات',
          'طريق للترحيل بدل إعادة الكتابة، حين لا تستحق إعادة الكتابة',
        ],
      },
      {
        title: 'مراجعة الأمان وصحة الحسابات',
        body: 'الأخطاء المكلفة عادة مملة: مسار يتخطى فحص صلاحية، أو إجمالي يثق في المتصفح، أو استعلام يسرّب سجلات فرع آخر.',
        points: [
          'مرور على OWASP Top 10 للمسارات والنماذج',
          'تفويض مفحوص لكل سجل، لا لكل صفحة',
          'مراجعة التحقق من المدخلات والتخصيص الجماعي',
          'تقرير مكتوب قصير مع الإصلاحات، لا مجرد الملاحظات',
        ],
      },
      {
        title: 'التشغيل والنشر',
        body: 'النظام لا يكتمل حين يعمل على جهازك. أنشره، وأحفظ البيانات، وأترك العميل قادرًا على تشغيله دوني.',
        points: [
          'النشر وإعدادات البيئة والنسخ الاحتياطي',
          'خريطة الموقع والبيانات الوصفية وSearch Console حين يحتاج الموقع أن يُوجد',
          'ملاحظات تسليم لمن يأتي بعدي',
        ],
      },
    ],
    closing: {
      title: 'كيف يسير العمل عادة',
      body: 'مكالمة قصيرة عن طبيعة العمل وأين يؤلم، ثم نطاق مكتوب بما يشمله وما لا يشمله. أبني على خطوات تستطيع رؤيتها، وتستلم الكود وقاعدة البيانات في النهاية.',
      cta: 'حدّثني عن العمل',
    },
  },
};
