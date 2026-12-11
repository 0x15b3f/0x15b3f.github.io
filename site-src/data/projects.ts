import type { Locale } from './copy';

export type Shot = { src: string; alt: string; caption: string; wide?: boolean };
export type ProjectLink = { label: string; href: string; external?: boolean };

export type ProjectCopy = {
  kicker: string;
  title: string;
  alt?: string;
  sub: string;
  chips: string[];
  links: ProjectLink[];
  body: string[];
  contents: string[];
  shots: Shot[];
  note: string;
  cardAlt: string;
};

export type Project = {
  slug: string;
  num: string;
  card: string;
  install?: string;
  copy: Record<Locale, ProjectCopy>;
};

const EMAIL = 'mailto:0x15b3f@gmail.com';
const MARKETPLACE = 'https://marketplace.visualstudio.com/items?itemName=0x15b3f.phpstorm-darcula-ismail';
const TERA_LIVE = 'https://tera-app.infinityfree.me/';
const TERA_CODE = 'https://github.com/0x15b3f/tera-community';
const NADAH_SITE = 'https://nadah.alwaysdata.net/site/';
const NADAH_EN = 'https://nadah.alwaysdata.net/site/en/';

export const projects: Project[] = [
  {
    slug: 'durra',
    num: '01',
    card: '/assets/shots/durra-products.jpg',
    copy: {
      en: {
        kicker: 'Client work',
        title: 'Durra',
        alt: 'درّة',
        sub: 'Sales, inventory and accounting system',
        chips: ['Laravel 12', 'Livewire', 'MySQL', 'REST API', 'Flutter'],
        links: [{ label: 'Ask me about it', href: `${EMAIL}?subject=Durra` }],
        body: [
          'Durra is the back office of a dairy manufacturer: the place where invoices, stock, returns, customer debts and staff shifts live. The sales reps work from a Flutter app on the road; the office works from the web screens.',
          'It was built as a product rather than a one-off. The system name, company details and VAT rate come from configuration, so the same code serves another company with its own data.',
          'The part that took the longest was the rules: returns an admin has to approve before a rep can print them, credit limits that block a sale, invoice numbers that stay sequential, and vehicle and route details that show on the admin\u2019s copy but never on the printed invoice the customer gets.',
        ],
        contents: [
          '39 Livewire screens and 14 API routes',
          'Five roles (admin, seller, branch, rep, customer) with record-level ownership checks',
          'Sale, purchase and return invoices as PDF and UBL XML, with a company logo',
          'Stock counts, shifts, vehicles and routes, customer debts, VAT reports and analytics charts',
          'Cash or wallet payment with a receipt photo, and a GPS point recorded per sale',
          '45 automated tests',
        ],
        shots: [
          {
            src: '/assets/shots/durra-products.jpg',
            alt: 'Durra product list with prices, VAT, cost and stock per product',
            caption: 'Products — sale price, VAT, cost and the balance in every warehouse',
            wide: true,
          },
          {
            src: '/assets/shots/durra-stock.jpg',
            alt: 'Durra stock screen showing quantity and value per product',
            caption: 'Stock — quantity and value per product, with expiry dates flagged',
          },
          {
            src: '/assets/shots/durra-inventory.jpg',
            alt: 'Durra inventory report with a total stock value',
            caption: 'Inventory report — per warehouse, with the total value at the bottom',
          },
          {
            src: '/assets/shots/durra-invoice.jpg',
            alt: 'Durra new sale invoice form with line items and totals',
            caption: 'New sale invoice — customer, payment method, line items and VAT totals',
            wide: true,
          },
        ],
        note: 'There is no public deployment to link to: the repository is private and the system is installed for the client, not on the open web. These four captures come from the demo dataset that ships with the repository (SQLite, seeded with fictional data), run locally on 11 December 2026.',
        cardAlt: 'Durra product list',
      },
      ar: {
        kicker: 'عمل عميل',
        title: 'درّة',
        sub: 'نظام فواتير ومخزون ومحاسبة',
        chips: ['Laravel 12', 'Livewire', 'MySQL', 'REST API', 'Flutter'],
        links: [{ label: 'اسألني عنه', href: `${EMAIL}?subject=Durra` }],
        body: [
          'درّة هي المكتب الخلفي لمصنع ألبان: المكان الذي تعيش فيه الفواتير والمخزون والمرتجعات ومديونيات العملاء وورديات الموظفين. مندوبو البيع يعملون من تطبيق Flutter على الطريق، والمكتب يعمل من شاشات الويب.',
          'بُنيت كمنتج لا كعمل لمرة واحدة. اسم النظام وبيانات الشركة ونسبة الضريبة تأتي من الإعدادات، فيخدم نفس الكود شركة أخرى ببياناتها.',
          'الجزء الذي أخذ أطول وقت هو القواعد: مرتجعات تحتاج موافقة المدير قبل أن يطبعها المندوب، وحدود ائتمان تمنع البيع، وأرقام فواتير تبقى متسلسلة، وبيانات المركبات والخطوط تظهر في نسخة الإدارة ولا تظهر أبدًا في الفاتورة المطبوعة التي يستلمها العميل.',
        ],
        contents: [
          '39 شاشة Livewire و14 مسار API',
          'خمسة أدوار (مدير، بائع، فرع، مندوب، عميل) مع فحص ملكية السجل',
          'فواتير بيع وشراء ومرتجعات بصيغة PDF و UBL XML، مع شعار الشركة',
          'محاضر الجرد والورديات والمركبات والخطوط ومديونيات العملاء وتقارير الضريبة ورسوم التحليلات',
          'دفع نقدي أو محفظة مع صورة إيصال، ونقطة GPS تُسجَّل مع كل عملية بيع',
          '45 اختبارًا آليًا',
        ],
        shots: [
          {
            src: '/assets/shots/durra-products.jpg',
            alt: 'قائمة أصناف درّة مع الأسعار والضريبة والتكلفة والرصيد',
            caption: 'الأصناف — سعر البيع والضريبة والتكلفة والرصيد في كل مخزن',
            wide: true,
          },
          {
            src: '/assets/shots/durra-stock.jpg',
            alt: 'شاشة المخزون في درّة بالكمية والقيمة لكل صنف',
            caption: 'المخزون — الكمية والقيمة لكل صنف، مع تنبيه تواريخ الصلاحية',
          },
          {
            src: '/assets/shots/durra-inventory.jpg',
            alt: 'تقرير المخزون في درّة مع إجمالي قيمة المخزون',
            caption: 'تقرير المخزون — لكل مخزن، والإجمالي في آخر السطر',
          },
          {
            src: '/assets/shots/durra-invoice.jpg',
            alt: 'نموذج فاتورة بيع جديدة في درّة مع البنود والإجماليات',
            caption: 'فاتورة بيع جديدة — العميل وطريقة الدفع والبنود وإجمالي الضريبة',
            wide: true,
          },
        ],
        note: 'لا يوجد نشر عام للربط به: المستودع خاص والنظام مثبَّت عند العميل، لا على الويب المفتوح. هذه اللقطات الأربع من قاعدة البيانات التجريبية المرفقة بالمستودع (SQLite، بيانات وهمية)، شُغّلت محليًا في 11 ديسمبر 2026.',
        cardAlt: 'قائمة أصناف درّة',
      },
    },
  },
  {
    slug: 'tera',
    num: '02',
    card: '/assets/shots/tera-home.jpg',
    copy: {
      en: {
        kicker: 'Live product',
        title: 'Tera',
        alt: 'تيره',
        sub: 'Village services directory',
        chips: ['Laravel 12', 'Livewire', 'MySQL', 'Flutter', 'Firebase'],
        links: [
          { label: 'Visit the live site', href: TERA_LIVE, external: true },
          { label: 'Source', href: TERA_CODE, external: true },
        ],
        body: [
          'Tera lists every service in a village and the towns around it: pharmacies, clinics, restaurants, caf\u00e9s, teachers and tutoring centres, drivers, workshops, mobile shops. More than 450 listings across 22 towns, sorted by how far they are from wherever you are standing.',
          'The admin panel is where the data lives. Every place, teacher, driver, offer and news post is entered there, with a Google Maps link that becomes coordinates, opening hours, a phone number and a category. Nothing on the public site is hard-coded.',
          'I also did the SEO end to end: sitemap, JSON-LD on every place and category page, canonical tags, Search Console, and town plus category landing pages. The site now ranks on page one for local searches.',
          'A Flutter client mirrors the whole thing with Firebase push notifications, and the site installs as a PWA for people who would rather not install an app at all.',
        ],
        contents: [
          'Distance-sorted search that understands Egyptian dialect spellings',
          'An admin panel for places, teachers, drivers, offers, news and QR cards',
          'WhatsApp, call and directions buttons on every listing',
          'A security audit that closed eight issues, including a route that let any signed-in user act as an administrator',
          'Flutter app for Android with the same pages, data and bottom bar',
        ],
        shots: [
          {
            src: '/assets/shots/tera-home.jpg',
            alt: 'Tera home page with search, categories and the app prompt',
            caption: 'Home — search, categories and the app prompt',
            wide: true,
          },
          {
            src: '/assets/shots/tera-category.jpg',
            alt: 'Tera restaurants page with town filters and distance-sorted listings',
            caption: 'Restaurants — town filters and distance-sorted listings',
          },
          {
            src: '/assets/shots/tera-nearby.jpg',
            alt: 'Tera nearby page with a map, town picker and what is open now',
            caption: 'Nearby — map, town picker and what is open now',
          },
          {
            src: '/assets/shots/tera-phone.jpg',
            alt: 'The Tera home page on a 390 pixel wide phone screen',
            caption: 'The same home page at 390px',
          },
        ],
        note: 'All four captures are from the live site on 11 December 2026.',
        cardAlt: 'Tera home page',
      },
      ar: {
        kicker: 'منتج يعمل',
        title: 'تيره',
        sub: 'دليل خدمات القرية',
        chips: ['Laravel 12', 'Livewire', 'MySQL', 'Flutter', 'Firebase'],
        links: [
          { label: 'زيارة الموقع', href: TERA_LIVE, external: true },
          { label: 'الكود', href: TERA_CODE, external: true },
        ],
        body: [
          'تيره تجمع كل خدمة في القرية والقرى حولها: صيدليات وعيادات ومطاعم ومقاهي ومدرسين ومراكز دروس وسائقين وورش ومحلات متنقلة. أكثر من 450 خدمة في 22 قرية، مرتّبة حسب بُعدها عن مكانك.',
          'لوحة التحكم هي مكان البيانات. كل مكان ومدرس وسائق وعرض وخبر يُدخل من هناك، برابط خرائط جوجل يتحول إلى إحداثيات، ومواعيد عمل، ورقم هاتف، وتصنيف. لا شيء على الموقع العام مكتوب يدويًا.',
          'وأنجزت تحسين محركات البحث من أوله إلى آخره: خريطة الموقع، وJSON-LD على كل صفحة مكان وتصنيف، ووسوم canonical، وSearch Console، وصفحات هبوط للقرية والتصنيف. الموقع الآن في الصفحة الأولى لعمليات البحث المحلية.',
          'وتطبيق Flutter يعكس الموقع بالكامل مع إشعارات Firebase، والموقع يُثبَّت كتطبيق ويب لمن لا يريد تثبيت تطبيق أصلًا.',
        ],
        contents: [
          'بحث مرتّب بالمسافة يفهم طريقة كتابة الكلمات في اللهجة المصرية',
          'لوحة تحكم للأماكن والمدرسين والسائقين والعروض والأخبار وكروت QR',
          'أزرار واتساب واتصال واتجاهات على كل خدمة',
          'مراجعة أمنية أغلقت ثمانية ثغرات، منها مسار كان يسمح لأي مستخدم مسجّل بالتصرف كمدير',
          'تطبيق Flutter لأندرويد بنفس الصفحات والبيانات والشريط السفلي',
        ],
        shots: [
          {
            src: '/assets/shots/tera-home.jpg',
            alt: 'الصفحة الرئيسية لتيره مع البحث والتصنيفات ودعوة تحميل التطبيق',
            caption: 'الرئيسية — البحث والتصنيفات ودعوة تحميل التطبيق',
            wide: true,
          },
          {
            src: '/assets/shots/tera-category.jpg',
            alt: 'صفحة المطاعم في تيره مع فلاتر القرى وقائمة مرتّبة بالمسافة',
            caption: 'المطاعم — فلاتر القرى وقائمة مرتّبة بالمسافة',
          },
          {
            src: '/assets/shots/tera-nearby.jpg',
            alt: 'صفحة القريب في تيره مع الخريطة واختيار القرية والمفتوح الآن',
            caption: 'القريب — الخريطة واختيار القرية والمفتوح الآن',
          },
          {
            src: '/assets/shots/tera-phone.jpg',
            alt: 'الصفحة الرئيسية لتيره على شاشة هاتف بعرض 390 بكسل',
            caption: 'نفس الصفحة الرئيسية على عرض 390 بكسل',
          },
        ],
        note: 'اللقطات الأربع من الموقع المباشر في 11 ديسمبر 2026.',
        cardAlt: 'الصفحة الرئيسية لتيره',
      },
    },
  },
  {
    slug: 'nadah',
    num: '03',
    card: '/assets/shots/nadah-home.jpg',
    copy: {
      en: {
        kicker: 'Product',
        title: 'Nadah',
        alt: 'ندّه',
        sub: 'QR alerts for vehicles',
        chips: ['Laravel 12', 'Sanctum', 'Pest', 'Flutter'],
        links: [
          { label: 'Visit the site', href: NADAH_SITE, external: true },
          { label: 'English version', href: NADAH_EN, external: true },
        ],
        body: [
          'Nadah is a QR sticker for a vehicle. Someone who needs the owner, because the tyre is flat, the lights are on or the car is blocking a gate, scans the sticker, picks a reason, and the owner gets the alert without their phone number ever being shown.',
          'The reply travels the other way: the visitor sees it in the browser, and on WhatsApp if they left a number. Stickers are ordered for cars, motorcycles, trucks, microbuses, buses and tuk-tuks.',
          'Behind it sits a Laravel 12 API with Sanctum tokens, a 14-table schema, and a Flutter app of ten Arabic screens. The scan, alert and reply flow is covered by 41 tests.',
          'The site around it is bilingual: ten pages in Arabic and ten in English, each with its own language switch, dark mode and install page for the Android build.',
        ],
        contents: [
          'Owner phone number hidden by default, revealed only if the owner chooses',
          'Public scan page that works in a browser before the app is installed',
          'Reason list tuned to how people actually park in Egypt',
          '41 automated tests across the API',
          'Arabic and English site, generated from one set of content',
        ],
        shots: [
          {
            src: '/assets/shots/nadah-home.jpg',
            alt: 'Nadah Arabic home page with the phone mockup and the sticker explanation',
            caption: 'Home — Arabic, right to left, with the sticker explainer',
            wide: true,
          },
          {
            src: '/assets/shots/nadah-en.jpg',
            alt: 'Nadah English home page',
            caption: 'The same page in English',
            wide: true,
          },
          {
            src: '/assets/shots/nadah-how.jpg',
            alt: 'Nadah how it works page with the three steps',
            caption: 'How it works — scan, alert, reply',
            wide: true,
          },
          {
            src: '/assets/shots/nadah-download.jpg',
            alt: 'Nadah download page with the Android version and install steps',
            caption: 'Download — the Android build and the install steps',
            wide: true,
          },
        ],
        note: 'Captured from the public site on 11 December 2026. The Flutter app itself needs an Android device, so these are the web pages rather than the app screens.',
        cardAlt: 'Nadah home page',
      },
      ar: {
        kicker: 'منتج',
        title: 'ندّه',
        sub: 'تنبيهات QR للمركبات',
        chips: ['Laravel 12', 'Sanctum', 'Pest', 'Flutter'],
        links: [
          { label: 'زيارة الموقع', href: NADAH_SITE, external: true },
          { label: 'النسخة الإنجليزية', href: NADAH_EN, external: true },
        ],
        body: [
          'ندّه ملصق QR على المركبة. من يحتاج صاحبها — لأن الإطار مفرّغ أو الأنوار مفتوحة أو السيارة تسدّ مدخلًا — يمسح الملصق، ويختار السبب، فيصل التنبيه لصاحب المركبة دون أن يظهر رقم هاتفه أبدًا.',
          'والردّ يسير في الاتجاه الآخر: يراه الزائر في المتصفح، وعلى واتساب إن ترك رقمًا. والملصقات تُطلب للسيارات والدراجات والشاحنات والميكروباصات والأتوبيسات والتوك توك.',
          'خلف ذلك واجهة Laravel 12 بتوكنات Sanctum، ومخطط من 14 جدولًا، وتطبيق Flutter من عشر شاشات عربية. ومسار المسح والتنبيه والرد مغطّى بـ41 اختبارًا.',
          'والموقع حوله بلغتين: عشر صفحات بالعربية وعشر بالإنجليزية، لكل منها مبدّل لغتها ووضعها الليلي وصفحة تثبيت نسخة أندرويد.',
        ],
        contents: [
          'رقم صاحب المركبة مخفي افتراضيًا، ويظهر فقط إن اختار هو ذلك',
          'صفحة مسح عامة تعمل في المتصفح قبل تثبيت التطبيق',
          'قائمة أسباب مبنية على طريقة الوقوف الفعلية في مصر',
          '41 اختبارًا آليًا على الواجهة',
          'موقع عربي وإنجليزي يُولَّد من محتوى واحد',
        ],
        shots: [
          {
            src: '/assets/shots/nadah-home.jpg',
            alt: 'الصفحة الرئيسية العربية لندّه مع صورة الهاتف وشرح الملصق',
            caption: 'الرئيسية — عربية من اليمين إلى اليسار مع شرح الملصق',
            wide: true,
          },
          {
            src: '/assets/shots/nadah-en.jpg',
            alt: 'الصفحة الرئيسية الإنجليزية لندّه',
            caption: 'نفس الصفحة بالإنجليزية',
            wide: true,
          },
          {
            src: '/assets/shots/nadah-how.jpg',
            alt: 'صفحة كيف يعمل في ندّه مع الخطوات الثلاث',
            caption: 'كيف يعمل — مسح، تنبيه، رد',
            wide: true,
          },
          {
            src: '/assets/shots/nadah-download.jpg',
            alt: 'صفحة تحميل ندّه مع إصدار أندرويد وخطوات التثبيت',
            caption: 'التحميل — نسخة أندرويد وخطوات التثبيت',
            wide: true,
          },
        ],
        note: 'مأخوذة من الموقع العام في 11 ديسمبر 2026. تطبيق Flutter نفسه يحتاج جهاز أندرويد، فهذه صفحات الويب لا شاشات التطبيق.',
        cardAlt: 'الصفحة الرئيسية لندّه',
      },
    },
  },
  {
    slug: 'dawaa',
    num: '04',
    card: '/assets/shots/dawaa-pharmacy.jpg',
    copy: {
      en: {
        kicker: 'Client work',
        title: 'Dawaa',
        alt: 'دوائي',
        sub: 'Pharmacy ordering platform',
        chips: ['Laravel 12', 'Blade', 'MySQL'],
        links: [{ label: 'Ask me about it', href: `${EMAIL}?subject=Dawaa` }],
        body: [
          'Dawaa is the backend behind a 23-page pharmacy design: patients order, doctors write prescriptions, pharmacies fulfil, and the admin sees the whole picture.',
          'Each role gets its own portal with its own layout and its own guard, over a 13-table schema on MySQL 8. Orders move through a fixed lifecycle from request to delivery, and nothing crosses between portals that should not.',
          '23 automated tests cover the flows that would hurt if they broke: registration per role, prescription handling, order state changes and access between portals.',
        ],
        contents: [
          'Four portals: patient, doctor, pharmacy, admin',
          'Prescriptions and orders with a tracked status history',
          'Arabic RTL Blade views built from the client\u2019s own design',
          '23 tests on MySQL 8',
        ],
        shots: [
          {
            src: '/assets/shots/dawaa-register.jpg',
            alt: 'Dawaa patient sign-up form',
            caption: 'Patient sign-up',
          },
          {
            src: '/assets/shots/dawaa-patient.jpg',
            alt: 'Dawaa patient portal sign-in',
            caption: 'Patient portal sign-in',
          },
          {
            src: '/assets/shots/dawaa-doctor.jpg',
            alt: 'Dawaa doctor portal sign-in',
            caption: 'Doctor portal sign-in',
          },
          {
            src: '/assets/shots/dawaa-pharmacy.jpg',
            alt: 'Dawaa pharmacy portal sign-in',
            caption: 'Pharmacy portal sign-in',
          },
        ],
        note: 'No public deployment: the repository is private and the app is not hosted anywhere. These captures are the app running locally on its own schema on 11 December 2026, so what you see is the real Blade views rather than a design file.',
        cardAlt: 'Dawaa pharmacy portal sign-in',
      },
      ar: {
        kicker: 'عمل عميل',
        title: 'دوائي',
        sub: 'منصة طلبات صيدلية',
        chips: ['Laravel 12', 'Blade', 'MySQL'],
        links: [{ label: 'اسألني عنه', href: `${EMAIL}?subject=Dawaa` }],
        body: [
          'دوائي هو الخادم خلف تصميم صيدلية من 23 صفحة: المرضى يطلبون، والأطباء يكتبون الروشتات، والصيدليات تنفّذ، والإدارة ترى الصورة كاملة.',
          'كل دور له بوابته بتصميمها وحارسها الخاص، على مخطط من 13 جدولًا في MySQL 8. والطلبات تمرّ دورة حياة ثابتة من الطلب إلى التسليم، ولا شيء يتسرّب بين البوابات.',
          'و23 اختبارًا آليًا تغطي المسارات التي يؤلم كسرها: التسجيل لكل دور، والتعامل مع الروشتات، وتغيّر حالة الطلب، والوصول بين البوابات.',
        ],
        contents: [
          'أربع بوابات: مريض، طبيب، صيدلية، إدارة',
          'روشتات وطلبات مع سجل حالة متتبَّع',
          'واجهات Blade عربية RTL مبنية من تصميم العميل نفسه',
          '23 اختبارًا على MySQL 8',
        ],
        shots: [
          {
            src: '/assets/shots/dawaa-register.jpg',
            alt: 'نموذج إنشاء حساب مريض في دوائي',
            caption: 'إنشاء حساب مريض',
          },
          {
            src: '/assets/shots/dawaa-patient.jpg',
            alt: 'تسجيل دخول بوابة المريض في دوائي',
            caption: 'دخول بوابة المريض',
          },
          {
            src: '/assets/shots/dawaa-doctor.jpg',
            alt: 'تسجيل دخول بوابة الطبيب في دوائي',
            caption: 'دخول بوابة الطبيب',
          },
          {
            src: '/assets/shots/dawaa-pharmacy.jpg',
            alt: 'تسجيل دخول بوابة الصيدلية في دوائي',
            caption: 'دخول بوابة الصيدلية',
          },
        ],
        note: 'لا يوجد نشر عام: المستودع خاص والتطبيق غير مستضاف في أي مكان. هذه اللقطات للتطبيق يعمل محليًا على مخططه في 11 ديسمبر 2026، فما تراه هو واجهات Blade الحقيقية لا ملف تصميم.',
        cardAlt: 'دخول بوابة الصيدلية في دوائي',
      },
    },
  },
  {
    slug: 'phpstorm-theme',
    num: '05',
    card: '/assets/shots/theme-islands.jpg',
    install: 'code --install-extension 0x15b3f.phpstorm-darcula-ismail',
    copy: {
      en: {
        kicker: 'Published',
        title: 'PhpStorm Darcula & Islands',
        sub: 'VS Code theme',
        chips: ['VS Code theme', 'JSON', 'MIT'],
        links: [{ label: 'Get it on the Marketplace', href: MARKETPLACE, external: true }],
        body: [
          'Two dark themes that carry PhpStorm\u2019s colours into VS Code: Darcula, the classic look, and Islands, the default since PhpStorm 2025.3.',
          'VS Code cannot draw the rounded island panels, so Islands reproduces the frame and panel contrast and the full colour set instead of the corner radius. Both themes are generated from the PhpStorm colour schemes and hand-checked against real PHP, Blade and TypeScript files.',
          'Published on the VS Code Marketplace under the publisher 0x15b3f, MIT licensed.',
        ],
        contents: [
          'Two themes in one extension: PhpStorm Islands Dark and PhpStorm Darcula',
          'Built from the PhpStorm colour schemes, token by token',
          'Checked against PHP, Blade and TypeScript files',
          'MIT licensed, published as version 0.2.0',
        ],
        shots: [
          {
            src: '/assets/shots/theme-islands.jpg',
            alt: 'VS Code running the PhpStorm Islands Dark theme on a Laravel controller',
            caption: 'Islands Dark on a Laravel controller',
            wide: true,
          },
          {
            src: '/assets/shots/theme-darcula.jpg',
            alt: 'VS Code running the PhpStorm Darcula theme on a Blade view',
            caption: 'Darcula on a Blade view',
            wide: true,
          },
        ],
        note: 'Both captures are VS Code 1.150.0 on Linux with the extension installed from the Marketplace, on 11 December 2026.',
        cardAlt: 'PhpStorm Islands Dark theme in VS Code',
      },
      ar: {
        kicker: 'منشور',
        title: 'PhpStorm Darcula & Islands',
        sub: 'ثيم لـ VS Code',
        chips: ['ثيم VS Code', 'JSON', 'MIT'],
        links: [{ label: 'احصل عليه من المتجر', href: MARKETPLACE, external: true }],
        body: [
          'ثيمان داكنان ينقلان ألوان PhpStorm إلى VS Code: داركولا، الشكل الكلاسيكي، وآيلاندز، الافتراضي منذ PhpStorm 2025.3.',
          'لا يستطيع VS Code رسم ألواح آيلاندز المستديرة، فيعيد آيلاندز إنتاج تباين الإطار والألواح ومجموعة الألوان كاملة بدل انحناء الزوايا. والثيمان مولَّدان من مخططات ألوان PhpStorm ومُراجَعان يدويًا على ملفات PHP و Blade و TypeScript حقيقية.',
          'منشور على متجر VS Code تحت اسم الناشر 0x15b3f، برخصة MIT.',
        ],
        contents: [
          'ثيمان في إضافة واحدة: PhpStorm Islands Dark و PhpStorm Darcula',
          'مبنيان من مخططات ألوان PhpStorm، رمزًا برمز',
          'مُراجَعان على ملفات PHP و Blade و TypeScript',
          'برخصة MIT، منشور كالإصدار 0.2.0',
        ],
        shots: [
          {
            src: '/assets/shots/theme-islands.jpg',
            alt: 'VS Code بثيم PhpStorm Islands Dark على متحكم Laravel',
            caption: 'Islands Dark على متحكم Laravel',
            wide: true,
          },
          {
            src: '/assets/shots/theme-darcula.jpg',
            alt: 'VS Code بثيم PhpStorm Darcula على واجهة Blade',
            caption: 'Darcula على واجهة Blade',
            wide: true,
          },
        ],
        note: 'اللقطتان من VS Code 1.150.0 على لينكس بعد تثبيت الإضافة من المتجر، في 11 ديسمبر 2026.',
        cardAlt: 'ثيم PhpStorm Islands Dark في VS Code',
      },
    },
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const projectCopy = (project: Project, lang: Locale) => project.copy[lang];
