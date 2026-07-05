import { useEffect, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { apiFetch } from '../utils/api';
import { useParams } from 'react-router-dom';
import { Clipboard, Check, RefreshCw, AlertOctagon } from 'lucide-react';

export default function ProjectSettingsPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    apiFetch(`/api/projects/${id}`)
      .then(setProject)
      .catch((err) => console.error('Failed to load project details:', err.message));
  }, [id]);

  const regenerateKey = async () => {
    if (!window.confirm('WARNING: Regenerating the project SDK key will invalidate the current SDK key. Existing applications using the old key will stop reporting errors. Are you sure you want to proceed?')) {
      return;
    }
    
    setBusy(true);
    try {
      const updated = await apiFetch(`/api/projects/${id}/regenerate-key`, { method: 'POST' });
      setProject(updated);
    } catch (err) {
      alert(`Failed to regenerate key: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const copySnippet = () => {
    const snippet = `<script>
  window.LiveCrash = {
    sdkKey: "${project?.sdkKey}",
    projectId: "${id}",
  };
</script>
<script src="https://livecrash.onrender.com/sdk/livecrash.js" async></script>`;
    
    navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!project) {
    return (
      <AppShell>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300">
          Loading project settings...
        </div>
      </AppShell>
    );
  }

  const snippetCode = `<script>
  window.LiveCrash = {
    sdkKey: "${project.sdkKey}",
    projectId: "${id}",
  };
</script>
<script src="https://livecrash.onrender.com/sdk/livecrash.js" async></script>`;

  return (
    <AppShell>
      <div className="flex flex-col gap-6">
        {/* Title Header */}
        <div className="border-b border-white/5 pb-5">
          <h1 className="text-3xl font-semibold tracking-tight text-white font-sans">Project Settings</h1>
          <p className="mt-1 text-sm text-slate-400">Configure logging parameters and copy telemetry snippets.</p>
        </div>

        {/* Info Box */}
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <h2 className="text-lg font-semibold text-white">Project Details</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Project Name</div>
              <div className="mt-1 text-base text-slate-200">{project.name}</div>
            </div>
            <div>
              <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Platform</div>
              <div className="mt-1 text-base text-slate-200">{project.platform}</div>
            </div>
          </div>
        </section>

        {/* Integration snippet */}
        <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">Vite/HTML Script Embed</h2>
              <p className="text-xs text-slate-500 mt-0.5">Embed this code at the top of your index.html file before any other script.</p>
            </div>
            <button 
              onClick={copySnippet}
              className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-400" />
                  <span className="text-emerald-400">Copied snippet</span>
                </>
              ) : (
                <>
                  <Clipboard size={14} />
                  <span>Copy script</span>
                </>
              )}
            </button>
          </div>
          
          <pre className="mt-4 overflow-auto rounded-2xl border border-white/5 bg-slate-950 p-4 font-mono text-xs text-cyan-200 whitespace-pre leading-relaxed select-all">
            {snippetCode}
          </pre>
        </section>

        {/* Danger Zone */}
        <section className="rounded-3xl border border-rose-500/20 bg-rose-500/5 p-6 mb-6">
          <div className="flex items-start gap-3">
            <AlertOctagon className="text-rose-400 shrink-0 mt-0.5" size={20} />
            <div>
              <h2 className="text-lg font-semibold text-rose-200">Danger Zone</h2>
              <p className="mt-1 text-sm text-rose-300/80">
                Rotating your project credentials immediately halts all error ingestion requests sent under the old SDK key.
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-rose-500/10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-rose-300 uppercase tracking-wider">Current SDK Key</div>
              <div className="mt-1 font-mono text-xs text-slate-400 select-all">{project.sdkKey}</div>
            </div>
            
            <button 
              type="button"
              onClick={regenerateKey} 
              disabled={busy} 
              className="inline-flex items-center gap-2 rounded-xl bg-rose-500 hover:bg-rose-400 px-4 py-2.5 text-xs font-bold text-white transition disabled:opacity-50 cursor-pointer shrink-0 shadow-lg shadow-rose-500/15"
            >
              <RefreshCw size={14} className={busy ? 'animate-spin' : ''} />
              {busy ? 'Rotating...' : 'Rotate SDK Key'}
            </button>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
