/**
 * Server-only GitHub repository star fetcher.
 * Keeps `https://api.github.com` requests off the client so CSP `connect-src 'self'`
 * is never violated, and gracefully returns `null` on offline builds, timeouts,
 * rate limits, or non-200 responses.
 */

export type GitHubRepoRef = {
  owner: string;
  repo: string;
};

export function parseGitHubRepo(url?: string): GitHubRepoRef | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== "github.com" && parsed.hostname !== "www.github.com") {
      return null;
    }
    const segments = parsed.pathname
      .replace(/^\/+|\/+$/g, "")
      .replace(/\.git$/i, "")
      .split("/")
      .filter(Boolean);
    if (segments.length < 2) return null;
    const [owner, repo] = segments;
    if (!owner || !repo) return null;
    return { owner, repo };
  } catch {
    return null;
  }
}

export async function getGitHubStars(githubUrl?: string): Promise<number | null> {
  if (typeof window !== "undefined") return null;

  const ref = parseGitHubRepo(githubUrl);
  if (!ref) return null;

  try {
    const response = await fetch(`https://api.github.com/repos/${ref.owner}/${ref.repo}`, {
      headers: {
        "User-Agent": "francogregorio-portfolio",
        Accept: "application/vnd.github+json",
      },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(1500),
    });

    if (!response.ok) return null;

    const payload: unknown = await response.json();
    if (
      typeof payload === "object" &&
      payload !== null &&
      "stargazers_count" in payload &&
      typeof (payload as { stargazers_count: unknown }).stargazers_count === "number"
    ) {
      const count = (payload as { stargazers_count: number }).stargazers_count;
      return Number.isFinite(count) ? count : null;
    }

    return null;
  } catch {
    return null;
  }
}
