export type Shot = { src: string; alt: string; caption: string; wide?: boolean };
export type ProjectLink = { label: string; href: string; external?: boolean };

export type Project = {
  slug: string;
  num: string;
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
  card: string;
  cardAlt: string;
  install?: string;
};

const EMAIL = 'mailto:0x15b3f@gmail.com';

export const projects: Project[] = [
  {
    slug: 'durra',
    num: '01',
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
    card: '/assets/shots/durra-products.jpg',
    cardAlt: 'Durra product list',
  },
  {
    slug: 'tera',
    num: '02',
    kicker: 'Live product',
    title: 'Tera',
    alt: 'تيره',
    sub: 'Village services directory',
    chips: ['Laravel 12', 'Livewire', 'MySQL', 'Flutter', 'Firebase'],
    links: [
      { label: 'Visit the live site', href: 'https://tera-app.infinityfree.me/', external: true },
      { label: 'Source', href: 'https://github.com/0x15b3f/tera-community', external: true },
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
    card: '/assets/shots/tera-home.jpg',
    cardAlt: 'Tera home page',
  },
  {
    slug: 'nadah',
    num: '03',
    kicker: 'Product',
    title: 'Nadah',
    alt: 'ندّه',
    sub: 'QR alerts for vehicles',
    chips: ['Laravel 12', 'Sanctum', 'Pest', 'Flutter'],
    links: [
      { label: 'Visit the site', href: 'https://nadah.alwaysdata.net/site/', external: true },
      { label: 'English version', href: 'https://nadah.alwaysdata.net/site/en/', external: true },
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
    card: '/assets/shots/nadah-home.jpg',
    cardAlt: 'Nadah home page',
  },
  {
    slug: 'dawaa',
    num: '04',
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
    card: '/assets/shots/dawaa-pharmacy.jpg',
    cardAlt: 'Dawaa pharmacy portal sign-in',
  },
  {
    slug: 'phpstorm-theme',
    num: '05',
    kicker: 'Published',
    title: 'PhpStorm Darcula & Islands',
    sub: 'VS Code theme',
    chips: ['VS Code theme', 'JSON', 'MIT'],
    links: [
      {
        label: 'Get it on the Marketplace',
        href: 'https://marketplace.visualstudio.com/items?itemName=0x15b3f.phpstorm-darcula-ismail',
        external: true,
      },
    ],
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
    card: '/assets/shots/theme-islands.jpg',
    cardAlt: 'PhpStorm Islands Dark theme in VS Code',
    install: 'code --install-extension 0x15b3f.phpstorm-darcula-ismail',
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
