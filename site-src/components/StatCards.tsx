import { copy, type Locale } from '../data/copy';
import { getPublicRepoCount, yearsOfExperience } from '../lib/site';

export default async function StatCards({ lang }: { lang: Locale }) {
  const t = copy[lang].stats;
  const repos = await getPublicRepoCount();
  const stats = [
    { num: String(yearsOfExperience()), label: t.years },
    { num: '109', label: t.tests },
    { num: String(repos), label: t.repos },
    { num: '450', label: t.listings },
  ];
  return (
    <div className="wrap">
      <div className="stats reveal" style={{ '--d': '420ms' } as React.CSSProperties}>
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <span className="stat-num">
              <bdi dir="ltr">
                <span className="stat-plus" aria-hidden="true">+</span>
                <span className="stat-value">{stat.num}</span>
              </bdi>
            </span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
