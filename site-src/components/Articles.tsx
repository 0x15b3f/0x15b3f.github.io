import { copy, base, type Locale } from '../data/copy';
import { SITE } from './SiteShell';
import { articles, articleCopy, articlesForProject, byArticleSlug, type ArticleBlock } from '../data/articles';
import { bySlug, projectCopy, relatedProjects } from '../data/projects';

function Block({ block }: { block: ArticleBlock }) {
  if (block.kind === 'h2') return <h2>{block.text}</h2>;
  if (block.kind === 'list') {
    return (
      <ul className="p-list">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return <p>{block.text}</p>;
}

export function ArticlesPage({ lang }: { lang: Locale }) {
  const t = copy[lang].articlesPage;
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow reveal">{t.eyebrow}</p>
          <h1 className="reveal">{t.title}</h1>
          <p className="lede reveal">{t.lede}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="service-list">
            {articles.map((article) => {
              const c = articleCopy(article, lang);
              const href = `${base(lang)}/articles/${article.slug}/`;
              return (
                <article className="service reveal" key={article.slug}>
                  <span className="service-num">{article.num}</span>
                  <div>
                    <p className="eyebrow">{c.meta}</p>
                    <h2>
                      <a className="project-title" href={href}>
                        {c.title}
                      </a>
                    </h2>
                    <p>{c.lede}</p>
                    <p className="page-more">
                      <a href={href}>{t.read}</a>
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="note">{t.note}</p>
        </div>
      </section>
    </>
  );
}

/** BlogPosting structured data: the part search engines actually read for an article. */
function ArticleJsonLd({ lang, slug }: { lang: Locale; slug: string }) {
  const article = byArticleSlug(slug);
  if (!article) return null;
  const c = articleCopy(article, lang);
  const name = lang === 'ar' ? 'إسماعيل محمد' : 'Ismail Mohamed';
  const url = `${SITE}${base(lang)}/articles/${article.slug}/`;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: c.metaTitle,
    description: c.metaDescription,
    inLanguage: lang === 'ar' ? 'ar' : 'en',
    datePublished: article.date,
    dateModified: article.date,
    author: { '@type': 'Person', name, url: `${SITE}${base(lang)}/` },
    publisher: { '@type': 'Person', name, url: `${SITE}${base(lang)}/` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    image: `${SITE}/assets/og-articles.png`,
    keywords: article.keywords[lang].join(', '),
    articleSection: lang === 'ar' ? 'هندسة البرمجيات' : 'Software engineering',
    isPartOf: { '@type': 'Blog', name: copy[lang].articlesPage.title, url: `${SITE}${base(lang)}/articles/` },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function ArticlePageView({ lang, slug }: { lang: Locale; slug: string }) {
  const article = byArticleSlug(slug);
  const c = article ? articleCopy(article, lang) : null;
  const project = article ? bySlug(article.project) : undefined;
  if (!article || !c) return null;
  const projectTitle = project ? projectCopy(project, lang).title : '';
  return (
    <article className="wrap">
      <ArticleJsonLd lang={lang} slug={article.slug} />
      <header className="p-hero">
        <a className="back" href={`${base(lang)}/articles/`}>
          {c.backLabel}
        </a>
        <p className="eyebrow">{c.meta}</p>
        <h1>
          {c.title}
          {c.alt ? <span className="project-alt"> {c.alt}</span> : null}
        </h1>
        <p className="lede">{c.lede}</p>
      </header>
      <div className="prose">
        {c.body.map((block, i) => (
          <Block block={block} key={`${block.kind}-${i}`} />
        ))}
        {project ? (
          <p className="note">
            {c.projectLabel}:{' '}
            <a href={`${base(lang)}/projects/${project.slug}/`}>{projectTitle}</a>
          </p>
        ) : null}
      </div>
    </article>
  );
}

/** The articles about a project, shown at the bottom of the project page. */
export function RelatedArticles({ lang, projectSlug }: { lang: Locale; projectSlug: string }) {
  const list = articlesForProject(projectSlug);
  if (!list.length) return null;
  const t = copy[lang].projectPage;
  return (
    <div className="more">
      <h3 className="more-title">{t.writing}</h3>
      <ul className="more-list">
        {list.map((article) => {
          const c = articleCopy(article, lang);
          return (
            <li key={article.slug}>
              <a href={`${base(lang)}/articles/${article.slug}/`}>{c.title}</a>
              <span className="more-desc">{c.lede}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export const articleParams = () => articles.map((a) => ({ slug: a.slug }));

export function RelatedProjects({ lang, slug }: { lang: Locale; slug: string }) {
  const list = (relatedProjects[slug] ?? []).flatMap((s) => {
    const p = bySlug(s);
    return p ? [p] : [];
  });
  if (!list.length) return null;
  return (
    <div className="more">
      <h3 className="more-title">{lang === 'ar' ? 'مشاريع ذات صلة' : 'Related projects'}</h3>
      <ul className="more-list">
        {list.map((project) => {
          const c = projectCopy(project, lang);
          return (
            <li key={project.slug}>
              <a href={`${base(lang)}/projects/${project.slug}/`}>{c.title}</a>
              <span className="more-desc">{c.sub}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
