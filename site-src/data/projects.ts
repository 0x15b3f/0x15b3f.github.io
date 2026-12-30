import type { Locale } from './copy';
import { img } from '../lib/cdn';

export type Shot = { src: string; alt: string; caption: string; wide?: boolean; tall?: boolean };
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
  /** Shown instead of the screenshot gallery, for projects with no real screens. */
  screensLink?: { href: string; label: string };
  note: string;
  cardAlt: string;
};

export type Project = {
  slug: string;
  num: string;
  card: string;
  /** The one link a project card carries: its live site, or its source when there is no site. */
  cardLink?: { href: string; label: { en: string; ar: string } };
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
    card: img('/assets/shots/durra-products.jpg'),
    copy: {
      en: {
        kicker: 'Client work',
        title: 'Durra',
        alt: 'درّة',
        sub: 'Sales, inventory and accounting system',
        chips: ['Laravel 12', 'Livewire', 'MySQL', 'REST API', 'Flutter'],
        links: [{ label: 'Ask me about it', href: `${EMAIL}?subject=Durra` }],
        body: [
          'A dairy manufacturer was running invoices and stock on paper and one shared spreadsheet. Durra replaced that with 39 Livewire screens, 14 API routes and a Flutter app the reps carry on the road.',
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
            src: img('/assets/shots/durra-products.jpg'),
            alt: 'Durra product list with prices, VAT, cost and stock per product',
            caption: 'Products — sale price, VAT, cost and the balance in every warehouse',
            wide: true,
          },
          {
            src: img('/assets/shots/durra-stock.jpg'),
            alt: 'Durra stock screen showing quantity and value per product',
            caption: 'Stock — quantity and value per product, with expiry dates flagged',
          },
          {
            src: img('/assets/shots/durra-inventory.jpg'),
            alt: 'Durra inventory report with a total stock value',
            caption: 'Inventory report — per warehouse, with the total value at the bottom',
          },
          {
            src: img('/assets/shots/durra-invoice.jpg'),
            alt: 'Durra new sale invoice form with line items and totals',
            caption: 'New sale invoice — customer, payment method, line items and VAT totals',
            wide: true,
          },
        ],
        note: 'There is no public deployment to link to: the repository is private and the system is installed for the client, not on the open web. These four captures come from the demo dataset that ships with the repository (SQLite, seeded with fictional data), run locally on 11 December 2026.',
        cardAlt: 'Durra invoicing and inventory system, product list screen',
      },
      ar: {
        kicker: 'عمل عميل',
        title: 'درّة',
        sub: 'نظام فواتير ومخزون ومحاسبة',
        chips: ['Laravel 12', 'Livewire', 'MySQL', 'REST API', 'Flutter'],
        links: [{ label: 'اسألني عنه', href: `${EMAIL}?subject=Durra` }],
        body: [
          'مصنع ألبان كان يدير الفواتير والمخزون على ورق وجدول إكسل واحد، فاستبدلت درّة ذلك بـ39 شاشة Livewire و14 مسار API وتطبيق Flutter يحمله المندوبون في الطريق.',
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
            src: img('/assets/shots/durra-products.jpg'),
            alt: 'قائمة أصناف درّة مع الأسعار والضريبة والتكلفة والرصيد',
            caption: 'الأصناف — سعر البيع والضريبة والتكلفة والرصيد في كل مخزن',
            wide: true,
          },
          {
            src: img('/assets/shots/durra-stock.jpg'),
            alt: 'شاشة المخزون في درّة بالكمية والقيمة لكل صنف',
            caption: 'المخزون — الكمية والقيمة لكل صنف، مع تنبيه تواريخ الصلاحية',
          },
          {
            src: img('/assets/shots/durra-inventory.jpg'),
            alt: 'تقرير المخزون في درّة مع إجمالي قيمة المخزون',
            caption: 'تقرير المخزون — لكل مخزن، والإجمالي في آخر السطر',
          },
          {
            src: img('/assets/shots/durra-invoice.jpg'),
            alt: 'نموذج فاتورة بيع جديدة في درّة مع البنود والإجماليات',
            caption: 'فاتورة بيع جديدة — العميل وطريقة الدفع والبنود وإجمالي الضريبة',
            wide: true,
          },
        ],
        note: 'لا يوجد نشر عام للربط به: المستودع خاص والنظام مثبَّت عند العميل، لا على الويب المفتوح. هذه اللقطات الأربع من قاعدة البيانات التجريبية المرفقة بالمستودع (SQLite، بيانات وهمية)، شُغّلت محليًا في 11 ديسمبر 2026.',
        cardAlt: 'درّة، نظام فواتير ومخزون: شاشة قائمة الأصناف',
      },
    },
  },
  {
    slug: 'tera',
    num: '02',
    card: img('/assets/shots/tera-home.jpg'),
    cardLink: { href: TERA_CODE, label: { en: 'Source on GitHub', ar: 'الكود على GitHub' } },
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
          'Finding a pharmacy at eleven at night in a village is harder than it should be. Tera puts 450 listings across 22 towns behind one search, sorted by how far each one is from where you are standing.',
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
            src: img('/assets/shots/tera-home.jpg'),
            alt: 'Tera home page with search, categories and the app prompt',
            caption: 'Home — search, categories and the app prompt',
            wide: true,
          },
          {
            src: img('/assets/shots/tera-category.jpg'),
            alt: 'Tera restaurants page with town filters and distance-sorted listings',
            caption: 'Restaurants — town filters and distance-sorted listings',
          },
          {
            src: img('/assets/shots/tera-nearby.jpg'),
            alt: 'Tera nearby page with a map, town picker and what is open now',
            caption: 'Nearby — map, town picker and what is open now',
          },
          {
            src: img('/assets/shots/tera-phone.jpg'),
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
          'إنك تلاقي صيدلية الساعة حداشر بالليل في قرية أصعب مما تتخيل. تيره بتحط 450 خدمة في 22 قرية ورا بحث واحد، مرتبة بالمشوار من مكانك.',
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
            src: img('/assets/shots/tera-home.jpg'),
            alt: 'الصفحة الرئيسية لتيره مع البحث والتصنيفات ودعوة تحميل التطبيق',
            caption: 'الرئيسية — البحث والتصنيفات ودعوة تحميل التطبيق',
            wide: true,
          },
          {
            src: img('/assets/shots/tera-category.jpg'),
            alt: 'صفحة المطاعم في تيره مع فلاتر القرى وقائمة مرتّبة بالمسافة',
            caption: 'المطاعم — فلاتر القرى وقائمة مرتّبة بالمسافة',
          },
          {
            src: img('/assets/shots/tera-nearby.jpg'),
            alt: 'صفحة القريب في تيره مع الخريطة واختيار القرية والمفتوح الآن',
            caption: 'القريب — الخريطة واختيار القرية والمفتوح الآن',
          },
          {
            src: img('/assets/shots/tera-phone.jpg'),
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
    card: img('/assets/shots/nadah-home.jpg'),
    cardLink: { href: NADAH_SITE, label: { en: 'Open the site', ar: 'افتح الموقع' } },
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
            src: img('/assets/shots/nadah-home.jpg'),
            alt: 'Nadah Arabic home page with the phone mockup and the sticker explanation',
            caption: 'Home — Arabic, right to left, with the sticker explainer',
            wide: true,
          },
          {
            src: img('/assets/shots/nadah-en.jpg'),
            alt: 'Nadah English home page',
            caption: 'The same page in English',
            wide: true,
          },
          {
            src: img('/assets/shots/nadah-how.jpg'),
            alt: 'Nadah how it works page with the three steps',
            caption: 'How it works — scan, alert, reply',
            wide: true,
          },
          {
            src: img('/assets/shots/nadah-download.jpg'),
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
            src: img('/assets/shots/nadah-home.jpg'),
            alt: 'الصفحة الرئيسية العربية لندّه مع صورة الهاتف وشرح الملصق',
            caption: 'الرئيسية — عربية من اليمين إلى اليسار مع شرح الملصق',
            wide: true,
          },
          {
            src: img('/assets/shots/nadah-en.jpg'),
            alt: 'الصفحة الرئيسية الإنجليزية لندّه',
            caption: 'نفس الصفحة بالإنجليزية',
            wide: true,
          },
          {
            src: img('/assets/shots/nadah-how.jpg'),
            alt: 'صفحة كيف يعمل في ندّه مع الخطوات الثلاث',
            caption: 'كيف يعمل — مسح، تنبيه، رد',
            wide: true,
          },
          {
            src: img('/assets/shots/nadah-download.jpg'),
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
    slug: 'phpstorm-theme',
    num: '04',
    card: img('/assets/shots/theme-islands.jpg'),
    cardLink: { href: MARKETPLACE, label: { en: 'VS Code Marketplace', ar: 'متجر VS Code' } },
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
            src: img('/assets/shots/theme-islands.jpg'),
            alt: 'VS Code running the PhpStorm Islands Dark theme on a Laravel controller',
            caption: 'Islands Dark on a Laravel controller',
            wide: true,
          },
          {
            src: img('/assets/shots/theme-darcula.jpg'),
            alt: 'VS Code running the PhpStorm Darcula theme on a Blade view',
            caption: 'Darcula on a Blade view',
            wide: true,
          },
        ],
        note: 'Both captures are VS Code 1.150.0 on Linux with the extension installed from the Marketplace, on 11 December 2026.',
        cardAlt: 'Darcula-style PhpStorm theme running in VS Code',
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
            src: img('/assets/shots/theme-islands.jpg'),
            alt: 'VS Code بثيم PhpStorm Islands Dark على متحكم Laravel',
            caption: 'Islands Dark على متحكم Laravel',
            wide: true,
          },
          {
            src: img('/assets/shots/theme-darcula.jpg'),
            alt: 'VS Code بثيم PhpStorm Darcula على واجهة Blade',
            caption: 'Darcula على واجهة Blade',
            wide: true,
          },
        ],
        note: 'اللقطتان من VS Code 1.150.0 على لينكس بعد تثبيت الإضافة من المتجر، في 11 ديسمبر 2026.',
        cardAlt: 'ثيم Darcula لـ PhpStorm داخل VS Code',
      },
    },
  },
  {
    slug: 'laravel-egypt-payments',
    num: '05',
    card: img('/assets/shots/egypt-payments-card.jpg'),
    cardLink: { href: 'https://github.com/0x15b3f/laravel-egypt-payments', label: { en: 'Source on GitHub', ar: 'الكود على GitHub' } },
    copy: {
      en: {
      kicker: 'Published',
      title: 'Laravel Egypt Payments',
      sub: 'Egyptian payment gateways in one package',
      chips: ['PHP', 'Laravel', 'Composer', 'Packagist', 'REST APIs'],
      links: [
        { label: 'Source on GitHub', href: 'https://github.com/0x15b3f/laravel-egypt-payments', external: true },
        { label: 'Install from Packagist', href: 'https://packagist.org/packages/0x15b3f/laravel-egypt-payments', external: true },
      ],
      body: [
          'Six Egyptian gateways, six signature schemes, six ways of saying a payment went through. This package puts one interface in front of all of them, so moving from Paymob to Kashier is a line of config.',
        'Each driver implements the same five operations: create a payment, create a payment request or link, refund, fetch the current state, and parse a webhook. When a gateway cannot do one of them the driver throws instead of pretending, and capabilities() tells you before you build on it.',
        'The parts I tested are the parts that break in production: Paymob’s HMAC over its fixed field order, Kashier’s sorted order-hash, Fawry’s comma-joined signature and Stripe’s t=…,v1=… scheme, each against the vector the gateway publishes. Amounts are integer piasters inside the package, and phone numbers are normalised to +20.',
        '1.1.0 added void, because a refund and a void are not the same thing. A refund gives money back on a payment that was captured; a void cancels an authorisation before the capture happens, and Paymob and Kashier both expose it. void() takes a VoidRequest and returns a VoidResult, the same shape as a refund, and capabilities() now reports void: true for those two gateways and false for the rest, so a driver that cannot void throws instead of returning an empty success.',
      ],
      contents: [
        'Six drivers: Paymob, Kashier (cards, wallets and InstaPay), Fawry, Geidea, Stripe and a fake driver for tests',
        'Five operations behind one contract, and capabilities() when a gateway cannot do one',
        'Payment requests and links: Paymob intention links, Kashier sessions, Fawry reference numbers',
        'One webhook route per gateway, signature checked before anything is dispatched, 29 tests',
        'void() on Paymob and Kashier, with capabilities() saying which gateway can do it',
        'Version 1.1.0 on Packagist since 29 December 2026',
      ],
      shots: [
        { src: img('/assets/shots/egypt-payments-code.jpg'), alt: 'One call, the gateway from config', caption: 'One call, the gateway from config' },
        { src: img('/assets/shots/egypt-payments-card.jpg'), alt: 'Six drivers, one composer require', caption: 'Six drivers, one composer require' },
      ],
      note: '',
      cardAlt: 'laravel-egypt-payments on Packagist: Paymob, Kashier, Fawry and Paymob wallets in one API',
      },
      ar: {
      kicker: 'منشور',
      title: 'Laravel Egypt Payments',
      sub: 'بوابات الدفع المصرية في حزمة واحدة',
      chips: ['PHP', 'Laravel', 'Composer', 'Packagist', 'REST APIs'],
      links: [
        { label: 'الكود على GitHub', href: 'https://github.com/0x15b3f/laravel-egypt-payments', external: true },
        { label: 'التثبيت من Packagist', href: 'https://packagist.org/packages/0x15b3f/laravel-egypt-payments', external: true },
      ],
      body: [
          'ست بوابات مصرية، وست طرق توقيع، وست طرق تقول إن الدفع نجح. الحزمة تضع واجهة واحدة أمامها جميعًا، فصار الانتقال من Paymob إلى Kashier سطر إعدادات.',
        'كل سائق ينفّذ العمليات الخمس نفسها: إنشاء دفعة، وإنشاء طلب دفع أو لينك، والاسترجاع، وسؤال البوابة عن حالة دفعة، وقراءة الـwebhook. وحين لا تستطيع بوابة تنفيذ إحداها يرمي السائق استثناءً بدل أن يدّعي النجاح، وتقول لك capabilities() ذلك قبل أن تبني عليه.',
        'والأجزاء التي اختبرتها هي التي تنكسر في الإنتاج: توقيع HMAC عند بايموب بترتيب حقوله الثابت، وتوقيع كاشير المرتّب أبجديًا، وتوقيع فوري المفصول بفواصل، ونمط توقيع سترايب t=…,v1=…، كل واحد مقابل النموذج الذي تنشره البوابة نفسها. والمبالغ داخل الحزمة بالقروش كأعداد صحيحة، وأرقام الهواتف تُوحَّد إلى +20.',
        'والنسخة 1.1.0 أضافت الإلغاء (void)، لأن الاسترجاع والإلغاء ليسا الشيء نفسه. فالاسترجاع يعيد أموالًا من دفعة خُصمت، والإلغاء يلغي تفويضًا قبل الخصم، وPaymob وKashier يعرضانه. تأخذ void() كائن VoidRequest وتعيد VoidResult بالشكل الذي يعيده الاسترجاع، وصارت capabilities() تقول void: true للبوابتين وتقول false لغيرهما، فأي سائق لا يستطيع الإلغاء يرمي استثناءً بدل أن يعيد نجاحًا فارغًا.',
      ],
      contents: [
        'ستة سواق: بايموب، وكاشير (كروت ومحافظ وإنستاپاي)، وفوري، وجيديا، وسترايب، وسائق وهمي للاختبار',
        'خمس عمليات خلف عقد واحد، و capabilities() حين لا تستطيع بوابة تنفيذ إحداها',
        'طلبات ولينكات دفع: لينك نية عند بايموب، وجلسة عند كاشير، ورقم مرجعي عند فوري',
        'مسار webhook لكل بوابة، والتوقيع يُتحقق منه قبل إرسال أي حدث، و29 اختبارًا',
        'الإلغاء void() على بايموب وكاشير، و capabilities() بتقول أي بوابة تقدر عليه',
        'النسخة 1.1.0 على Packagist من 29 ديسمبر 2026',
      ],
      shots: [
        { src: img('/assets/shots/egypt-payments-code.jpg'), alt: 'نداء واحد، والبوابة من الإعدادات', caption: 'نداء واحد، والبوابة من الإعدادات' },
        { src: img('/assets/shots/egypt-payments-card.jpg'), alt: 'ستة سواق، وأمر تثبيت واحد', caption: 'ستة سواق، وأمر تثبيت واحد' },
      ],
      note: '',
      cardAlt: 'laravel-egypt-payments on Packagist: Paymob, Kashier, Fawry and Paymob wallets in one API',
      },
    },
  },
  {
    slug: 'saytar',
    num: '06',
    card: img('/assets/shots/saytar-card.jpg'),
    cardLink: { href: 'https://saytar-site.vercel.app/', label: { en: 'Open the site', ar: 'افتح الموقع' } },
    copy: {
      en: {
      kicker: 'Product',
      title: 'Saytar',
      alt: 'سيطر',
      sub: 'Android control panel for the WE router',
      chips: ['Android', 'Java', 'Networking', 'HTTP', 'AES-256-GCM'],
      links: [
        { label: 'Open the site', href: 'https://saytar-site.vercel.app/', external: true },
      ],
      body: [
        'Saytar is an Android app that does the job of the router page, from the phone: it finds the router on the network, signs in, and shows the line speed, the month\'s usage and every device that is connected.',
        'Any device can be blocked with one tap, and the block happens on the router itself, so it holds even when the phone is not around. The Wi-Fi name and password, content blocking, a limit per device and a speed test live in the same app.',
        'The app talks to the router over its own HTTP interface. Each router model gets its own profile, and the first one is the Huawei HG8145V5 that WE installs. The router password stays in the Android Keystore, encrypted with AES-256-GCM, and never leaves the device.',
      ],
      contents: [
        'Finds the router on the local network and signs in',
        'Current upload and download speed, with daily and weekly usage',
        'Every connected device, with one-click blocking on the router',
        'Wi-Fi name and password, content blocking and a limit per device',
        'Arabic and English, dark and light, phone and tablet',
      ],
      shots: [],
      screensLink: {
        href: 'https://saytar-site.vercel.app/',
        label: 'The screens live on the site: open saytar-site.vercel.app',
      },
      note: '',
      cardAlt: 'Saytar home screen with the router status, current speed and the Wi-Fi code',
      },
      ar: {
      kicker: 'منتج',
      title: 'Saytar',
      alt: 'سيطر',
      sub: 'تطبيق أندرويد للتحكم في راوتر WE',
      chips: ['Android', 'Java', 'Networking', 'HTTP', 'AES-256-GCM'],
      links: [
        { label: 'افتح الموقع', href: 'https://saytar-site.vercel.app/', external: true },
      ],
      body: [
        'سيطر تطبيق أندرويد يعمل عمل صفحة الراوتر، لكن من الموبايل: يجد الراوتر على الشبكة، ويسجّل الدخول، ويعرض سرعة الخط واستهلاك الشهر وكل جهاز متصل.',
        'أي جهاز يُحجب بكبسة واحدة، والحجب يحدث على الراوتر نفسه، فيبقى حتى لو لم يكن الموبايل معك. واسم الواي فاي وكلمة سرها وحجب المحتوى وحد لكل جهاز واختبار السرعة كلها في التطبيق نفسه.',
        'التطبيق يتحدث مع الراوتر عبر واجهته الخاصة. ولكل موديل ملف تعريف خاص، وأولها Huawei HG8145V5 الذي تركّبه WE. وكلمة سر الراوتر تبقى في Android Keystore مشفّرة بـAES-256-GCM، ولا تخرج من الجهاز.',
      ],
      contents: [
        'يجد الراوتر على الشبكة المحلية ويسجّل الدخول',
        'سرعة الرفع والتنزيل الحالية، مع الاستهلاك اليومي والأسبوعي',
        'كل جهاز متصل، مع حجب بكبسة على الراوتر',
        'اسم الواي فاي وكلمة سرها وحجب المحتوى وحد لكل جهاز',
        'اختبار سرعة، وكود QR لمشاركة الواي فاي',
        'عربي وإنجليزي، داكن وفاتح، موبايل وتابلت',
      ],
      shots: [],
      screensLink: {
        href: 'https://saytar-site.vercel.app/',
        label: 'الشاشات على الموقع نفسه: افتح saytar-site.vercel.app',
      },
      note: '',
      cardAlt: 'شاشة سيطر الرئيسية بحالة الراوتر والسرعة وكود الواي فاي',
      },
    },
  },
  {
    slug: 'cashier',
    num: '07',
    card: img('/assets/shots/cashier-till.png'),
    copy: {
      en: {
      kicker: 'Product',
      title: 'Cashier',
      alt: 'كاشير',
      sub: 'Point of sale for cafes, restaurants and game halls',
      chips: ['Web POS', 'Windows desktop', 'Thermal printing', 'QR per product', 'Kiosk & kitchen', 'Dark & light'],
      links: [{ label: 'Ask me about it', href: `${EMAIL}?subject=Cashier` }],
      body: [
          'A cafe taking orders on paper loses track of stock by the end of the week. Cashier keeps the floor, the order, the invoice and the stock in one place, across more than one branch and more than one till.',
        'The printing had to be right: receipts on 58 mm and 80 mm rolls and an A4 invoice, a QR code on every product so the till can scan it, an order that goes straight to a kitchen display, and a kiosk screen where a guest orders for themselves. The owner gets a Telegram message when something happens in the venue, and invoices can go out on WhatsApp.',
        'Behind the till, every item carries its purchase price and its sale price, so the profit margin per item and the charts that follow it come from real numbers. Top sellers, waste, cost of goods and the day-by-day figures sit on one screen. Every screen has a dark and a light mode, in Arabic and English.',
        'It is a product in progress, built for real venues, and I designed and built all of it: the screens, the data behind them, the printing and the Windows version.',
      ],
      contents: [
        'A web POS and a Windows desktop version of the same screens',
        'The floor: open a table, move it or merge it, with each table showing its time, items and total',
        'Stock and invoices: every sale, return and purchase moves the stock',
        'Receipt printing on 58 mm, 80 mm and A4',
        'Purchase price, sale price and profit margin per item, with charts',
        'A QR code per product, scanned at the till',
        'Telegram notifications to the venue owner, and invoices sent on WhatsApp',
        'A self-order kiosk screen and a kitchen display screen',
        'More than one branch and more than one cashier machine on the same data',
        'Reports and analytics as charts, in dark and light mode',
      ],
      shots: [
        {
          src: img('/assets/shots/cashier-till.png'),
          alt: 'Cashier till screen with product categories, the product grid, the open table tab and the total',
          caption: 'The till — categories, the product grid, the open table on the left and the total to pay',
          wide: true,
        },
        {
          src: img('/assets/shots/cashier-floor.png'),
          alt: 'Floor screen with every table as a card showing its state, time, items and total',
          caption: 'The floor — every table with its state, its time, its items and its total',
        },
        {
          src: img('/assets/shots/cashier-analytics.png'),
          alt: 'Analytics screen with sales and profit by day and a table of purchase price, sale price and margin per item',
          caption: 'Analytics — sales and profit by day, and purchase price, sale price and margin per item',
        },
        {
          src: img('/assets/shots/cashier-phone.png'),
          alt: 'The same till on a phone screen, with the product grid above and the table tab below',
          caption: 'The same till on a phone',
          tall: true,
        },
      ],
      note: 'In progress: there is no public demo yet. Ask me and I will walk you through the screens.',
      cardAlt: 'Cashier POS till screen with the product grid, an open table and the total to pay',
      },
      ar: {
      kicker: 'منتج',
      title: 'Cashier',
      alt: 'كاشير',
      sub: 'نظام نقاط بيع للكافيهات والمطاعم وصالات الألعاب',
      chips: ['Web POS', 'Windows desktop', 'Thermal printing', 'QR per product', 'Kiosk & kitchen', 'Dark & light'],
      links: [{ label: 'اسألني عنه', href: `${EMAIL}?subject=Cashier` }],
      body: [
          'مقهى يستقبل الطلبات على ورق، فيضيع المخزون في آخر الأسبوع. كاشير يحفظ الصالة والطلب والفاتورة والمخزون في مكان واحد، على أكثر من فرع وأكثر من ماكينة.',
        'الطباعة كانت الجزء الذي يجب أن يضبط: فاتورة على رول 58 و80 مم وفاتورة A4، وكود QR لكل صنف يُقرأ عند الكاشير، والطلب يذهب مباشرة إلى شاشة المطبخ، وشاشة كشك يطلب منها الضيف بنفسه. وصاحب المكان تصله رسالة تليجرام عند الحدث، ويمكن إرسال الفاتورة على واتساب.',
        'وخلف الكاشير، كل صنف له سعر شراء وسعر بيع، فهامش الربح لكل صنف والرسوم التي تتابعه تخرج من أرقام حقيقية. الأكثر مبيعًا والهالك وتكلفة البضاعة وأرقام كل يوم في شاشة واحدة. ولكل شاشة وضع داكن وفاتح، بالعربي والإنجليزي.',
        'منتج قيد التنفيذ، مبني لمكان حقيقي، وأنا صممت وبنيت كل شيء فيه: الشاشات والبيانات التي خلفها والطباعة ونسخة ويندوز.',
      ],
      contents: [
        'نقاط بيع على الويب ونسخة ويندوز من نفس الشاشات',
        'الصالة: فتح طاولة ونقلها ودمجها، وكل طاولة بوقتها وأصنافها وإجماليها',
        'المخزون والفواتير: كل بيع ومرتجع ومشتريات يحرّك المخزون',
        'طباعة الفواتير على 58 مم و80 مم وA4',
        'سعر الشراء وسعر البيع وهامش الربح لكل صنف، مع رسوم بيانية',
        'كود QR لكل صنف، يُقرأ عند الكاشير',
        'إشعارات تليجرام لصاحب المكان، وإرسال الفواتير على واتساب',
        'شاشة كشك للطلب الذاتي وشاشة للمطبخ',
        'أكثر من فرع وأكثر من جهاز كاشير على نفس البيانات',
        'تقارير وتحليلات بالرسوم، بوضع داكن وفاتح',
      ],
      shots: [
        {
          src: img('/assets/shots/cashier-till.png'),
          alt: 'شاشة الكاشير بأقسام الأصناف وشبكة الأصناف وتبويب الطاولة والإجمالي',
          caption: 'شاشة الكاشير — الأقسام وشبكة الأصناف والطاولة المفتوحة على اليسار والإجمالي المطلوب',
          wide: true,
        },
        {
          src: img('/assets/shots/cashier-floor.png'),
          alt: 'شاشة الصالة وكل طاولة كبطاقة تُظهر حالتها ووقتها وأصنافها وإجماليها',
          caption: 'الصالة — كل طاولة بحالتها ووقتها وأصنافها وإجماليها',
        },
        {
          src: img('/assets/shots/cashier-analytics.png'),
          alt: 'شاشة التحليلات بالمبيعات والربح بالأيام وجدول سعر الشراء والبيع والهامش لكل صنف',
          caption: 'التحليلات — المبيعات والربح بالأيام، وسعر الشراء وسعر البيع والهامش لكل صنف',
        },
        {
          src: img('/assets/shots/cashier-phone.png'),
          alt: 'نفس شاشة الكاشير على الموبايل، الأصناف أعلى وتبويب الطاولة أسفل',
          caption: 'نفس الكاشير على الموبايل',
          tall: true,
        },
      ],
      note: 'قيد التنفيذ: لا يوجد رابط تجربة عام بعد. اسألني وأنا أشرح لك الشاشات.',
      cardAlt: 'شاشة الكاشير بشبكة الأصناف وطاولة مفتوحة والإجمالي المطلوب',
      },
    },
  },
  {
    slug: 'masmouh',
    num: '08',
    card: img('/assets/shots/masmouh-landing.png'),
    copy: {
      en: {
      kicker: 'Live product',
      title: 'Masmouh',
      alt: 'مسموح',
      sub: 'Tells you what a site allows you to scrape, before you scrape it',
      chips: ['Next.js', 'TypeScript', 'Vercel', 'Headless Chrome', 'CSV · Excel · PDF · JSON', 'Light & dark'],
      links: [{ label: 'Open the live site', href: 'https://masmouh.vercel.app', external: true }],
      body: [
        'Masmouh takes one page URL and answers the question that comes before any scraping job: am I allowed to take this? It reads the site\u2019s robots.txt for our bot and for every known one, the page\u2019s own signals (the status code, meta robots, X-Robots-Tag, the canonical, and whether the HTML holds real content or an empty shell), the sitemap, and the terms and privacy pages that actually govern the site.',
        'The answer is a verdict rather than a dump: allowed, blocked, or needs a look, with the rule and the line of robots.txt behind it. One request per file, and no retry when a site refuses.',
        'Every check exports as CSV, Excel, PDF or JSON, so a batch of URLs can go to whoever signs off on it. The PDF is rendered on the server with headless Chrome, Arabic shaping and right-to-left included.',
        'It runs on Vercel, where the PDF export needed the Chromium binary and the Arabic fonts traced into the function bundle; without that the export works on a laptop and fails on the server. Accounts and a download gate behind sign-in are built and still switched off, so the site is open to try as it is.',
      ],
      contents: [
        'robots.txt: the groups, Allow/Disallow, crawl-delay and sitemap, for our bot and for every known one',
        'Page signals: status, meta robots, X-Robots-Tag, canonical, and whether the HTML has real content',
        'The sitemap, its link count, and the terms and privacy pages that govern the site',
        'A verdict per page with the rule it came from, and the nearby rules for the same path',
        'Export to CSV, Excel, PDF and JSON, with the PDF rendered by headless Chrome on the server',
        'Accounts and a download gate behind sign-in, built and not switched on yet',
        'Arabic and English, right-to-left, light and dark',
      ],
      shots: [
        {
          src: img('/assets/shots/masmouh-landing.png'),
          alt: 'Masmouh home page with the URL field and the three checks it runs',
          caption: 'Home \u2014 one URL, and the three checks it runs',
          wide: true,
        },
        {
          src: img('/assets/shots/masmouh-check.png'),
          alt: 'A Wikipedia page checked in Masmouh: the verdict, the robots.txt rule and the nearby rules',
          caption: 'A Wikipedia page checked \u2014 the verdict, the rule it came from, and the nearby rules for the same path',
          wide: true,
        },
      ],
      note: 'Both captures are from the live site on 29 December 2026.',
      cardAlt: 'Masmouh home page with the URL field and the three checks it runs',
      },
      ar: {
      kicker: 'منتج يعمل',
      title: 'Masmouh',
      alt: 'مسموح',
      sub: 'يقولك إيه المسموح تسحبه من الموقع قبل ما تسحب',
      chips: ['Next.js', 'TypeScript', 'Vercel', 'Headless Chrome', 'CSV · Excel · PDF · JSON', 'Light & dark'],
      links: [{ label: 'افتح الموقع', href: 'https://masmouh.vercel.app', external: true }],
      body: [
        'مسموح يأخذ لينك صفحة واحدة ويجيب على السؤال الذي يسبق أي عملية سحب: هل مسموح لي أخذ هذا؟ يقرأ robots.txt للموقع لبوتنا ولكل بوت معروف، وإشارات الصفحة نفسها (حالة الرد، وmeta robots، وX-Robots-Tag، والـcanonical، وهل الـHTML فيه محتوى حقيقي أم قشرة)، والـsitemap، وصفحات الشروط والخصوصية التي تحكم الموقع فعلًا.',
        'والجواب حكم لا كومة بيانات: مسموح، أو ممنوع، أو محتاج نظرة، ومعه القاعدة ورقم السطر في robots.txt. طلب واحد لكل ملف، ومن غير إعادة محاولة لو الموقع رفض.',
        'وكل فحص يُصدَّر CSV أو Excel أو PDF أو JSON، فمجموعة اللينكات تذهب إلى من يوافق عليها. والـPDF يُبنى على السيرفر بـChrome من غير واجهة، بالعربي واتجاه اليمين لليسار.',
        'يعمل على Vercel، وتصدير الـPDF هناك احتاج ملف Chromium والخطوط العربية داخل حزمة الدالة؛ من غير ذلك يعمل التصدير على الجهاز ويفشل على السيرفر. والحسابات وقفل التحميل وراء تسجيل الدخول مبنيان ولسه مقفولين، فالموقع مفتوح للتجربة الآن.',
      ],
      contents: [
        'robots.txt: المجموعات وAllow/Disallow وcrawl-delay والـsitemap، لبوتنا ولكل بوت معروف',
        'إشارات الصفحة: حالة الرد، وmeta robots، وX-Robots-Tag، والـcanonical، وهل الـHTML فيه محتوى حقيقي',
        'الـsitemap وعدد لينكاته، وروابط الشروط والخصوصية التي تحكم الموقع',
        'حكم لكل صفحة مع القاعدة التي جاء منها، والقواعد القريبة من نفس المسار',
        'تصدير إلى CSV وExcel وPDF وJSON، والـPDF يُبنى بـChrome على السيرفر',
        'حسابات وقفل تحميل خلف تسجيل الدخول، مبنيان ولم يعملا بعد',
        'عربي وإنجليزي، من اليمين لليسار، فاتح وداكن',
      ],
      shots: [
        {
          src: img('/assets/shots/masmouh-landing.png'),
          alt: 'الصفحة الرئيسية لمسموح بحقل اللينك والفحوص الثلاثة',
          caption: 'الرئيسية — لينك واحد والفحوص الثلاثة',
          wide: true,
        },
        {
          src: img('/assets/shots/masmouh-check.png'),
          alt: 'صفحة ويكيبيديا بعد الفحص: الحكم وقاعدة robots.txt والقواعد القريبة',
          caption: 'صفحة ويكيبيديا بعد الفحص — الحكم والقاعدة التي جاء منها والقواعد القريبة من نفس المسار',
          wide: true,
        },
      ],
      note: 'اللقطتان من الموقع اللايف في 29 ديسمبر 2026.',
      cardAlt: 'الصفحة الرئيسية لمسموح بحقل اللينك والفحوص الثلاثة',
      },
    },
  },
  {
    slug: 'laravel-social-login',
    num: '09',
    card: img('/assets/shots/social-login-card.png'),
    copy: {
      en: {
        kicker: 'In progress',
        title: 'Laravel Social Login',
        sub: 'Nine providers, switched on and off from one JSON file',
        chips: ['PHP', 'Laravel', 'OAuth 2.0', 'OpenID Connect', 'JSON config'],
        links: [{ label: 'Ask me about it', href: `${EMAIL}?subject=Laravel%20Social%20Login` }],
        body: [
          'Nine providers used to mean nine buttons, nine callback routes and nine places to forget a scope. Here one JSON file holds all of it, and turning a provider off takes its routes with it.',
          'Behind the file is one OAuth 2.0 and OpenID Connect engine, and the nine providers that ship with it are just entries with their real endpoints: Google, Facebook, GitHub, LinkedIn, Apple, Microsoft, X, GitLab and Discord. Each one keeps its own quirk in its own entry rather than in the engine: Apple’s form-post callback and its client secret signed as a JWT, X requiring PKCE, LinkedIn answering over OpenID, GitHub needing a second call before it will give you an email address.',
          'It also exposes the flow as an API, because the same logins are needed from a Flutter client: one endpoint lists the providers that are on, one returns the redirect URL with the state, and one exchanges the code for a profile. A provider that is off answers 404 rather than failing halfway through a redirect.',
        ],
        contents: [
          'Nine providers, each a JSON entry with its endpoints, scopes and quirks',
          'enabled: false removes the routes and the API listing for that provider',
          'Any other OAuth 2.0 or OpenID Connect provider added from JSON alone',
          'Routes for the browser flow and an API for the Flutter client',
          '52 tests, 150 assertions, including the toggles, the state check and PKCE',
        ],
        shots: [],
        note: 'Not published yet: the repository is private and there is no Packagist release, so there is no install link on this page. The README, the API spec and the test suite are done; publishing is a separate decision.',
        cardAlt: 'Laravel Social Login, nine providers from one JSON file',
      },
      ar: {
        kicker: 'قيد الإنجاز',
        title: 'Laravel Social Login',
        sub: 'تسعة مزوّدين، يتشغّلوا ويتقفلوا من ملف JSON واحد',
        chips: ['PHP', 'Laravel', 'OAuth 2.0', 'OpenID Connect', 'إعدادات JSON'],
        links: [{ label: 'اسألني عنه', href: `${EMAIL}?subject=Laravel%20Social%20Login` }],
        body: [
          'تسعة مزوّدين كانوا معناهم تسع أزرار وتسع مسارات callback وتسع أماكن تنسى فيها scope. هنا ملف JSON واحد فيه كله، وقفل مزوّد بياخد مساراته معاه.',
          'خلف الملف محرّك واحد لـOAuth 2.0 وOpenID Connect، والتسعة التي تُشحن معه مجرد مدخلات بعناوينها الحقيقية: جوجل، وفيسبوك، وجيتهاب، ولينكدإن، وآبل، ومايكروسوفت، وإكس، وجيتلاب، وديسكورد. ولكل واحد خصوصيته في مدخله لا في المحرّك: رد آبل بصيغة form-post وسر العميل الموقّع كـJWT، وإكس الذي يطلب PKCE، ولينكدإن الذي يرد على OpenID، وجيتهاب الذي يحتاج نداءً ثانيًا قبل أن يعطيك بريدًا.',
          'وبيعرض المسار كـAPI كمان، لأن نفس عمليات الدخول محتاجة من عميل Flutter: مسار بيسرد المزوّدين الشغالين، ومسار بيرجّع لينك التحويل مع الـstate، ومسار بيحوّل الكود لبروفايل. والمزوّد المقفول بيرد 404 بدل ما يفشل في نص التحويل.',
        ],
        contents: [
          'تسعة مزوّدين، كل واحد مدخل JSON بعناوينه وscopes وخصوصيته',
          'enabled: false يزيل المسارات وقائمة الـAPI لهذا المزوّد',
          'أي مزوّد OAuth 2.0 أو OpenID Connect آخر يُضاف من ملف JSON وحده',
          'مسارات لمسار المتصفح وAPI لعميل Flutter',
          '52 اختبارًا و150 تأكيدًا، بينها مفاتيح التبديل وفحص الـstate والـPKCE',
        ],
        shots: [],
        note: 'لم يُنشر بعد: المستودع خاص ولا يوجد إصدار على Packagist، فلا يوجد رابط تثبيت في هذه الصفحة. اكتمل الـREADME ومواصفة الـAPI والاختبارات، والنشر قرار منفصل.',
        cardAlt: 'Laravel Social Login، تسعة مزوّدين من ملف JSON واحد',
      },
    },
  },
  {
    slug: 'egypt-payments-ports',
    num: '10',
    card: img('/assets/shots/egypt-payments-ports-card.png'),
    copy: {
      en: {
        kicker: 'Ports',
        title: 'egypt-payments',
        sub: 'The same payment API in Python and in Node',
        chips: ['Python 3.9+', 'TypeScript', 'No dependencies', 'Same drivers'],
        links: [
          {
            label: 'The Laravel package',
            href: 'https://github.com/0x15b3f/laravel-egypt-payments',
            external: true,
          },
        ],
        body: [
          'Leaving PHP should not mean rewriting the payment layer. These ports keep the same six drivers and five operations as the Laravel package, with 92 tests in Python and 112 in Node.',
          'The Python one is standard library only: the default HTTP transport is urllib, nothing needs an event loop, and amounts are integer piasters inside the package and pounds at the boundary, exactly like the PHP version. The Node one is TypeScript and builds ESM, CommonJS and type definitions from one source.',
          'Both carry the void that 1.1.0 added to the Laravel package, with the same request and result objects: void() on Paymob and Kashier, and capabilities() reporting it per gateway so a driver that cannot void throws instead of pretending.',
        ],
        contents: [
          'Six drivers in both ports: Paymob, Kashier (cards, wallets, InstaPay), Fawry, Geidea, Stripe and a fake',
          'The same five operations and the same capabilities() report as the Laravel package',
          'void() on Paymob and Kashier, with the same VoidRequest and VoidResult shapes',
          'Python: no dependencies, 92 tests passing',
          'Node: ESM, CommonJS and types from one build, 112 tests passing',
        ],
        shots: [],
        note: 'Both repositories are private and neither package is on PyPI or npm yet, so there is no install link here. The code and the test suites are done; publishing is a separate decision.',
        cardAlt: 'egypt-payments, the same payment API in Python and Node',
      },
      ar: {
        kicker: 'نسخ بلغات تانية',
        title: 'egypt-payments',
        sub: 'نفس واجهة الدفع بـPython وNode',
        chips: ['Python 3.9+', 'TypeScript', 'بلا اعتماديات', 'السواق نفسها'],
        links: [
          {
            label: 'حزمة Laravel',
            href: 'https://github.com/0x15b3f/laravel-egypt-payments',
            external: true,
          },
        ],
        body: [
          'ترك PHP لا يعني إعادة كتابة طبقة الدفع. النسختان تحافظان على السواق الست والعمليات الخمس نفسها، ومعهما 92 اختبارًا في Python و112 في Node.',
          'نسخة Python بالمكتبة القياسية وحدها: النقل الافتراضي urllib، ولا شيء يحتاج event loop، والمبالغ بالقروش كأعداد صحيحة داخل الحزمة وبالجنيه عند الحدود، تمامًا كنسخة PHP. ونسخة Node بـTypeScript تصدّر ESM وCommonJS وتعريفات الأنواع من مصدر واحد.',
          'وفي كلتيهما الإلغاء الذي أضافته النسخة 1.1.0 إلى حزمة Laravel، بكائنات الطلب والنتيجة نفسها: void() على بايموب وكاشير، وcapabilities() بتقول عليها لكل بوابة، فأي سائق لا يستطيع الإلغاء يرمي استثناءً بدل أن يدّعي.',
        ],
        contents: [
          'ستة سواق في النسختين: بايموب، وكاشير (كروت ومحافظ وإنستاپاي)، وفوري، وجيديا، وسترايب، وسائق وهمي',
          'نفس العمليات الخمس ونفس تقرير capabilities() الذي في حزمة Laravel',
          'الإلغاء void() على بايموب وكاشير، بنفس شكل VoidRequest وVoidResult',
          'Python: بلا اعتماديات، و92 اختبارًا ناجحًا',
          'Node: ESM وCommonJS وأنواع من بناء واحد، و112 اختبارًا ناجحًا',
        ],
        shots: [],
        note: 'المستودعان خاصان ولا يوجد إصدار على PyPI أو npm، فلا يوجد رابط تثبيت هنا. الكود والاختبارات جاهزة، والنشر قرار منفصل.',
        cardAlt: 'egypt-payments، نفس واجهة الدفع بـPython وNode',
      },
    },
  },
  {
    slug: 'lawha',
    num: '11',
    card: img('/assets/shots/lawha-dash.jpg'),
    cardLink: { href: 'https://lawha-site-preview.vercel.app/', label: { en: 'Open the site', ar: 'افتح الموقع' } },
    copy: {
      en: {
        kicker: 'Product',
        title: 'Lawha',
        alt: 'لوحة',
        sub: 'Arabic admin panel for Next.js and React',
        chips: ['Next.js', 'React', 'Arabic and English', 'Light and dark'],
        links: [
          { label: 'Visit the site', href: 'https://lawha-site-preview.vercel.app/', external: true },
        ],
        body: [
          'Lawha is a finished Arabic admin panel rather than a starter you fill in yourself. Fourteen screens ship ready: sign-in, dashboard, products, categories, subcategories, orders, the order page, articles, users, roles, media library, activity log, trash and settings.',
          'The interface is built on logical direction properties, so the same markup runs right to left and left to right without edits, and the numbers in a column line up under each other. Light and dark come from one set of variables in two versions: backgrounds, surfaces, borders and states.',
          'The dashboard is computed from the orders and products tables, not drawn by hand: four metrics, a seven-day revenue chart, orders by status, the latest orders, the top products and recent activity. Name, logo, favicon, fonts and colours live in one file, so changing the name reaches the sidebar, the sign-in screen and the page title.',
        ],
        contents: [
          'Fourteen screens: sign-in, dashboard, products, categories, subcategories, orders, order page, articles, users, roles, media library, activity log, trash, settings',
          'Arabic and English, right to left without changes',
          'Light and dark from one set of variables',
          'Roles and permissions per screen and per action, with impersonation for admins',
          'CSV and JSON export, CSV import, and a trash with restore',
          'A live component library with the code under each component',
        ],
        shots: [
          {
            src: img('/assets/shots/lawha-dash.jpg'),
            alt: 'Lawha dashboard in Arabic and light: four metrics, a seven-day revenue chart and the latest orders',
            caption: 'Dashboard, Arabic, light: four metrics, the seven-day revenue chart, orders by status and the latest orders',
            wide: true,
          },
          {
            src: img('/assets/shots/lawha-products-dark.jpg'),
            alt: 'Lawha products table in Arabic and dark: search, filters, sorting and export',
            caption: 'Products, Arabic, dark: the same table on the dark tokens, with search, filters, sorting and export',
          },
          {
            src: img('/assets/shots/lawha-login.jpg'),
            alt: 'Lawha sign-in screen with the panel logo, its name and the demo admin account',
            caption: 'Sign-in: the panel logo and name, with the demo admin account written under the form',
          },
        ],
        note: 'Next.js and React are available now. Vue, Nuxt, Laravel and Django follow.',
        cardAlt: 'Lawha dashboard, Arabic and light, with the metrics, the revenue chart and the latest orders',
      },
      ar: {
        kicker: 'منتج',
        title: 'لوحة',
        alt: 'Lawha',
        sub: 'لوحة إدارة عربية على Next.js وReact',
        chips: ['Next.js', 'React', 'عربي وإنجليزي', 'فاتح وداكن'],
        links: [
          { label: 'زيارة الموقع', href: 'https://lawha-site-preview.vercel.app/', external: true },
        ],
        body: [
          'لوحة إدارة عربية مكتملة، وليست قالبًا فارغًا تكمله بنفسك. أربع عشرة شاشة تأتي جاهزة: تسجيل الدخول، ولوحة المعلومات، والمنتجات، والأقسام، والأقسام الفرعية، والطلبات، وصفحة الطلب، والمقالات، والمستخدمون، والأدوار، ومكتبة الوسائط، وسجل النشاط، وسلة المحذوفات، والإعدادات.',
          'الواجهة مبنية على خصائص الاتجاه المنطقية، فيمتد الترميز نفسه (markup) من اليمين إلى اليسار ومن اليسار إلى اليمين دون تعديل، وأرقام الأعمدة تصطف تحت بعضها. والوضعان الفاتح والداكن من مجموعة متغيرات واحدة بنسختين: خلفيات وأسطح وحدود وحالات.',
          'ولوحة المعلومات محسوبة من جداول الطلبات والمنتجات، وليست مرسومة يدويًا: أربعة مؤشرات، ومخطط للإيرادات على سبعة أيام، وتوزيع الطلبات على الحالات، وآخر الطلبات، وأفضل المنتجات، وسجل النشاط. والاسم والشعار والأيقونة والخطوط والألوان في ملف واحد، فتغيير الاسم يصل إلى الشريط الجانبي وشاشة الدخول وعنوان الصفحة.',
        ],
        contents: [
          'أربع عشرة شاشة: تسجيل الدخول، لوحة المعلومات، المنتجات، الأقسام، الأقسام الفرعية، الطلبات، صفحة الطلب، المقالات، المستخدمون، الأدوار، مكتبة الوسائط، سجل النشاط، سلة المحذوفات، الإعدادات',
          'عربي وإنجليزي، من اليمين إلى اليسار دون تعديل',
          'فاتح وداكن من مجموعة متغيرات واحدة',
          'أدوار وصلاحيات لكل شاشة وكل عملية، وانتحال هوية مستخدم للمشرف',
          'تصدير CSV وJSON واستيراد CSV، وسلة محذوفات مع الاسترجاع',
          'مكتبة مكوّنات حية، وتحت كل مكوّن الكود الخاص به مع زر نسخ',
        ],
        shots: [
          {
            src: img('/assets/shots/lawha-dash.jpg'),
            alt: 'لوحة المعلومات في لوحة، عربي وفاتح: أربعة مؤشرات ومخطط الإيرادات وآخر الطلبات',
            caption: 'لوحة المعلومات، عربي، فاتح: أربعة مؤشرات، ومخطط الإيرادات على سبعة أيام، وتوزيع الحالات، وآخر الطلبات',
            wide: true,
          },
          {
            src: img('/assets/shots/lawha-products-dark.jpg'),
            alt: 'جدول المنتجات في لوحة، عربي وداكن: بحث ومرشّحات وترتيب وتصدير',
            caption: 'المنتجات، عربي، داكن: الجدول نفسه على المتغيرات الداكنة، ببحث ومرشّحات وترتيب وتصدير',
          },
          {
            src: img('/assets/shots/lawha-login.jpg'),
            alt: 'شاشة الدخول في لوحة، بشعار اللوحة واسمها وحساب المشرف التجريبي',
            caption: 'شاشة الدخول: شعار اللوحة واسمها، وحساب المشرف التجريبي مكتوب تحت النموذج',
          },
        ],
        note: 'Next.js وReact متاحان الآن، وتأتي Vue وNuxt وLaravel وDjango بعدهما.',
        cardAlt: 'لوحة المعلومات في لوحة، عربي وفاتح، بالمؤشرات ومخطط الإيرادات وآخر الطلبات',
      },
    },
  },
];

export const relatedProjects: Record<string, string[]> = {
  durra: ['cashier', 'lawha'],
  tera: ['nadah', 'masmouh'],
  nadah: ['tera', 'saytar'],
  'phpstorm-theme': ['laravel-social-login', 'laravel-egypt-payments'],
  'laravel-egypt-payments': ['cashier', 'egypt-payments-ports'],
  saytar: ['tera', 'nadah'],
  cashier: ['durra', 'laravel-egypt-payments'],
  masmouh: ['tera', 'laravel-social-login'],
  'laravel-social-login': ['laravel-egypt-payments', 'egypt-payments-ports'],
  'egypt-payments-ports': ['laravel-egypt-payments', 'laravel-social-login'],
  lawha: ['durra', 'cashier'],
};

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const projectCopy = (project: Project, lang: Locale) => project.copy[lang];
