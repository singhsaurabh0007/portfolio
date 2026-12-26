import { useEffect, useState } from 'react';
import { SITE_META, VERIFIED_CODING_STATS } from '../data/profile';

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubActivityState {
  loading: boolean;
  isLive: boolean;
  error: string | null;
  publicRepos: number;
  contributionsTotal: number;
  repos: GitHubRepoSummary[];
  languages: { name: string; bytes: number; color: string }[];
  calendar: ContributionDay[];
}

const LANG_COLORS: Record<string, string> = {
  JavaScript: '#F59E0B',
  TypeScript: '#3178C6',
  'C++': '#3B82F6',
  Java: '#EF4444',
  Python: '#10B981',
  HTML: '#F97316',
  CSS: '#6366F1',
  CMake: '#94A3B8',
  PowerShell: '#14B8A6',
  'Jupyter Notebook': '#EC4899',
  Makefile: '#64748B',
};

const FALLBACK_REPOS: GitHubRepoSummary[] = [
  {
    id: 1,
    name: 'ResQRoute',
    description:
      'Real-world Emergency Response & Evacuation Optimization System with C++ Dijkstra/A* routing on OpenStreetMap data.',
    html_url: 'https://github.com/singhsaurabh0007/ResQRoute',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-09-20T18:33:46Z',
  },
  {
    id: 2,
    name: 'SkillBridge-AI',
    description: 'AI-Powered Career Guidance & Skill Gap Analyzer built with MERN stack and OpenRouter LLM APIs.',
    html_url: 'https://github.com/singhsaurabh0007/SkillBridge-AI',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-08-31T04:52:54Z',
  },
  {
    id: 3,
    name: 'smart-library-system-cpp',
    description: 'Layered OOP Library Management CLI written in C++17 with CMake and nlohmann/json storage.',
    html_url: 'https://github.com/singhsaurabh0007/smart-library-system-cpp',
    language: 'C++',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-03-06T18:43:26Z',
  },
  {
    id: 4,
    name: 'Event-Notification-System',
    description: 'Event-Driven Notification System using Spring Boot, Application Events, and @Async listeners.',
    html_url: 'https://github.com/singhsaurabh0007/Event-Notification-System',
    language: 'Java',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-30T06:25:03Z',
  },
  {
    id: 5,
    name: 'Heartify',
    description: 'Real-time heart disease prediction and prevention web app built with Flask and Scikit-learn.',
    html_url: 'https://github.com/singhsaurabh0007/Heartify',
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2025-10-19T09:29:51Z',
  },
  {
    id: 6,
    name: 'Personal-Portfolio',
    description: 'Earlier personal portfolio repository.',
    html_url: 'https://github.com/singhsaurabh0007/Personal-Portfolio',
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-30T04:33:45Z',
  },
];

export function useGitHubActivity(): GitHubActivityState {
  const [state, setState] = useState<GitHubActivityState>({
    loading: true,
    isLive: false,
    error: null,
    publicRepos: VERIFIED_CODING_STATS.githubFallback.publicRepos,
    contributionsTotal: VERIFIED_CODING_STATS.githubFallback.contributionsLastYear,
    repos: FALLBACK_REPOS,
    languages: VERIFIED_CODING_STATS.githubFallback.languages,
    calendar: [],
  });

  useEffect(() => {
    const controller = new AbortController();
    const user = SITE_META.githubUsername;

    async function load() {
      let isLive = false;
      let publicRepos = VERIFIED_CODING_STATS.githubFallback.publicRepos;
      let repos = FALLBACK_REPOS;
      let contributionsTotal = VERIFIED_CODING_STATS.githubFallback.contributionsLastYear;
      let calendar: ContributionDay[] = [];
      let languages = VERIFIED_CODING_STATS.githubFallback.languages;
      let errMsg: string | null = null;

      try {
        const [profileRes, reposRes, contribRes] = await Promise.allSettled([
          fetch(`https://api.github.com/users/${user}`, { signal: controller.signal }),
          fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`, {
            signal: controller.signal,
          }),
          fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, {
            signal: controller.signal,
          }),
        ]);

        if (profileRes.status === 'fulfilled' && profileRes.value.ok) {
          const profile = await profileRes.value.json();
          if (typeof profile.public_repos === 'number') {
            publicRepos = profile.public_repos;
            isLive = true;
          }
        }

        if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
          const data: GitHubRepoSummary[] = await reposRes.value.json();
          if (Array.isArray(data) && data.length > 0) {
            repos = data;
            isLive = true;
            // Fetch repo language byte breakdowns gracefully
            const langTotals: Record<string, number> = {};
            const langResults = await Promise.allSettled(
              data.slice(0, 8).map((r) =>
                fetch(`https://api.github.com/repos/${user}/${r.name}/languages`, {
                  signal: controller.signal,
                }).then((res) => (res.ok ? res.json() : {}))
              )
            );
            langResults.forEach((lr) => {
              if (lr.status === 'fulfilled' && lr.value && typeof lr.value === 'object') {
                Object.entries(lr.value as Record<string, number>).forEach(([k, v]) => {
                  langTotals[k] = (langTotals[k] || 0) + v;
                });
              }
            });
            const computed = Object.entries(langTotals)
              .map(([name, bytes]) => ({
                name,
                bytes,
                color: LANG_COLORS[name] || '#94A3B8',
              }))
              .sort((a, b) => b.bytes - a.bytes);
            if (computed.length > 0) {
              languages = computed;
            }
          }
        }

        if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
          const cData = await contribRes.value.json();
          if (cData && Array.isArray(cData.contributions)) {
            calendar = cData.contributions;
            isLive = true;
          }
          if (cData?.total && typeof cData.total.lastYear === 'number') {
            contributionsTotal = cData.total.lastYear;
          }
        }

        if (!isLive) {
          errMsg = 'Showing verified GitHub snapshot (live API temporarily unreachable or rate-limited).';
        }
      } catch {
        errMsg = 'Showing verified GitHub snapshot.';
      }

      if (!controller.signal.aborted) {
        setState({
          loading: false,
          isLive,
          error: errMsg,
          publicRepos,
          contributionsTotal,
          repos,
          languages,
          calendar,
        });
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return state;
}
