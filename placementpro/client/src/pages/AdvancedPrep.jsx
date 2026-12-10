import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Zap, ChevronRight, Star, Trophy, BookOpen, Code2, Database, Target,
  BarChart2, Rocket, Award, TrendingUp, Building2, Layers, Brain,
  Calculator, FileText, Cpu, MessageSquare,
} from 'lucide-react';
import { api } from '../lib/api';
import { useAuth } from '../lib/auth';

/* ─── Track definitions ─────────────────────────────────── */
const TRACKS = [
  {
    id: 'tcs-prime',
    name: 'TCS Prime',
    color: 'from-purple-600 to-indigo-600',
    ring: 'hover:ring-purple-500/30',
    badge: 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300',
    icon: '🏆',
    desc: 'Highest package band (₹7–9 LPA). Tests advanced quant, reasoning, verbal & coding.',
    difficulty: 'advanced',
    role: 'tcs_prime',
    tags: ['Advanced Quant', 'Logical Reasoning', 'Verbal', 'Coding'],
  },
  {
    id: 'tcs-digital',
    name: 'TCS Digital',
    color: 'from-blue-600 to-cyan-500',
    ring: 'hover:ring-blue-500/30',
    badge: 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
    icon: '💻',
    desc: 'Premium tech band (₹7 LPA). Requires strong DSA, CS fundamentals & problem-solving.',
    difficulty: 'hard',
    role: 'tcs_digital',
    tags: ['DSA', 'Coding', 'CS Fundamentals', 'Hard Problems'],
  },
  {
    id: 'infosys-sp',
    name: 'Infosys SP/DSE',
    color: 'from-emerald-600 to-teal-500',
    ring: 'hover:ring-emerald-500/30',
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    icon: '🌐',
    desc: 'System Engineer + SP (₹6.5 LPA). Covers quant, verbal, logical & technical rounds.',
    difficulty: 'hard',
    role: 'infosys_sp',
    tags: ['Quant', 'Logical', 'Technical MCQ', 'Communication'],
  },
  {
    id: 'capgemini-exceller',
    name: 'Capgemini Exceller',
    color: 'from-orange-500 to-red-500',
    ring: 'hover:ring-orange-500/30',
    badge: 'bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300',
    icon: '⚡',
    desc: 'Elite track (₹9.5+ LPA). Advanced tech screening including pseudo-code and essays.',
    difficulty: 'advanced',
    role: 'capgemini_exceller',
    tags: ['Pseudo-Code', 'Advanced CS', 'Communication', 'Aptitude'],
  },
];

