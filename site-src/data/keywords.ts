import type { Locale } from './copy';

/**
 * Search terms per project page, in both languages. Written by hand rather than
 * generated, because the useful terms are the ones a person types: the gateway
 * names, the stack, and the Egyptian spelling of the thing. The chips, the title
 * and the subtitle are added to these at build time, so nothing here repeats
 * what the page already says on its face.
 */
export const projectKeywords: Record<string, Record<Locale, string[]>> = {
  lawha: {
    en: ['arabic admin panel', 'next.js admin dashboard', 'react admin template', 'rtl dashboard', 'arabic dashboard template', 'next.js starter kit'],
    ar: ['لوحة إدارة عربية', 'قالب لوحة تحكم', 'لوحة تحكم Next.js', 'واجهة عربية rtl', 'ستارتر كيت', 'لوحة إدارة جاهزة'],
  },
  durra: {
    en: [
      'invoicing system',
      'inventory management',
      'accounting software',
      'sales system',
      'stock control',
      'warehouse management',
      'customer debts',
      'credit limit',
      'returns management',
      'erp egypt',
      'laravel erp',
      'flutter sales app',
      'b2b invoicing',
    ],
    ar: [
      'نظام فواتير',
      'برنامج حسابات',
      'إدارة المخزون',
      'نظام مبيعات',
      'مرتجعات',
      'مديونيات العملاء',
      'حد الائتمان',
      'جرد المخازن',
      'ورديات',
      'سيستم إدارة',
      'لارافيل',
      'تطبيق مندوب',
    ],
  },
  tera: {
    en: ['village directory', 'local services directory', 'community app', 'service finder', 'egypt village', 'laravel directory', 'maps listing'],
    ar: ['دليل خدمات', 'دليل القرية', 'تيره', 'خدمات قريبة مني', 'دليل محلي', 'لارافيل'],
  },
  nadah: {
    en: ['qr code alerts', 'vehicle alerts', 'scan to notify', 'laravel saas', 'qr stickers', 'whatsapp alert'],
    ar: ['كود qr', 'تنبيهات', 'ملصقات qr', 'ندّه', 'لارافيل'],
  },
  'phpstorm-theme': {
    en: ['phpstorm theme', 'darcula theme vscode', 'jetbrains theme', 'ide color scheme', 'php developer tools', 'vscode theme', 'darcula'],
    ar: ['ثيم phpstorm', 'ألوان المحرر', 'جيت برينز', 'ثيم فيجوال ستوديو'],
  },
  'laravel-egypt-payments': {
    en: [
      'laravel payment gateway',
      'paymob',
      'kashier',
      'fawry',
      'geidea',
      'instapay',
      'egypt payments',
      'payment gateway integration',
      'vodafone cash',
      'meeza',
      'composer package',
      'laravel package',
      'php payment api',
      'void payment',
    ],
    ar: [
      'بوابات الدفع في مصر',
      'بايموب',
      'كاشير',
      'فوري',
      'جيديا',
      'إنستاباي',
      'فودافون كاش',
      'ميزة',
      'دمج بوابة دفع',
      'باكدج لارافيل',
      'لارافيل',
      'دفع إلكتروني',
    ],
  },
  saytar: {
    en: ['landing page', 'next.js site', 'product site', 'arabic website', 'rtl design', 'performance'],
    ar: ['صفحة هبوط', 'موقع تعريفي', 'موقع عربي', 'تصميم من اليمين لليسار', 'أداء'],
  },
  cashier: {
    en: ['cashier system', 'pos software', 'point of sale', 'laravel pos', 'sales invoices', 'shifts'],
    ar: ['كاشير', 'نقاط البيع', 'نظام كاشير', 'فواتير بيع', 'ورديات', 'لارافيل'],
  },
  masmouh: {
    en: [
      'web scraping permission',
      'robots.txt checker',
      'scraping legality',
      'scraper compliance',
      'postman alternative',
      'api client',
      'next.js app',
      'typescript',
      'x-robots-tag',
      'sitemap checker',
    ],
    ar: [
      'هل مسموح أسحب الموقع',
      'فحص robots.txt',
      'سحب البيانات',
      'سكرابينج',
      'بديل بوستمان',
      'أدوات المطورين',
      'مسموح',
    ],
  },
  'laravel-social-login': {
    en: [
      'laravel social login',
      'oauth laravel',
      'socialite alternative',
      'oauth2',
      'openid connect',
      'google login',
      'facebook login',
      'apple sign in',
      'github oauth',
      'linkedin login',
      'microsoft login',
      'x oauth pkce',
      'json configuration',
      'laravel package',
    ],
    ar: [
      'تسجيل الدخول بجوجل',
      'تسجيل الدخول بفيسبوك',
      'دخول بآبل',
      'تسجيل الدخول بجيتهاب',
      'لينكدإن',
      'oauth',
      'openid connect',
      'باكدج لارافيل',
      'لارافيل',
      'تسجيل دخول اجتماعي',
    ],
  },
  'egypt-payments-ports': {
    en: [
      'egypt payments python',
      'egypt payments node',
      'paymob python',
      'kashier node',
      'payment gateway client',
      'api client',
      'typescript sdk',
      'python sdk',
      'pip package',
      'npm package',
      'fawry integration',
      'stripe egypt',
    ],
    ar: [
      'بوابات دفع بايثون',
      'بوابات دفع نود',
      'بايموب بايثون',
      'كاشير',
      'فوري',
      'مكتبة دفع',
      'python',
      'typescript',
      'دفع إلكتروني في مصر',
    ],
  },
};

/** The keywords for one project page: the hand-written set plus what the page says. */
export function keywordsFor(slug: string, lang: Locale, extra: string[]): string[] {
  const curated = projectKeywords[slug]?.[lang] ?? [];
  const seen = new Set<string>();
  return [...curated, ...extra]
    .map((k) => k.trim())
    .filter((k) => {
      const key = k.toLowerCase();
      if (!k || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}
