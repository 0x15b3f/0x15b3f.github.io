import type { Locale } from './copy';

export type ArticleBlock =
  | { kind: 'p'; text: string }
  | { kind: 'h2'; text: string }
  | { kind: 'list'; items: string[] };

export type ArticleCopy = {
  title: string;
  alt?: string;
  lede: string;
  /** Title and description used for the page metadata and the search result. */
  metaTitle: string;
  metaDescription: string;
  /** One line under the title: date and the system it comes from. */
  meta: string;
  body: ArticleBlock[];
  projectLabel: string;
  backLabel: string;
};

export type Article = {
  slug: string;
  num: string;
  date: string;
  /** The project this article is about, so the article and the project page can link to each other. */
  project: string;
  /** Search terms, hand-written per language: what a person actually types. */
  keywords: Record<Locale, string[]>;
  copy: Record<Locale, ArticleCopy>;
};

export const articles: Article[] = [
  {
    slug: 'credit-limit-warn-or-block',
    num: '01',
    date: '2026-12-29',
    project: 'durra',
    keywords: {
      en: ['credit limit', 'credit control', 'accounts receivable', 'invoicing system', 'laravel', 'php', 'livewire', 'mysql', 'sales rep app', 'flutter', 'business rules', 'erp egypt', 'durra'],
      ar: ['حد الائتمان', 'مديونيات العملاء', 'نظام فواتير', 'برنامج حسابات', 'لارافيل', 'php', 'livewire', 'mysql', 'مندوب مبيعات', 'تطبيق مندوب', 'قواعد العمل', 'درّة'],
    },
    copy: {
      en: {
        title: 'Warn first, block second',
        alt: 'credit limits',
        lede: 'The first rule a sales system gets wrong is deciding, on its own, that a customer has spent enough.',
        metaTitle: 'Warn first, block second: credit limits in a sales system',
        metaDescription:
          'Why the credit limit in Durra warns the rep and the admin by default, and leaves blocking a sale as a switch the client turns on himself.',
        meta: '29 December 2026 · from building Durra',
        body: [
          {
            kind: 'p',
            text: 'Durra is the back office of a dairy manufacturer: invoices, stock, returns, customer debts, shifts. The reps take orders on the road from a Flutter app, the office works from the web screens, and both talk to the same Laravel API. Most of the rules in it came out of one question the client asked in the first week: what happens when a customer asks for more credit than he is allowed?',
          },
          {
            kind: 'p',
            text: 'The easy answer is a hard block. The balance goes past the limit, the system refuses the invoice, and the rep drives back with nothing. It is also the wrong answer, because the rep standing in front of that customer is the only person in the company who knows whether this invoice should go through: the customer is good for it, last week\u2019s payment is in the bank but not yet in the system, the manager already said yes on the phone.',
          },
          { kind: 'h2', text: 'What I built instead' },
          {
            kind: 'p',
            text: 'Every customer carries a credit limit and a running balance. When a rep puts a credit invoice together, the two numbers are read before the invoice can be saved, and the rep sees the limit and the balance next to the total. The admin sees a warning on the same invoice in the office. The sale still goes through.',
          },
          {
            kind: 'p',
            text: 'Under settings there is one switch: block a credit invoice above the customer\u2019s limit. It is off when the system is installed. When the client turns it on, the same check refuses the invoice instead of warning, and the invoice is not saved at all. Nothing else in the system changes, because it is the same check read in a different mode.',
          },
          {
            kind: 'list',
            items: [
              'The limit and the balance shown before the invoice is saved, not after',
              'A warning to the rep and to the admin on every credit invoice over the limit',
              'One settings switch that turns the same warning into a block',
              'One rule for the web screens and the rep\u2019s API, because both go through the same service',
            ],
          },
          { kind: 'h2', text: 'Why the warning is the default' },
          {
            kind: 'p',
            text: 'A block is a decision about money that the system takes on the client\u2019s behalf, and the system does not know what the rep knows. The warning puts the number in front of the two people who can decide, and leaves the decision with them. Turning the block on is a deliberate act by the person who owns the risk, and it can be turned off the same day if it costs a sale.',
          },
          {
            kind: 'p',
            text: 'I have seen the other default in more than one system: the block is on from day one, and within a month someone has given the accountant a shared login so invoices can be pushed through. A rule that gets worked around is worse than a warning that gets read, because the workaround is invisible and the warning is not.',
          },
          { kind: 'h2', text: 'What I would do differently' },
          {
            kind: 'p',
            text: 'Two things. The warning is a red line on the invoice form; it should also say how far over the customer is. There is a difference between a customer who went a little past his limit and a customer who stopped paying, and the number is the only thing that tells the two apart.',
          },
          {
            kind: 'p',
            text: 'And the override should be recorded: who let the invoice through, and why, in one line. Today the invoice exists and the warning was shown, but nobody can tell three months later whether anyone looked at it. An audit trail is cheap while the form is open, and expensive afterwards.',
          },
          {
            kind: 'p',
            text: 'Durra is 39 Livewire screens, 14 API routes, five roles and 45 tests. The credit rule is maybe forty lines of it. It is also the rule the client asked about first, because it decides whether the system is on his side or in his way.',
          },
        ],
        projectLabel: 'The system this comes from',
        backLabel: '\u2190 All articles',
      },
      ar: {
        title: 'التنبيه أولًا، والمنع بعده',
        alt: 'حد الائتمان',
        lede: 'أول قاعدة يغلط فيها نظام مبيعات هي أن يقرر بنفسه أن العميل خلص حقه من الأجل.',
        metaTitle: 'التنبيه أولًا والمنع بعده: حد الائتمان في نظام مبيعات',
        metaDescription:
          'لماذا ينبّه حد الائتمان في درّة المندوب والإدارة افتراضيًا، ويترك منع البيع سويتشًا يفعّله صاحب العمل بنفسه.',
        meta: '29 ديسمبر 2026 · من بناء درّة',
        body: [
          {
            kind: 'p',
            text: 'درّة هي المكتب الخلفي لمصنع ألبان: فواتير ومخزون ومرتجعات ومديونيات عملاء وورديات. المندوبون يأخذون الطلبات على الطريق من تطبيق Flutter، والمكتب يعمل من شاشات الويب، والاثنان يتكلمان مع نفس الـAPI في Laravel. معظم القواعد التي فيها خرجت من سؤال واحد سأله العميل في أول أسبوع: إيه اللي يحصل لما عميل يطلب أجل أكتر من حده؟',
          },
          {
            kind: 'p',
            text: 'أسهل إجابة هي المنع المطلق. الرصيد يعدّي الحد، والنظام يرفض الفاتورة، والمندوب يرجع بلا شيء. وهي كذلك إجابة غلط، لأن المندوب الواقف قدام العميل هو الشخص الوحيد في الشركة الذي يعرف إن كانت الفاتورة دي تمشي: العميل سدّاده مضمون، ودفعة الأسبوع اللي فات في البنك بس مش مسجّلة في النظام، والمدير قال أيوه على التليفون خلاص.',
          },
          { kind: 'h2', text: 'اللي عملته بدلها' },
          {
            kind: 'p',
            text: 'كل عميل عليه حد ائتمان ورصيد جاري. ولما المندوب يجهّز فاتورة آجلة، الرقمين بيتقرأوا قبل ما الفاتورة تتحفظ، والمندوب شايف الحد والرصيد جنب الإجمالي. والإدارة بتشوف تنبيه على نفس الفاتورة في المكتب. والبيع بيمشي زي ما هو.',
          },
          {
            kind: 'p',
            text: 'وفي الإعدادات سويتش واحد: منع إصدار فاتورة آجلة فوق حد ائتمان العميل. بيكون مقفول أول ما النظام يتثبت. ولما العميل يفتحه، نفس الفحص يرفض الفاتورة بدل ما ينبّه، والفاتورة متتحفظش خالص. ومفيش حاجة تانية في النظام بتتغير، لأنه نفس الفحص بس في وضع مختلف.',
          },
          {
            kind: 'list',
            items: [
              'الحد والرصيد ظاهرين قبل حفظ الفاتورة، مش بعدها',
              'تنبيه للمندوب وللإدارة على كل فاتورة آجلة فوق الحد',
              'سويتش واحد في الإعدادات يحوّل نفس التنبيه إلى منع',
              'قاعدة واحدة لشاشات الويب ولـAPI المندوب، لأن الاتنين بيمروا من نفس الخدمة',
            ],
          },
          { kind: 'h2', text: 'ليه الافتراضي تنبيه' },
          {
            kind: 'p',
            text: 'المنع قرار في الفلوس بياخده النظام نيابة عن صاحب العمل، والنظام ما يعرفش اللي المندوب يعرفه. التنبيه بيحط الرقم قدام الشخصين اللي يقدروا يقرروا، ويسيب القرار لهم. وفتح المنع فعل متعمّد من الشخص اللي شايل المخاطرة، وينفع يتقفل في نفس اليوم لو ضيّع بيعة.',
          },
          {
            kind: 'p',
            text: 'وشفت الافتراضي التاني في أكتر من نظام: المنع شغال من أول يوم، وفي خلال شهر يكون حد إدّى المحاسب حساب مشترك عشان يعدّي الفواتير. والقاعدة اللي بتتلتف عليها أحسن منها تنبيه بيتقري، لأن الالتفاف مش باين والتنبيه باين.',
          },
          { kind: 'h2', text: 'اللي هعمله بشكل مختلف' },
          {
            kind: 'p',
            text: 'حاجتين. التنبيه خط أحمر في فورم الفاتورة؛ ولازم كمان يقول عدّى الحد بكام. فيه فرق بين عميل عدّى حده شوية وعميل وقف يسدد، والرقم هو الحاجة الوحيدة اللي بتفرّق بين الاتنين.',
          },
          {
            kind: 'p',
            text: 'والتجاوز لازم يتسجل: مين عدّى الفاتورة وليه، في سطر واحد. دلوقتي الفاتورة موجودة والتنبيه ظهر، بس محدش يعرف بعد تلات شهور حد بصّ عليه ولا لأ. أثر المراجعة رخيص وانت في الفورم، وغالي بعد كده.',
          },
          {
            kind: 'p',
            text: 'درّة 39 شاشة Livewire و14 مسار API وخمسة أدوار و45 اختبارًا. وقاعدة الائتمان يمكن أربعين سطر منها. وهي كمان القاعدة اللي العميل سأل عنها الأول، لأنها هي اللي بتحدد النظام في صفه ولا في طريقه.',
          },
        ],
        projectLabel: 'النظام اللي الكلام عنه',
        backLabel: '→ كل المقالات',
      },
    },
  },
  {
    slug: 'a-return-is-a-workflow',
    num: '02',
    date: '2026-12-29',
    project: 'durra',
    keywords: {
      en: ['returns management', 'inventory system', 'stock control', 'approval workflow', 'warehouse management', 'state machine', 'laravel', 'php', 'livewire', 'mysql', 'erp egypt', 'durra'],
      ar: ['المرتجعات', 'إدارة المخزون', 'المخازن', 'موافقة المدير', 'مسار الموافقات', 'لارافيل', 'php', 'livewire', 'mysql', 'درّة', 'نظام فواتير'],
    },
    copy: {
      en: {
        title: 'A return is a workflow, not a screen',
        alt: 'returns',
        lede: 'The most expensive mistake in an inventory system is a return that was recorded by the wrong person, or at the wrong time.',
        metaTitle: 'A return is a workflow, not a screen',
        metaDescription:
          'How returns work in Durra: the rep records, the admin approves before anything touches stock, and why the approval has to come before the print.',
        meta: '29 December 2026 · from building Durra',
        body: [
          {
            kind: 'p',
            text: 'In a dairy business a return is not rare. A crate comes back damaged, a shop closes for a week, a customer ordered more than he can sell. Each one of those is stock moving backwards, and stock moving backwards is where an inventory system either stays honest or quietly stops matching the warehouse.',
          },
          {
            kind: 'p',
            text: 'The first version of the returns screen was the obvious one: the rep picks the invoice, picks the items, sets the quantity, saves, done. It took one question from the client to see why that is not enough. If a rep can put stock back on the shelf from his phone, then the number in the system depends on every rep\u2019s memory of what actually came back.',
          },
          { kind: 'h2', text: 'The path a return takes now' },
          {
            kind: 'p',
            text: 'The rep records the return from the app, and the return is saved as pending. At that moment nothing has moved: the stock is where it was, the customer\u2019s balance is where it was. The record is a claim, not a fact.',
          },
          {
            kind: 'p',
            text: 'The admin sees it in the office, opens it, and approves or rejects it. On approval the stock moves, the balance is corrected, and only then can the rep print the return for the customer to sign. On rejection the record stays, with its reason, and nothing in the numbers changes.',
          },
          {
            kind: 'list',
            items: [
              'A return starts as pending and moves no stock',
              'Approval by an admin is what moves the stock and the balance',
              'The printed return exists only after approval, so the paper cannot run ahead of the record',
              'A rejection keeps the record and its reason instead of deleting it',
            ],
          },
          { kind: 'h2', text: 'Why the print comes last' },
          {
            kind: 'p',
            text: 'The printed paper is the part that leaves the building, and in a real business the paper is what people trust. If the rep can print before approval, the customer walks away with a signed return and the system still says pending, and now the office has to reconcile a document against a state that disagrees with it. Making the print the last step of the workflow, not the first, means the paper can never be ahead of the truth.',
          },
          { kind: 'h2', text: 'What I learned' },
          {
            kind: 'p',
            text: 'Anything that changes stock needs an approval before it happens, not a confirmation dialog after it. \u201cAre you sure?\u201d protects nobody: the person clicking it is the person who already decided. A second person with a different job is what actually protects the number.',
          },
          {
            kind: 'p',
            text: 'It also has to be a state machine, not a boolean. Pending, approved, rejected, with the reason attached to the state and not to a comment field somewhere. Once the states are real, every screen in the system can ask the same question and get the same answer, and the reports can say how many returns are waiting for someone to look at them.',
          },
          {
            kind: 'p',
            text: 'The cost is that the rep cannot finish the job on the road; he needs the office to answer. That is a real cost, and it is the client\u2019s decision to carry it, not mine. In a system where the stock is the business, it is usually the right trade.',
          },
        ],
        projectLabel: 'The system this comes from',
        backLabel: '\u2190 All articles',
      },
      ar: {
        title: 'المرتجع مسار، مش شاشة',
        alt: 'المرتجعات',
        lede: 'أغلى غلطة في نظام مخزون هي مرتجع سجّله الشخص الغلط، أو في الوقت الغلط.',
        metaTitle: 'المرتجع مسار، مش شاشة',
        metaDescription:
          'كيف يعمل المرتجع في درّة: المندوب يسجّل، والإدارة توافق قبل أن يتحرك المخزون، ولماذا تأتي الموافقة قبل الطباعة.',
        meta: '29 ديسمبر 2026 · من بناء درّة',
        body: [
          {
            kind: 'p',
            text: 'في شغل الألبان المرتجع مش حالة نادرة. قفص يرجع مكسور، ومحل يقفل أسبوع، وعميل طلب أكتر من اللي يقدر يبيعه. كل واحدة من دول مخزون بيمشي بالعكس، والمخزون اللي بيمشي بالعكس هو المكان اللي فيه النظام يا إما يفضل صادق يا إما يبطل يطابق المخزن من غير ما حد ياخد باله.',
          },
          {
            kind: 'p',
            text: 'أول نسخة من شاشة المرتجعات كانت البديهية: المندوب يختار الفاتورة، ويختار الأصناف، ويكتب الكمية، ويحفظ، وخلاص. سؤال واحد من العميل كفّى عشان يبان ليه ده مش كفاية. لو المندوب يقدر يرجّع مخزون على الرف من تليفونه، يبقى الرقم في النظام بيعتمد على ذاكرة كل مندوب في اللي رجع فعلًا.',
          },
          { kind: 'h2', text: 'المسار اللي المرتجع بيمشيه دلوقتي' },
          {
            kind: 'p',
            text: 'المندوب بيسجل المرتجع من التطبيق، والمرتجع بيتحفظ بحالة بانتظار الموافقة. في اللحظة دي مفيش حاجة اتحركت: المخزون زي ما هو، ورصيد العميل زي ما هو. السجل ادعاء، مش حقيقة.',
          },
          {
            kind: 'p',
            text: 'الإدارة بتشوفه في المكتب، وتفتحه، وتوافق أو ترفض. وعند الموافقة المخزون بيتحرك، والرصيد بيتصحح، وبعد كده بس يقدر المندوب يطبع المرتجع عشان العميل يوقّع. وعند الرفض السجل بيفضل موجود بسببه، ومفيش رقم في النظام بيتغير.',
          },
          {
            kind: 'list',
            items: [
              'المرتجع يبدأ بانتظار الموافقة ولا يحرك أي مخزون',
              'موافقة الإدارة هي اللي تحرك المخزون والرصيد',
              'المرتجع المطبوع موجود بعد الموافقة فقط، فالورق ما يسبقش السجل',
              'الرفض يحفظ السجل وسببه بدل ما يمسحه',
            ],
          },
          { kind: 'h2', text: 'ليه الطباعة في الآخر' },
          {
            kind: 'p',
            text: 'الورق المطبوع هو الجزء اللي بيخرج من الشركة، وفي شغل حقيقي الورق هو اللي الناس بتثق فيه. لو المندوب يقدر يطبع قبل الموافقة، العميل يمشي بمرتجع موقّع والنظام لسه بيقول بانتظار الموافقة، وساعتها المكتب لازم يطابق مستند مع حالة بتختلف معاه. إن الطباعة تبقى آخر خطوة في المسار مش أوله، معناه إن الورق ما يسبقش الحقيقة أبدًا.',
          },
          { kind: 'h2', text: 'اللي اتعلمته' },
          {
            kind: 'p',
            text: 'أي حاجة بتغيّر المخزون محتاجة موافقة قبل ما تحصل، مش رسالة تأكيد بعدها. سؤال «متأكد؟» مش بيحمي حد: اللي بيدوس عليه هو اللي قرر خلاص. اللي بيحمي الرقم فعلًا هو شخص تاني شغله مختلف.',
          },
          {
            kind: 'p',
            text: 'ولازم تكون الحالة ماكينة حالات، مش صح وغلط. بانتظار، وموافق، ومرفوض، والسبب متعلق بالحالة مش بحقل تعليق في حتة تانية. ولما الحالات تبقى حقيقية، كل شاشة في النظام تسأل نفس السؤال وتاخد نفس الإجابة، والتقارير تقولك كام مرتجع مستني حد يبصّ عليه.',
          },
          {
            kind: 'p',
            text: 'التكلفة إن المندوب ما يقدرش يخلّص الشغل على الطريق؛ محتاج المكتب يرد. دي تكلفة حقيقية، وهي قرار العميل يشيلها مش قراري أنا. وفي نظام المخزون هو الشغل نفسه، غالبًا دي المقايضة الصح.',
          },
        ],
        projectLabel: 'النظام اللي الكلام عنه',
        backLabel: '→ كل المقالات',
      },
    },
  },
  {
    slug: 'the-screen-that-slowed-down',
    num: '03',
    date: '2026-12-29',
    project: 'durra',
    keywords: {
      en: ['laravel performance', 'n+1 queries', 'eager loading', 'mysql indexes', 'query optimization', 'caching', 'php', 'livewire', 'database design', 'rest api', 'durra'],
      ar: ['أداء لارافيل', 'تحسين الاستعلامات', 'فهارس mysql', 'كاش', 'n+1', 'php', 'laravel', 'قواعد البيانات', 'أداء التطبيقات', 'درّة'],
    },
    copy: {
      en: {
        title: 'The screen that slowed down when the data grew',
        alt: 'performance',
        lede: 'Demo data hides every performance problem you have. Real data finds them all in the first week.',
        metaTitle: 'The screen that slowed down when the data grew',
        metaDescription:
          'What made Durra slow once it held real invoices: the N+1 queries, the missing indexes, the reports computed on every request, and what fixed each one.',
        meta: '29 December 2026 · from building Durra',
        body: [
          {
            kind: 'p',
            text: 'On my machine, with the seeded dataset, every screen in Durra answered at once. Fifty-odd invoices, twelve products, a handful of customers. That is the trap: a demo dataset is small enough that a bad query looks like a good one, and fast enough that nobody opens the query log.',
          },
          {
            kind: 'p',
            text: 'Then the client\u2019s data went in. The product list, the invoice list and the analytics screen went from instant to a wait you could feel, and the warehouse screens were worse because they touch stock in every row.',
          },
          { kind: 'h2', text: 'Four things were wrong' },
          {
            kind: 'list',
            items: [
              'N+1 queries: a list of rows, and one extra query per row for the customer, the warehouse or the line items',
              'No index on the columns the lists actually filter and sort by, so every filter read the whole table',
              'Reports computed from scratch on every request, even when nothing had changed since the last one',
              'Permission checks spread across the views, so the same rule was asked several times per page',
            ],
          },
          {
            kind: 'p',
            text: 'None of those is exotic. They are the four that show up in almost every Laravel system that grew a screen at a time: the eager loading that was never added, the index that was never created, the report that was never cached, and the authorization that never moved out of the Blade file.',
          },
          { kind: 'h2', text: 'What fixed it' },
          {
            kind: 'p',
            text: 'Eager loading first, because it is the biggest win for the least code: the list queries now load their relations up front instead of asking for them row by row. Then the indexes, added on the columns that appear in a where clause or an order by, not on every column that felt important. The schema ended up with 36 tables and 62 indexes, and each one of those 62 is there because a query needed it.',
          },
          {
            kind: 'p',
            text: 'Reports got a cache layer with an explicit invalidation: when an invoice, a return or a stock count is written, the reports that depend on it are cleared. Not a time-based cache that serves yesterday\u2019s numbers for an hour, because in this system a stale total is a wrong total.',
          },
          {
            kind: 'p',
            text: 'Permissions moved into policies, one per model, and the screens ask the policy instead of rebuilding the rule. That made the pages cheaper and, more importantly, made the rule exist once instead of five times.',
          },
          { kind: 'h2', text: 'What I learned' },
          {
            kind: 'p',
            text: 'Read the query log before touching anything. Every one of these four was visible in the log within a minute: the same query repeated forty times, the filter with no index, the report running on every request. Guessing at performance without the log is how you spend a day optimizing the one screen that was fine.',
          },
          {
            kind: 'p',
            text: 'And performance is a decision you make while writing, not a pass you do at the end. The eager loading is one line at the point where the list is built; found later, it is a refactor. The index is one line in a migration; found later, it is a migration plus a maintenance window on a live database.',
          },
          {
            kind: 'p',
            text: 'The 45 tests are what let me change all of this without fear. A cache that is never invalidated and an index that is never used both look fine until a number is wrong, and the tests are the only thing that says the numbers still add up after the queries change.',
          },
        ],
        projectLabel: 'The system this comes from',
        backLabel: '\u2190 All articles',
      },
      ar: {
        title: 'الشاشة اللي بطّأت لما البيانات كبرت',
        alt: 'الأداء',
        lede: 'بيانات العرض بتخبّي كل مشاكل الأداء اللي عندك. والبيانات الحقيقية بتلاقيها كلها في أول أسبوع.',
        metaTitle: 'الشاشة اللي بطّأت لما البيانات كبرت',
        metaDescription:
          'اللي خلّى درّة تبطّأ لما دخلتها فواتير حقيقية: استعلامات N+1، وفهارس ناقصة، وتقارير تتحسب كل طلب، واللي عالج كل واحدة.',
        meta: '29 ديسمبر 2026 · من بناء درّة',
        body: [
          {
            kind: 'p',
            text: 'على جهازي، مع البيانات التجريبية، كل شاشة في درّة كانت بترد في لحظتها. خمسين فاتورة وشوية، واتناشر صنف، وعدد صغير من العملاء. ودي هي الفخ: بيانات العرض صغيرة كفاية إن الاستعلام الوحش يبان حلو، وسريعة كفاية إن محدش يفتح سجل الاستعلامات.',
          },
          {
            kind: 'p',
            text: 'وبعدين دخلت بيانات العميل. قائمة الأصناف وقائمة الفواتير وشاشة التحليلات انتقلوا من لحظة إلى انتظار بيتحس، وشاشات المخازن كانت أسوأ لأنها بتلمس المخزون في كل صف.',
          },
          { kind: 'h2', text: 'أربع حاجات كانت غلط' },
          {
            kind: 'list',
            items: [
              'استعلامات N+1: قائمة صفوف، واستعلام زيادة لكل صف عشان العميل أو المخزن أو بنود الفاتورة',
              'مفيش فهرس على الأعمدة اللي القوائم بتفلتر وترتب بيها فعلًا، فكل فلتر كان بيقرأ الجدول كله',
              'التقارير بتتحسب من الأول في كل طلب، حتى لو مفيش حاجة اتغيرت من آخر مرة',
              'فحص الصلاحيات منتشر في الواجهات، فنفس القاعدة بتتسأل كذا مرة في الصفحة',
            ],
          },
          {
            kind: 'p',
            text: 'مفيش واحدة من دول غريبة. دول الأربعة اللي بيظهروا في أي نظام Laravel كبر شاشة شاشة: التحميل المسبق اللي ما اتضافش، والفهرس اللي ما اتعملش، والتقرير اللي ما اتكاشش، والصلاحية اللي ما اتنقلتش من ملف Blade.',
          },
          { kind: 'h2', text: 'اللي عالجها' },
          {
            kind: 'p',
            text: 'التحميل المسبق الأول، لأنه أكبر مكسب بأقل كود: استعلامات القوائم بقت بتحمّل علاقاتها مرة واحدة بدل ما تسأل عنها صف صف. وبعده الفهارس، على الأعمدة اللي بتظهر في شرط أو في ترتيب، مش على كل عمود حسّيته مهمة. المخطط انتهى بـ36 جدول و62 فهرس، وكل واحد من الـ62 موجود لأن استعلام احتاجه.',
          },
          {
            kind: 'p',
            text: 'التقارير خدت طبقة كاش بإبطال صريح: لما فاتورة أو مرتجع أو محضر جرد يتكتب، التقارير اللي تعتمد عليه بتتمسح. مش كاش بالوقت يقدّم أرقام إمبارح لمدة ساعة، لأن في النظام ده الإجمالي القديم هو الإجمالي الغلط.',
          },
          {
            kind: 'p',
            text: 'والصلاحيات انتقلت لـPolicies، واحدة لكل موديل، والشاشات بتسأل الـPolicy بدل ما تعيد بناء القاعدة. ده خلّى الصفحات أرخص، والأهم خلّى القاعدة موجودة مرة واحدة بدل خمسة.',
          },
          { kind: 'h2', text: 'اللي اتعلمته' },
          {
            kind: 'p',
            text: 'اقرا سجل الاستعلامات قبل ما تلمس حاجة. كل واحدة من الأربعة كانت باينة في السجل في خلال دقيقة: نفس الاستعلام متكرر أربعين مرة، والفلتر اللي بلا فهرس، والتقرير اللي بيشتغل في كل طلب. التخمين في الأداء من غير السجل هو إزاي تصرف يومك في تحسين الشاشة الوحيدة اللي كانت كويسة.',
          },
          {
            kind: 'p',
            text: 'والأداء قرار بتاخده وانت بتكتب، مش مرحلة بتعملها في الآخر. التحميل المسبق سطر واحد في مكان بناء القائمة؛ ولو لقيته بعدين يبقى إعادة هيكلة. والفهرس سطر واحد في migration؛ ولو لقيته بعدين يبقى migration مع نافذة صيانة على قاعدة شغالة.',
          },
          {
            kind: 'p',
            text: 'والـ45 اختبارًا هم اللي خلوني أغير ده كله من غير خوف. الكاش اللي ما بيتمسحش والفهرس اللي ما بيتستخدمش، الاتنين بيبانوا كويسين لحد ما رقم يطلع غلط، والاختبارات هي الحاجة الوحيدة اللي بتقول إن الأرقام لسه بتتجمع صح بعد ما الاستعلامات اتغيرت.',
          },
        ],
        projectLabel: 'النظام اللي الكلام عنه',
        backLabel: '→ كل المقالات',
      },
    },
  },
];

export const articleSlugs = articles.map((a) => a.slug);
export const byArticleSlug = (slug: string) => articles.find((a) => a.slug === slug);
export const articleCopy = (article: Article, lang: Locale) => article.copy[lang];
export const articlesForProject = (slug: string) => articles.filter((a) => a.project === slug);
