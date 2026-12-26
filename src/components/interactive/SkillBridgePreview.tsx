import { useMemo, useState } from 'react';
import { CheckCircle2, AlertCircle, GitMerge, Layers, Sparkles } from 'lucide-react';

interface RolePreset {
  id: string;
  label: string;
  jdSkills: string[];
  roadmapPhases: { phase: string; title: string; duration: string; focus: string[] }[];
}

const ROLE_PRESETS: RolePreset[] = [
  {
    id: 'backend',
    label: 'Backend Engineer (SDE-1)',
    jdSkills: ['node.js', 'express.js', 'mongodb', 'rest apis', 'sql', 'docker', 'redis', 'system design', 'jwt'],
    roadmapPhases: [
      { phase: '01', title: 'Caching & Containerization', duration: '3 weeks', focus: ['Redis caching strategies', 'Docker multi-stage builds'] },
      { phase: '02', title: 'Distributed Foundations', duration: '4 weeks', focus: ['Load balancing & rate limits', 'Message queues & retries'] },
    ],
  },
  {
    id: 'fullstack',
    label: 'Full-Stack Developer',
    jdSkills: ['react.js', 'node.js', 'express.js', 'mongodb', 'typescript', 'rest apis', 'git', 'tailwind', 'aws'],
    roadmapPhases: [
      { phase: '01', title: 'Type-Safe Frontend', duration: '2 weeks', focus: ['TypeScript strict patterns', 'API contract typing'] },
      { phase: '02', title: 'Cloud Deployment', duration: '3 weeks', focus: ['AWS EC2 + S3 pipelines', 'CI/CD checks'] },
    ],
  },
  {
    id: 'ai-app',
    label: 'AI Application Engineer',
    jdSkills: ['python', 'node.js', 'rest apis', 'prompt engineering', 'llm', 'numpy', 'pandas', 'vector db', 'fastapi'],
    roadmapPhases: [
      { phase: '01', title: 'Python Data Stack', duration: '3 weeks', focus: ['NumPy vectorization', 'Pandas ETL workflows'] },
      { phase: '02', title: 'RAG & Evaluation', duration: '4 weeks', focus: ['Embeddings & vector stores', 'Structured output evals'] },
    ],
  },
];

const CANDIDATE_SKILLS = [
  'node.js',
  'express.js',
  'mongodb',
  'react.js',
  'rest apis',
  'sql',
  'jwt',
  'git',
  'python',
  'aws s3',
  'prompt engineering',
  'typescript',
  'docker',
  'redis',
  'numpy',
];

const PROJECT_TECHS = ['node.js', 'express.js', 'mongodb', 'react.js', 'rest apis', 'jwt', 'python'];