/* ─── Topic quick-access cards ─────────────────────────── */
const QUICK_TOPICS = [
  { label: 'Advanced Quant',     icon: Calculator, subject: 'aptitude',  difficulty: 'advanced', color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' },
  { label: 'Hard Reasoning',     icon: Brain,       subject: 'reasoning', difficulty: 'hard',     color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40' },
  { label: 'Verbal Ability',     icon: MessageSquare,subject: 'english',  difficulty: 'hard',     color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/40' },
  { label: 'CS Fundamentals',    icon: Cpu,         subject: 'cs',        difficulty: 'hard',     color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' },
  { label: 'Coding Challenges',  icon: Code2,       to: '/coding?difficulty=advanced',             color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
  { label: 'SQL Advanced',       icon: Database,    to: '/sql?difficulty=hard',                    color: 'text-orange-600 bg-orange-50 dark:bg-orange-950/40' },
  { label: 'Mock Tests',         icon: FileText,    to: '/mocks',                                  color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
  { label: 'Full Drill',         icon: Target,      to: '/drill',                                  color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/40' },
];

/* ─── Tips ──────────────────────────────────────────────── */
const TIPS = [
  'Solve at least 5 advanced-difficulty questions every day.',
  'Review wrong answers immediately — patterns repeat in exams.',
  'For TCS Prime: focus heavily on number series & data interpretation.',
  'Verbal: aim for 100% accuracy in reading comprehension.',
  'TCS Digital: practice DP, graphs & trees from the Coding Arena.',
  'Time management: allocate max 90 seconds per aptitude question.',
];

export default function AdvancedPrep() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [stats, setStats] = useState(null);
  const [tip] = useState(() => TIPS[Math.floor(Math.random() * TIPS.length)]);

  useEffect(() => {
    api.get('/questions?difficulty=advanced&limit=1')
      .then((r) => setStats({ advancedTotal: r?.total ?? '110+' }))
      .catch(() => setStats({ advancedTotal: '110+' }));
  }, []);

  const goToPractice = (params) => {
    const qs = new URLSearchParams(params).toString();
    nav(`/practice?${qs}`);
  };

  return (
    <div className="space-y-8 pb-10">
      {/* ── Hero ── */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-purple-700 to-blue-800 p-8 shadow-2xl shadow-indigo-900/40">
        {/* bg decoration */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-16 -right-16 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-56 w-56 rounded-full bg-white/5 blur-2xl" />
        </div>

        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="rounded-xl bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                ⚡ Advanced Tracks
              </span>
              <span className="rounded-xl bg-yellow-400/20 px-3 py-1 text-xs font-bold text-yellow-200 backdrop-blur-sm">
                TCS Prime / SP / Exceller
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-white leading-tight">
              Advanced Placement<br />Preparation Hub
            </h1>
            <p className="mt-2 max-w-lg text-sm text-indigo-200 leading-relaxed">
              Targeted practice for premium job bands — TCS Prime, TCS Digital, Infosys SP/DSE
              and Capgemini Exceller. Harder questions, real exam patterns, curated tracks.
            </p>
          </div>
          <div className="flex flex-col items-end gap-3 shrink-0">
            <div className="rounded-2xl bg-white/10 px-5 py-4 backdrop-blur-sm text-center">
              <div className="text-3xl font-black text-white">{stats?.advancedTotal ?? '…'}</div>
              <div className="text-xs text-indigo-300 mt-0.5">Advanced Questions</div>
            </div>
            <button
              onClick={() => goToPractice({ difficulty: 'advanced' })}
              className="flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-indigo-700 shadow-lg hover:bg-indigo-50 transition"
            >
              <Zap className="h-4 w-4" /> Start Practice
            </button>
          </div>
        </div>
      </div>

      {/* ── Daily Tip ── */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-200/70 bg-amber-50 px-5 py-4 dark:border-amber-900/40 dark:bg-amber-950/20">
        <span className="text-xl mt-0.5">💡</span>
        <div>
          <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide">Today's Tip</span>
          <p className="text-sm text-amber-900 dark:text-amber-200 mt-0.5">{tip}</p>
        </div>
      </div>

      {/* ── Company Tracks ── */}
      <div>
        <div className="mb-4 flex items-center gap-2">
          <Trophy className="h-5 w-5 text-purple-600 dark:text-purple-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Company Tracks</h2>
          <span className="ml-auto text-xs text-slate-500 dark:text-gray-400">Pick your target company</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {TRACKS.map((track) => (
            <div
              key={track.id}
              className={`group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 hover:shadow-md transition-shadow ring-2 ring-transparent ${track.ring} cursor-pointer`}
              onClick={() => goToPractice({ difficulty: track.difficulty, targetRole: track.role })}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && goToPractice({ difficulty: track.difficulty, targetRole: track.role })}
            >
              <div className="flex items-start justify-between gap-3">
                <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${track.color} flex items-center justify-center text-2xl shadow-sm flex-shrink-0`}>
                  {track.icon}
                </div>
                <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-slate-700 dark:group-hover:text-gray-200 transition mt-1 flex-shrink-0" />
              </div>
              <div className="mt-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{track.name}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${track.badge}`}>
                    {track.difficulty.toUpperCase()}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-gray-400 leading-relaxed">{track.desc}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {track.tags.map((t) => (
                    <span key={t} className="rounded-lg bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-gray-800 dark:text-gray-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Quick Topic Access ── */}
      <div>
        <div className="mb-4 flex items-center gap-2">
          <Rocket className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Quick Topic Access</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {QUICK_TOPICS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.label}
                onClick={() => t.to ? nav(t.to) : goToPractice({ subject: t.subject, difficulty: t.difficulty })}
                className="group flex flex-col items-center gap-2.5 rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm hover:shadow-md transition dark:border-gray-800 dark:bg-gray-900"
              >
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${t.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold text-slate-700 dark:text-gray-300 leading-tight">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Exam Pattern Summary ── */}
      <div>
        <div className="mb-4 flex items-center gap-2">
          <BarChart2 className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Exam Pattern Summary</h2>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-gray-800">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 dark:border-gray-800 dark:bg-gray-900/60">
                <th className="px-4 py-3 text-left font-bold text-slate-600 dark:text-gray-300">Track</th>
                <th className="px-4 py-3 text-center font-bold text-slate-600 dark:text-gray-300">Sections</th>
                <th className="px-4 py-3 text-center font-bold text-slate-600 dark:text-gray-300">Duration</th>
                <th className="px-4 py-3 text-center font-bold text-slate-600 dark:text-gray-300">Package</th>
                <th className="px-4 py-3 text-center font-bold text-slate-600 dark:text-gray-300">Focus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 bg-white dark:divide-gray-800/60 dark:bg-gray-900">
              {[
                { name: 'TCS Prime', sections: 'Quant + Reasoning + Verbal + Coding + Advanced', dur: '120 min', pkg: '₹7–9 LPA', focus: 'Advanced difficulty', color: 'text-purple-600' },
                { name: 'TCS Digital', sections: 'Coding + CS MCQ + Cognitive', dur: '90 min', pkg: '₹7 LPA', focus: 'DSA + CS theory', color: 'text-blue-600' },
                { name: 'Infosys SP/DSE', sections: 'Quant + Verbal + Logical + Technical', dur: '100 min', pkg: '₹6.5 LPA', focus: 'Balanced + speed', color: 'text-emerald-600' },
                { name: 'Capgemini Exceller', sections: 'Pseudo-code + Aptitude + Essay + Tech', dur: '95 min', pkg: '₹9.5+ LPA', focus: 'Problem formulation', color: 'text-orange-600' },
              ].map((row) => (
                <tr key={row.name} className="hover:bg-slate-50/50 dark:hover:bg-gray-800/30 transition">
                  <td className={`px-4 py-3 font-bold ${row.color}`}>{row.name}</td>
                  <td className="px-4 py-3 text-center text-slate-600 dark:text-gray-400">{row.sections}</td>
                  <td className="px-4 py-3 text-center font-semibold text-slate-700 dark:text-gray-300">{row.dur}</td>
                  <td className="px-4 py-3 text-center font-bold text-emerald-600 dark:text-emerald-400">{row.pkg}</td>
                  <td className="px-4 py-3 text-center text-slate-600 dark:text-gray-400">{row.focus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── CTA ── */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => goToPractice({ difficulty: 'advanced' })}
          className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 hover:opacity-90 transition"
        >
          <Zap className="h-5 w-5" /> Practice Advanced Questions
        </button>
        <button
          onClick={() => nav('/mocks')}
          className="flex-1 flex items-center justify-center gap-2 rounded-2xl border border-indigo-200 bg-white py-4 text-sm font-bold text-indigo-700 hover:bg-indigo-50 transition dark:border-indigo-900 dark:bg-gray-900 dark:text-indigo-300 dark:hover:bg-indigo-950/30"
        >
          <Award className="h-5 w-5" /> Take a Full Mock Test
        </button>
      </div>
    </div>
  );
}
