/**
 * Canonical external handles & URL builders.
 * Single source of truth for GitHub links across profile, case studies,
 * footer, command palette and structured data.
 */
export const GITHUB_HANDLE = "franco0354" as const;
export const GITHUB_URL = `https://github.com/${GITHUB_HANDLE}` as const;

export function githubRepo(repo: string): string {
  return `${GITHUB_URL}/${repo}`;
}
