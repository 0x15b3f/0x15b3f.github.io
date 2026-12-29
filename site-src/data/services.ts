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
    lede: 'Backend work, end to end. The database, the API, the screens the staff use every day, and the tests that keep them honest. If a phone app is part of the job, I build the Flutter client too.',
    items: [
      {
        title: 'A Laravel system from scratch',
        body: 'A business runs on rules, and the software has to hold them. I start at the schema and work outward, because a wrong relationship costs a week later. Invoices that add up, stock that balances, permissions that do not leak.',
        points: [
          'Database design and migrations',
          'Admin panel in Livewire or Blade',
          'PDF invoices, exports and reports',
          'Seeded demo data so you can see it before it is finished',
        ],
      },
      {
        title: 'An API for a mobile app',
        body: 'A Laravel API that a Flutter or React Native client can live on. Predictable responses, pagination that still holds when the table grows, and error shapes the app can actually render.',
        points: [
          'REST endpoints with Sanctum tokens',
          'Role-based access, checked per record',
          'Versioned, documented in Postman',
          'The Flutter client, if you need it built',
        ],
      },
      {
        title: 'Taking over a system that already exists',
        body: 'The hardest work is usually in code someone else wrote. I read it first and write tests around what it does today, so the parts that work survive the change.',
        points: [
          'A written read of the codebase before any change',
          'Tests around the flows that must not break',
          'Performance work on the slow screens and queries',
          'A migration path instead of a rewrite, when a rewrite is not earned',
        ],
      },
      {
        title: 'Security and correctness review',
        body: 'The bugs that cost money are boring ones. A route that skips a permission check, a total that trusts the browser, a query that leaks another branch\u2019s rows.',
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
    lede: 'شغل باك اند من أوله لآخره. قاعدة البيانات، والـ API، والشاشات اللي الفريق بيستخدمها كل يوم، والاختبارات اللي بتحفظها. ولو الشغل فيه تطبيق موبايل، أبني عميل Flutter كمان.',
    items: [
      {
        title: 'نظام Laravel من الصفر',
        body: 'العمل ماشي بقواعد، والبرنامج لازم يحفظها. أبدأ من المخطط وأتوسّع للخارج، لأن علاقة غلط في الجداول بتكلّف أسبوع بعدين. فواتير تُجمع صح، ومخزون يتوازن، وصلاحيات ما تتسرّبش.',
        points: [
          'تصميم قاعدة البيانات وملفات الترحيل',
          'لوحة تحكم بـ Livewire أو Blade',
          'فواتير PDF وتصدير وتقارير',
          'بيانات تجريبية لتري النظام قبل أن يكتمل',
        ],
      },
      {
        title: 'واجهة API لتطبيق موبايل',
        body: 'واجهة Laravel يقدر تطبيق Flutter أو React Native يعتمد عليها. ردود ثابتة الشكل، وتقسيم صفحات بيصمد لما الجدول يكبر، وأخطاء التطبيق يقدر يعرضها.',
        points: [
          'مسارات REST بتوكنات Sanctum',
          'صلاحيات حسب الدور، مفحوصة لكل سجل',
          'نسخ موثّقة ومجموعة Postman',
          'وتطبيق Flutter إن أردت بنائه',
        ],
      },
      {
        title: 'استلام نظام قائم بالفعل',
        body: 'أصعب الشغل غالبًا في كود كتبه غيرك. أقرأه الأول، وأكتب اختبارات حول اللي بيعمله النهارده، عشان اللي شغال يفضل شغال بعد التغيير.',
        points: [
          'قراءة مكتوبة للكود قبل أي تعديل',
          'اختبارات حول المسارات التي لا يجب أن تنكسر',
          'معالجة البطء في الشاشات والاستعلامات',
          'طريق للترحيل بدل إعادة الكتابة، حين لا تستحق إعادة الكتابة',
        ],
      },
      {
        title: 'مراجعة الأمان وصحة الحسابات',
        body: 'الأخطاء اللي بتكلّف فلوس مملة. مسار بيتخطى فحص صلاحية، أو إجمالي بيثق في المتصفح، أو استعلام بيسرّب سجلات فرع تاني.',
        points: [
          'مرور على OWASP Top 10 للمسارات والنماذج',
          'تفويض مفحوص لكل سجل، لا لكل صفحة',
          'مراجعة التحقق من المدخلات والتخصيص الجماعي',
          'تقرير مكتوب قصير مع الإصلاحات، لا مجرد الملاحظات',
        ],
      },
      {
        title: 'التشغيل والنشر',
        body: 'النظام ما يكتملش لما يشتغل على جهازك. أنشره، وأحفظ البيانات، وأسيب العميل قادر يشغّله من غيري.',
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