function levenshteinSimilarity(a: string, b: string): number {
  const matrix: number[][] = [];
  const lenA = a.length;
  const lenB = b.length;
  if (lenA === 0) return lenB === 0 ? 1 : 0;
  if (lenB === 0) return 0;
  for (let i = 0; i <= lenB; i++) matrix[i] = [i];
  for (let j = 0; j <= lenA; j++) matrix[0][j] = j;
  for (let i = 1; i <= lenB; i++) {
    for (let j = 1; j <= lenA; j++) {
      if (b[i - 1] === a[j - 1]) matrix[i][j] = matrix[i - 1][j - 1];
      else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return 1 - matrix[lenB][lenA] / Math.max(lenA, lenB);
}

/**
 * Uses the exact weighted scoring formula from SkillBridge-AI/backend/services/skillMatcher.js
 */
function calculateMatch(resumeSkills: string[], jdSkills: string[]) {
  const resumeSet = new Set(resumeSkills.map((s) => s.toLowerCase()));
  const jdSet = new Set(jdSkills.map((s) => s.toLowerCase()));
  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];
  const partialMatches: { resumeSkill: string; jdSkill: string; similarity: number }[] = [];

  for (const jdSkill of jdSet) {
    if (resumeSet.has(jdSkill)) {
      matchedSkills.push(jdSkill);
      continue;
    }
    let found = false;
    for (const rSkill of resumeSet) {
      const sim = levenshteinSimilarity(rSkill, jdSkill);
      if (rSkill.includes(jdSkill) || jdSkill.includes(rSkill) || sim > 0.75) {
        partialMatches.push({ resumeSkill: rSkill, jdSkill, similarity: sim });
        found = true;
        break;
      }
    }
    if (!found) missingSkills.push(jdSkill);
  }

  const totalJDSkills = jdSet.size || 1;
  const coreSkillsScore = Math.round((matchedSkills.length / totalJDSkills) * 60);
  const secondarySkillsScore = Math.round((partialMatches.length / totalJDSkills) * 20);
  const missingPenalty = Math.round((missingSkills.length / totalJDSkills) * 15);
  const projectOverlap = PROJECT_TECHS.filter((t) => jdSet.has(t)).length;
  const projectBonus = Math.min(projectOverlap * 3, 15);

  const totalScore = Math.max(
    0,
    Math.min(100, coreSkillsScore + secondarySkillsScore - missingPenalty + projectBonus)
  );

  return {
    matchedSkills,
    partialMatches,
    missingSkills,
    coreSkillsScore,
    secondarySkillsScore,
    missingPenalty,
    projectBonus,
    totalScore,
  };
}

export function SkillBridgePreview() {
  const [roleId, setRoleId] = useState<string>('backend');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    'node.js',
    'express.js',
    'mongodb',
    'react.js',
    'rest apis',
    'sql',
    'jwt',
    'git',
    'python',
    'aws s3',
    'prompt engineering',
  ]);
  const [tab, setTab] = useState<'match' | 'roadmap'>('match');

  const preset = ROLE_PRESETS.find((r) => r.id === roleId) ?? ROLE_PRESETS[0];

  const analysis = useMemo(
    () => calculateMatch(selectedSkills, preset.jdSkills),
    [selectedSkills, preset]
  );

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (analysis.totalScore / 100) * circumference;

  return (
    <div className="surface-panel rounded-2xl p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-indigo-400" />
          <span className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Interactive Preview · Actual skillMatcher.js Formula
          </span>
        </div>
        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--bg)] p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => setTab('match')}
            className={`rounded-md px-2.5 py-1 font-medium transition ${
              tab === 'match'
                ? 'bg-[var(--accent-soft)] text-[var(--text-primary)]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            Skill Match
          </button>
          <button
            type="button"
            onClick={() => setTab('roadmap')}
            className={`rounded-md px-2.5 py-1 font-medium transition ${
              tab === 'roadmap'
                ? 'bg-[var(--accent-soft)] text-[var(--text-primary)]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            Roadmap Schema
          </button>
        </div>
      </div>

      {/* Role selector */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {ROLE_PRESETS.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRoleId(r.id)}
            className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
              roleId === r.id
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      {tab === 'match' ? (
        <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
          {/* Score ring mirroring SkillBridge ScoreRing.jsx */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
            <div className="relative flex h-24 w-24 items-center justify-center">
              <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96">
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  fill="none"
                  stroke="var(--border-strong)"
                  strokeWidth="7"
                />
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  fill="none"
                  stroke={analysis.totalScore >= 65 ? '#10B981' : '#6366F1'}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-500 ease-out"
                />
              </svg>
              <div className="absolute text-center">
                <span className="font-mono-tabular text-2xl font-semibold text-[var(--text-primary)]">
                  {analysis.totalScore}
                </span>
                <span className="block text-[10px] text-[var(--text-muted)]">match %</span>
              </div>
            </div>

            <div className="mt-3 w-full space-y-1 font-mono-tabular text-[10px]">
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>Core (60)</span>
                <span className="text-emerald-400">+{analysis.coreSkillsScore}</span>
              </div>
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>Partial (20)</span>
                <span className="text-sky-400">+{analysis.secondarySkillsScore}</span>
              </div>
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>Projects (15)</span>
                <span className="text-indigo-400">+{analysis.projectBonus}</span>
              </div>
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>Missing (-15)</span>
                <span className="text-rose-400">-{analysis.missingPenalty}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3">
            <div>
              <p className="mb-1.5 text-[11px] font-medium text-[var(--text-muted)]">
                Toggle resume skills to recompute match score live:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {CANDIDATE_SKILLS.map((skill) => {
                  const active = selectedSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      className={`rounded-md border px-2 py-0.5 font-mono-tabular text-[10px] transition ${
                        active
                          ? 'border-indigo-500/45 bg-indigo-500/15 text-[var(--text-primary)]'
                          : 'border-[var(--border)] bg-transparent text-[var(--text-muted)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 text-[11px]">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <div>
                  <span className="font-medium text-[var(--text-primary)]">Matched ({analysis.matchedSkills.length}): </span>
                  <span className="text-[var(--text-secondary)]">
                    {analysis.matchedSkills.join(', ') || 'None yet'}
                  </span>
                </div>
              </div>
              {analysis.partialMatches.length > 0 && (
                <div className="flex items-start gap-2">
                  <GitMerge className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                  <div>
                    <span className="font-medium text-[var(--text-primary)]">
                      Partial ({analysis.partialMatches.length}):{' '}
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      {analysis.partialMatches.map((p) => `${p.resumeSkill} ≈ ${p.jdSkill}`).join(', ')}
                    </span>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                <div>
                  <span className="font-medium text-[var(--text-primary)]">Missing ({analysis.missingSkills.length}): </span>
                  <span className="text-[var(--text-secondary)]">
                    {analysis.missingSkills.join(', ') || 'Full match!'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          {preset.roadmapPhases.map((p) => (
            <div
              key={p.phase}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-tabular rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[10px] font-semibold text-indigo-400">
                    PHASE {p.phase}
                  </span>
                  <span className="text-sm font-medium text-[var(--text-primary)]">{p.title}</span>
                </div>
                <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                  {p.duration}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.focus.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                  >
                    <Layers className="h-3 w-3 text-indigo-400" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <p className="font-mono-tabular text-[10px] text-[var(--text-muted)]">
            Illustrative output shaped after Mongoose schema `Roadmap.phases[]` — generated at runtime by OpenRouter (`step-3.5-flash` → `nemotron-nano` fallback).
          </p>
        </div>
      )}
    </div>
  );
}
