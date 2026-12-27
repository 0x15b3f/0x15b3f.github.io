export const START_YEAR = 2020;
export const GITHUB_USER = '0x15b3f';

/** Public repos stored as a fallback for when the GitHub API is unreachable or rate limited. */
const FALLBACK_PUBLIC_REPOS = 54;

/** Experience years, always derived from START_YEAR so nothing has to be edited by hand. */
export function yearsOfExperience(now: Date = new Date()): number {
  return Math.max(1, now.getFullYear() - START_YEAR);
}

/** GitHub public repo count, fetched server-side at build time with a stored fallback. */
export async function getPublicRepoCount(): Promise<number> {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}`, {
      headers: { Accept: 'application/vnd.github+json' },
      next: { revalidate: 21600 },
    });
    if (!res.ok) return FALLBACK_PUBLIC_REPOS;
    const data = (await res.json()) as { public_repos?: number };
    return typeof data.public_repos === 'number' ? data.public_repos : FALLBACK_PUBLIC_REPOS;
  } catch {
    return FALLBACK_PUBLIC_REPOS;
  }
}
