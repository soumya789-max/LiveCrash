import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { IssueCard } from '../components/IssueCard';
import { useSocket } from '../context/SocketContext';
import { apiFetch } from '../utils/api';
import { Search, AlertOctagon } from 'lucide-react';

const severityFilters = [
  { value: 'all', label: 'All' },
  { value: 'critical', label: 'Critical' },
  { value: 'error', label: 'Error' },
  { value: 'warning', label: 'Warning' }
];

const statusFilters = [
  { value: 'active', label: 'Active' },
  { value: 'resolved', label: 'Resolved' },
  { value: 'ignored', label: 'Muted' }
];

export default function IssueStreamPage() {
  const { id } = useParams();
  const socket = useSocket();
  const [project, setProject] = useState(null);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Search & Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [severity, setSeverity] = useState('all');
  const [status, setStatus] = useState('active');

  useEffect(() => {
    setLoading(true);
    
    // Fetch project metadata
    apiFetch(`/api/projects/${id}`)
      .then(setProject)
      .catch((err) => console.error('Failed to load project details:', err.message));

    // Fetch initial list of project issues
    apiFetch(`/api/projects/${id}/issues`)
      .then((data) => {
        setIssues(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    if (!socket?.socket) return undefined;
    
    // Join the project's WebSocket room
    socket.joinProject(id);

    const onIssueUpdated = (payload) => {
      if (payload.type === 'status-update') {
        // Handle status modifications
        setIssues((current) => 
          current.map((item) => 
            item.fingerprint === payload.fingerprint 
              ? { ...item, status: payload.status } 
              : item
          )
        );
      } else {
        // Handle normal error ingestion updates
        setIssues((current) => {
          const index = current.findIndex((item) => item.fingerprint === payload.fingerprint);
          let nextList;
          if (index === -1) {
            nextList = [payload, ...current];
          } else {
            nextList = [...current];
            nextList[index] = { ...nextList[index], ...payload };
          }
          // Sort chronologically (recency-first) based on lastSeen Unix timestamp
          return nextList.sort((a, b) => b.lastSeen - a.lastSeen);
        });
      }
    };

    socket.socket.on('issue:updated', onIssueUpdated);

    return () => {
      socket.leaveProject(id);
      socket.socket.off('issue:updated', onIssueUpdated);
    };
  }, [id, socket]);

  // Apply search filtering and state selection locally
  const filteredIssues = useMemo(() => {
    return issues.filter((issue) => {
      const severityMatch = severity === 'all' || (issue.severity || 'error').toLowerCase() === severity;
      const statusMatch = (issue.status || 'active').toLowerCase() === status;
      const searchMatch = !searchTerm.trim() || 
        (issue.message || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (issue.fingerprint || '').toLowerCase().includes(searchTerm.toLowerCase());
      
      return severityMatch && statusMatch && searchMatch;
    });
  }, [issues, severity, status, searchTerm]);

  // Handle updates optimistically with state rollback guards
  const updateIssue = async (issue, nextStatus) => {
    const previousState = [...issues];
    
    setIssues((current) => 
      current.map((item) => 
        item.fingerprint === issue.fingerprint 
          ? { ...item, status: nextStatus } 
          : item
      )
    );

    try {
      await apiFetch(`/api/issues/${issue.fingerprint}/${nextStatus}`, { method: 'POST' });
    } catch (err) {
      console.error('Failed to execute issue update:', err.message);
      setIssues(previousState);
    }
  };

  return (
    <AppShell>
      <div className="flex flex-col gap-6">
        {/* Banner Details */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-5">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-white font-sans">
              {project ? project.name : 'Issue Stream'}
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Live observability stream backed by Redis Pub/Sub and Socket.io.
            </p>
          </div>
          
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/40 p-1 px-3 text-xs text-slate-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            <span>Real-time connected</span>
          </div>
        </div>

        {/* Dashboard Filters Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
          {/* Query search box */}
          <div className="relative flex-1 min-w-[280px]">
            <Search className="absolute left-4 top-3.5 h-4 w-4 text-slate-500" />
            <input 
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 pl-11 pr-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400 transition" 
              placeholder="Search error messages or hashes..."
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Severity and Status togglers */}
          <div className="flex flex-wrap gap-3 items-center">
            {/* Severity selection */}
            <div className="flex rounded-2xl border border-white/10 bg-slate-950/70 p-1">
              {severityFilters.map((item) => (
                <button 
                  key={item.value} 
                  onClick={() => setSeverity(item.value)} 
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold tracking-wide transition cursor-pointer ${severity === item.value ? 'bg-cyan-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Status selection */}
            <div className="flex rounded-2xl border border-white/10 bg-slate-950/70 p-1">
              {statusFilters.map((item) => (
                <button 
                  key={item.value} 
                  onClick={() => setStatus(item.value)} 
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold tracking-wide transition cursor-pointer ${status === item.value ? 'bg-cyan-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {error && (
          <p className="text-sm text-rose-400 bg-rose-500/10 border border-rose-500/20 px-4 py-3 rounded-2xl">{error}</p>
        )}

        {loading ? (
          <div className="text-center text-slate-400 py-12">Loading issues...</div>
        ) : filteredIssues.length === 0 ? (
          <div className="rounded-3xl border border-white/5 bg-slate-900/20 p-16 text-center">
            <AlertOctagon className="mx-auto text-slate-700" size={48} />
            <h3 className="mt-4 text-lg font-medium text-slate-300">No issues found</h3>
            <p className="mt-2 text-sm text-slate-500">
              No errors match your current active filters.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredIssues.map((issue) => (
              <IssueCard 
                key={issue.fingerprint} 
                issue={issue} 
                onResolve={(item) => updateIssue(item, 'resolved')} 
                onIgnore={(item) => updateIssue(item, 'ignored')} 
              />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
