import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeGithubRepos, fetchGithubProjects } from '../lib/github.js';

test('filters out forks, archived repos, and excluded meta repos case-insensitively', () => {
  const raw = [
    { id: 1, name: 'ModerniMan', fork: false, archived: false, html_url: 'https://github.com/ModerniMan/ModerniMan' },
    { id: 2, name: 'MYWEBSITE', fork: false, archived: false, html_url: 'https://github.com/ModerniMan/mywebsite' },
    { id: 3, name: 'first-contributions', fork: true, archived: false, html_url: 'https://github.com/ModerniMan/first-contributions' },
    { id: 4, name: 'old-archived', fork: false, archived: true, html_url: 'https://github.com/ModerniMan/old-archived' },
    { id: 5, name: 'WOSBOT', fork: false, archived: false, html_url: 'https://github.com/ModerniMan/WOSBOT', language: 'JavaScript', topics: [] },
  ];

  const result = normalizeGithubRepos(raw);
  assert.equal(result.length, 1);
  assert.equal(result[0].name, 'WOSBOT');
  assert.equal(result[0].repoUrl, 'https://github.com/ModerniMan/WOSBOT');
});

test('handles null descriptions, empty topics, deduplicates language + topics, and caps at 5 tags', () => {
  const raw = [
    {
      id: 10,
      name: 'equipment-notifier',
      description: null,
      fork: false,
      archived: false,
      html_url: 'https://github.com/ModerniMan/equipment-notifier',
      language: 'JavaScript',
      topics: ['javascript', 'bot', 'telegram', 'alerts', 'node', 'extra-topic'],
      stargazers_count: 3,
      pushed_at: '2026-04-18T16:43:37Z',
    },
  ];

  const [repo] = normalizeGithubRepos(raw);
  assert.equal(repo.description, '');
  assert.deepEqual(repo.tags, ['JavaScript', 'bot', 'telegram', 'alerts', 'node']);
  assert.equal(repo.stars, 3);
  assert.equal(repo.updatedAt, '2026-04-18T16:43:37Z');
});

test('accepts http(s) homepage URLs and rejects unsafe, placeholder, or blank URLs', () => {
  const raw = [
    { id: 1, name: 'valid-https', fork: false, archived: false, html_url: 'https://github.com/u/1', homepage: 'https://example.com/demo' },
    { id: 2, name: 'unsafe-js', fork: false, archived: false, html_url: 'https://github.com/u/2', homepage: 'javascript:alert(1)' },
    { id: 3, name: 'blank-home', fork: false, archived: false, html_url: 'https://github.com/u/3', homepage: '   ' },
    { id: 4, name: 'bare-domain', fork: false, archived: false, html_url: 'https://github.com/u/4', homepage: 'moderniman.github.io/demo' },
    { id: 5, name: 'unsafe-data', fork: false, archived: false, html_url: 'https://github.com/u/5', homepage: 'data:text/html,<script>alert(1)</script>' },
    { id: 6, name: 'placeholder-tbd', fork: false, archived: false, html_url: 'https://github.com/u/6', homepage: 'TBD' },
    { id: 7, name: 'placeholder-na', fork: false, archived: false, html_url: 'https://github.com/u/7', homepage: 'N/A' },
    { id: 8, name: 'whitespace-host', fork: false, archived: false, html_url: 'https://github.com/u/8', homepage: 'not a url' },
  ];

  const result = normalizeGithubRepos(raw);
  assert.equal(result[0].link, 'https://example.com/demo');
  assert.equal(result[1].link, null);
  assert.equal(result[2].link, null);
  assert.equal(result[3].link, 'https://moderniman.github.io/demo');
  assert.equal(result[4].link, null);
  assert.equal(result[5].link, null);
  assert.equal(result[6].link, null);
  assert.equal(result[7].link, null);
});

test('drops repos with unsafe html_url and handles non-array payloads safely', () => {
  assert.deepEqual(normalizeGithubRepos(null), []);
  assert.deepEqual(normalizeGithubRepos({ message: 'rate limited' }), []);

  const raw = [
    { id: 1, name: 'bad-repo-url', fork: false, archived: false, html_url: 'javascript:alert(1)' },
    { id: 2, name: 'good-repo-url', fork: false, archived: false, html_url: 'https://github.com/ModerniMan/good' },
  ];
  const result = normalizeGithubRepos(raw);
  assert.equal(result.length, 1);
  assert.equal(result[0].name, 'good-repo-url');
});

test('fetchGithubProjects calls GitHub API with required headers and returns normalized repos', async () => {
  let capturedUrl = '';
  let capturedOptions = null;

  const mockFetch = async (url, options) => {
    capturedUrl = url;
    capturedOptions = options;
    return {
      ok: true,
      async json() {
        return [
          {
            id: 42,
            name: 'yken_staic',
            description: 'Static tool',
            fork: false,
            archived: false,
            html_url: 'https://github.com/ModerniMan/yken_staic',
            homepage: 'https://moderniman.github.io/yken_staic/',
            language: 'CSS',
            topics: ['html'],
            stargazers_count: 1,
            pushed_at: '2026-10-26T16:10:02Z',
          },
        ];
      },
    };
  };

  const repos = await fetchGithubProjects('ModerniMan', { fetchImpl: mockFetch });
  assert.match(capturedUrl, /https:\/\/api\.github\.com\/users\/ModerniMan\/repos/);
  assert.equal(capturedOptions.headers.Accept, 'application/vnd.github+json');
  assert.ok(capturedOptions.headers['User-Agent']);
  assert.equal(capturedOptions.next.revalidate, 3600);
  assert.ok(capturedOptions.signal instanceof AbortSignal);
  assert.equal(repos.length, 1);
  assert.equal(repos[0].name, 'yken_staic');
  assert.equal(repos[0].link, 'https://moderniman.github.io/yken_staic/');
});

test('fetchGithubProjects aborts cleanly and returns empty array when fetch hangs past timeoutMs', async () => {
  let aborted = false;
  const hangingFetch = (_url, options) => new Promise((_resolve, reject) => {
    options.signal.addEventListener('abort', () => {
      aborted = true;
      reject(options.signal.reason || new Error('Aborted'));
    });
  });

  const repos = await fetchGithubProjects('ModerniMan', {
    fetchImpl: hangingFetch,
    timeoutMs: 25,
  });

  assert.equal(aborted, true);
  assert.deepEqual(repos, []);
});

test('fetchGithubProjects returns empty array on HTTP error, bad JSON, or network failure', async () => {
  const rateLimited = await fetchGithubProjects('ModerniMan', {
    fetchImpl: async () => ({ ok: false, status: 403, async json() { return {}; } }),
  });
  assert.deepEqual(rateLimited, []);

  const badJson = await fetchGithubProjects('ModerniMan', {
    fetchImpl: async () => ({ ok: true, async json() { throw new SyntaxError('Unexpected token'); } }),
  });
  assert.deepEqual(badJson, []);

  const networkError = await fetchGithubProjects('ModerniMan', {
    fetchImpl: async () => { throw new Error('ETIMEDOUT'); },
  });
  assert.deepEqual(networkError, []);
});
