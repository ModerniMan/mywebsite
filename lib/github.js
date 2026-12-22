export const DEFAULT_EXCLUDED_REPOS = ['moderniman', 'mywebsite'];

function sanitizeHttpUrl(raw, { allowBareHostname = false } = {}) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed)) return null;

  const hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
  if (!hasScheme && !allowBareHostname) return null;

  const candidate = hasScheme ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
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

  const normalized = [];
  for (const repo of rawRepos) {
    if (!repo || typeof repo !== 'object') continue;
    if (repo.fork || repo.archived) continue;
    if (!repo.name) continue;
    if (excluded.has(String(repo.name).toLowerCase())) continue;

    const repoUrl = sanitizeHttpUrl(repo.html_url, { allowBareHostname: false });
    if (!repoUrl) continue;

    normalized.push({
      id: repo.id ?? repo.name,
      name: String(repo.name),
      description: typeof repo.description === 'string' ? repo.description.trim() : '',
      tags: buildTags(repo.language, repo.topics),
      link: sanitizeHttpUrl(repo.homepage, { allowBareHostname: true }),
      repoUrl,
      language: typeof repo.language === 'string' ? repo.language : null,
      stars: typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0,
      updatedAt: typeof repo.pushed_at === 'string' ? repo.pushed_at : null,
    });
  }

  return normalized;
}

export async function fetchGithubProjects(username = 'ModerniMan', options = {}) {
  const {
    fetchImpl = fetch,
    revalidate = 3600,
    timeoutMs = 5000,
    exclude = DEFAULT_EXCLUDED_REPOS,
  } = options;

  const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=100`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error('GitHub fetch timed out')), timeoutMs);

  try {
    const response = await fetchImpl(url, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'moderniman-cv',
      },
      next: { revalidate },
      signal: controller.signal,
    });

    if (!response || !response.ok) return [];
    const data = await response.json();
    return normalizeGithubRepos(data, { exclude });
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}
