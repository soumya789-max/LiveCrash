import { AlertTriangle, Flame, MinusCircle, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRelativeTime } from '../hooks/useRelativeTime';

const severityStyles = {
  fatal: 'border-rose-500/40 bg-rose-500/10 text-rose-200',
  error: 'border-orange-500/40 bg-orange-500/10 text-orange-200',
  warning: 'border-amber-500/40 bg-amber-500/10 text-amber-200',
};

export function IssueCard({ issue, onResolve, onIgnore }) {
  const relative = useRelativeTime(issue.lastSeen);
  const severity = (issue.severity || 'error').toLowerCase();

  return (
    <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-5 shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:border-cyan-400/20">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${severityStyles[severity] || severityStyles.error}`}>
            {severity === 'fatal' ? <Flame size={12} /> : <AlertTriangle size={12} />}
            {severity}
          </div>
          <Link to={`/issues/${issue.fingerprint}`} className="mt-3 block text-lg font-semibold text-white">
            {issue.title}
          </Link>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-400">
            <span>Occurred {issue.count ?? 1} times</span>
            <span>{relative}</span>
            {issue.isTrending ? (
              <span className="inline-flex items-center gap-1 text-cyan-300"><TrendingUp size={14} /> Trending</span>
            ) : null}
          </div>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          {issue.status || 'active'}
        </span>
      </div>
      <div className="mt-5 flex gap-2">
        <button onClick={() => onResolve(issue)} className="rounded-xl bg-cyan-400 px-3 py-2 text-sm font-medium text-slate-950">
          Resolve
        </button>
        <button onClick={() => onIgnore(issue)} className="rounded-xl border border-white/10 px-3 py-2 text-sm text-slate-300">
          <MinusCircle size={14} className="mr-2 inline" />
          Mute
        </button>
      </div>
    </article>
  );
}
