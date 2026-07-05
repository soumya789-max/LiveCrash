import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { apiFetch } from '../utils/api';
import { Flame, AlertTriangle, ChevronRight, Terminal, Laptop, Navigation, Calendar, ShieldCheck } from 'lucide-react';
import { useRelativeTime } from '../hooks/useRelativeTime';

const severityStyles = {
  fatal: 'border-rose-500/40 bg-rose-500/10 text-rose-200',
  error: 'border-orange-500/40 bg-orange-500/10 text-orange-200',
  warning: 'border-amber-500/40 bg-amber-500/10 text-amber-200',
};

export default function IssueDetailPage() {
  const { fingerprint } = useParams();
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const relativeTime = useRelativeTime(issue?.lastSeen);

  useEffect(() => {
    setLoading(true);
    apiFetch(`/api/issues/${fingerprint}`)
      .then((data) => {
        setIssue(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [fingerprint]);

  if (loading) {
    return (
      <AppShell>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300">
          Loading issue details...
        </div>
      </AppShell>
    );
  }

  if (error || !issue) {
    return (
      <AppShell>
        <div className="rounded-3xl border border-rose-500/20 bg-rose-500/5 p-8 text-rose-300">
          Error loading issue: {error || 'Issue not found'}
        </div>
      </AppShell>
    );
  }

  const severity = (issue.severity || 'error').toLowerCase();
  const frames = issue.stackFrames || [];

  return (
    <AppShell>
      <div className="flex flex-col gap-6">
        {/* Breadcrumb Header */}
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <Link to="/projects" className="hover:text-white transition">Projects</Link>
          <ChevronRight size={14} />
          {issue.projectId && (
            <>
              <Link to={`/projects/${issue.projectId}/issues`} className="hover:text-white transition">Issues</Link>
              <ChevronRight size={14} />
            </>
          )}
          <span className="text-slate-500 font-mono select-all text-xs">{fingerprint}</span>
        </div>

        {/* Header Block */}
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex-1 min-w-[280px]">
              <div className="flex items-center gap-3">
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${severityStyles[severity] || severityStyles.error}`}>
                  {severity === 'fatal' ? <Flame size={12} /> : <AlertTriangle size={12} />}
                  {severity}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-slate-400 capitalize">
                  {issue.status || 'active'}
                </span>
              </div>
              <h1 className="mt-4 text-2xl md:text-3xl font-semibold text-white tracking-tight leading-snug">
                {issue.title}
              </h1>
              <p className="mt-2 text-xs font-mono text-slate-500 font-sans">Fingerprint: {fingerprint}</p>
            </div>
            
            <div className="rounded-2xl border border-white/5 bg-slate-900/50 p-4 text-center min-w-[120px]">
              <div className="text-2xl font-bold text-white">{issue.count ?? 1}</div>
              <div className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase mt-1">Events</div>
            </div>
          </div>
        </section>

        {/* Metadata Details Grid */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
            <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold tracking-widest uppercase">
              <Laptop size={14} className="text-cyan-400" />
              <span>Browser</span>
            </div>
            <div className="mt-2 text-base font-semibold text-slate-200 break-words">{issue.metadata?.browser || 'Unknown'}</div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
            <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold tracking-widest uppercase">
              <Terminal size={14} className="text-cyan-400" />
              <span>Operating System</span>
            </div>
            <div className="mt-2 text-base font-semibold text-slate-200 break-words">{issue.metadata?.os || 'Unknown'}</div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
            <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold tracking-widest uppercase">
              <Navigation size={14} className="text-cyan-400" />
              <span>URL Path</span>
            </div>
            <div className="mt-2 text-base font-semibold text-slate-200 break-all">{issue.metadata?.url || 'Unknown'}</div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
            <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold tracking-widest uppercase">
              <Calendar size={14} className="text-cyan-400" />
              <span>Last Seen</span>
            </div>
            <div className="mt-2 text-base font-semibold text-slate-200">{relativeTime}</div>
          </div>
        </section>

        {/* Stack Trace Container */}
        <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <h2 className="text-lg font-semibold text-white font-sans">Parsed Stack Trace</h2>
          <p className="text-xs text-slate-500 mt-0.5">V8 stack frames extracted chronologically. Pinned culprits highlighted.</p>
          <div className="mt-4 grid gap-3">
            {frames.length ? (
              frames.map((frame, index) => {
                const isCulprit = index === 0;
                return (
                  <div
                    key={`${frame.file || index}-${index}`}
                    className={`rounded-2xl border p-4 text-sm transition duration-150 ${isCulprit ? 'border-rose-500/40 bg-rose-500/10 text-rose-100' : 'border-white/5 bg-slate-950 hover:bg-slate-900/40 text-slate-300'}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-semibold tracking-tight">
                        {frame.functionName || 'anonymous'}
                      </span>
                      {isCulprit && (
                        <span className="rounded bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold text-rose-300 uppercase tracking-widest">
                          Culprit Frame
                        </span>
                      )}
                    </div>
                    <div className="mt-2 font-mono text-xs text-slate-500 break-all">
                      {frame.file || 'unknown-file'}
                      {typeof frame.line === 'number' ? `:${frame.line}` : ''}
                      {typeof frame.column === 'number' ? `:${frame.column}` : ''}
                    </div>
                  </div>
                );
              })
            ) : (
              <pre className="overflow-auto rounded-2xl border border-white/5 bg-slate-950 p-4 font-mono text-xs text-slate-400 whitespace-pre-wrap break-all leading-relaxed">
                {issue.sampleStack || 'No stack trace provided'}
              </pre>
            )}
          </div>
        </section>

        {/* Breadcrumbs Timeline */}
        <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 mb-6">
          <h2 className="text-lg font-semibold text-white font-sans">Breadcrumbs Event Log</h2>
          <p className="text-xs text-slate-500 mt-0.5">Preceding telemetry caught by the client SDK buffer.</p>
          
          <div className="mt-6 relative pl-6 border-l border-white/10 grid gap-6 ml-3">
            {issue.breadcrumbs && issue.breadcrumbs.length > 0 ? (
              issue.breadcrumbs.map((crumb, index) => (
                <div key={index} className="relative">
                  {/* Timeline Dot Indicator */}
                  <span className="absolute -left-9 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-slate-950 bg-cyan-400 ring-4 ring-cyan-400/10 shrink-0" />
                  
                  <div className="rounded-2xl border border-white/5 bg-slate-950 p-4 text-sm text-slate-300">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                      <span className="font-semibold text-cyan-400/90 uppercase tracking-wider text-[10px]">
                        {crumb.category || 'User Event'}
                      </span>
                      <span>
                        {crumb.timestamp ? new Date(crumb.timestamp).toLocaleTimeString() : 'Recent'}
                      </span>
                    </div>
                    <p className="text-slate-300 break-words">{crumb.message || JSON.stringify(crumb.data || crumb)}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-slate-500 text-sm py-4 italic flex items-center gap-2">
                <ShieldCheck size={16} className="text-slate-600" />
                No logs recorded before exception.
              </div>
            )}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
