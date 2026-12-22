export const DEFAULT_EXCLUDED_REPOS = ['moderniman', 'mywebsite'];

function sanitizeHomepageUrl(raw) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Allow bare hostnames like "moderniman.github.io/demo" by prefixing https://,
  // while rejecting any explicit non-http(s) scheme such as javascript: or data:.
  const hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
  const candidate = hasScheme ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}

function buildTags(language, topics) {
  const seen = new Set();
  const tags = [];
  const rawTags = [
    ...(typeof language === 'string' && language.trim() ? [language.trim()] : []),
    ...(Array.isArray(topics) ? topics : []),
  ];

  for (const tag of rawTags) {
    if (typeof tag !== 'string') continue;
    const clean = tag.trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    tags.push(clean);
    if (tags.length >= 5) break;
  }

  return tags;
}

export function normalizeGithubRepos(rawRepos, options = {}) {
  if (!Array.isArray(rawRepos)) return [];

  const excluded = new Set(
    (options.exclude || DEFAULT_EXCLUDED_REPOS).map(name => String(name).toLowerCase())
  );

  return rawRepos
    .filter(repo => {
      if (!repo || typeof repo !== 'object') return false;
      if (repo.fork || repo.archived) return false;
      if (!repo.name || !repo.html_url) return false;
      return !excluded.has(String(repo.name).toLowerCase());
    })
    .map(repo => ({
      id: repo.id ?? repo.name,
      name: String(repo.name),
      description: typeof repo.description === 'string' ? repo.description.trim() : '',
      tags: buildTags(repo.language, repo.topics),
      link: sanitizeHomepageUrl(repo.homepage),
      repoUrl: String(repo.html_url),
      language: typeof repo.language === 'string' ? repo.language : null,
      stars: typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0,
      updatedAt: typeof repo.pushed_at === 'string' ? repo.pushed_at : null,
    }));
}

export async function fetchGithubProjects(username = 'ModerniMan', options = {}) {
  const {
    fetchImpl = fetch,
    revalidate = 3600,
    timeoutMs = 5000,
    exclude = DEFAULT_EXCLUDED_REPOS,
  } = options;

  const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=100`;

  try {
    const response = await fetchImpl(url, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'moderniman-cv',
      },
      next: { revalidate },
      signal: typeof AbortSignal !== 'undefined' && AbortSignal.timeout
        ? AbortSignal.timeout(timeoutMs)
        : undefined,
    });

    if (!response || !response.ok) return [];
    const data = await response.json();
    return normalizeGithubRepos(data, { exclude });
  } catch {
    return [];
  }
}
