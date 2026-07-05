import { useEffect, useState } from 'react';
import { Plus, X, Globe, Terminal, Shield, Laptop, Clipboard, Check } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { apiFetch } from '../utils/api';
import { Link } from 'react-router-dom';

const platformIcons = {
  'React': Laptop,
  'Node.js': Terminal,
  'Web': Globe,
  'Python': Shield
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [platform, setPlatform] = useState('Web');
  const [creating, setCreating] = useState(false);
  
  // Success State
  const [newProjectKey, setNewProjectKey] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    apiFetch('/api/projects')
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const createProject = async (e) => {
    e.preventDefault();
    if (!projectName.trim()) return;
    
    setCreating(true);
    setError('');
    try {
      const project = await apiFetch('/api/projects', { 
        method: 'POST', 
        body: JSON.stringify({ name: projectName, platform }) 
      });
      setProjects((current) => [project, ...current]);
      setNewProjectKey(project.sdkKey);
      setProjectName('');
    } catch (err) {
      setError(err.message);
    } finally {
      setCreating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(newProjectKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const closeSuccess = () => {
    setNewProjectKey('');
    setShowModal(false);
  };

  return (
    <AppShell>
      <div className="flex items-center justify-between border-b border-white/5 pb-5">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white font-sans">Projects</h1>
          <p className="mt-1.5 text-sm text-slate-400">Observe errors and application health in real time.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)} 
          className="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 hover:bg-cyan-300 px-4 py-3 font-semibold text-slate-950 transition duration-150 cursor-pointer shadow-lg shadow-cyan-400/10 text-sm"
        >
          <Plus size={16} /> Create Project
        </button>
      </div>

      {error && <p className="mt-4 text-sm text-rose-400 bg-rose-500/10 border border-rose-500/20 px-4 py-3 rounded-2xl">{error}</p>}

      {loading ? (
        <div className="mt-12 text-center text-slate-400">Loading projects...</div>
      ) : projects.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-white/10 bg-slate-900/30 p-12 text-center">
          <Globe className="mx-auto text-slate-600" size={48} />
          <h3 className="mt-4 text-lg font-medium text-slate-200">No projects found</h3>
          <p className="mt-2 text-sm text-slate-500">Create a new project to start capturing client-side exceptions.</p>
          <button 
            onClick={() => setShowModal(true)} 
            className="mt-6 rounded-2xl bg-cyan-400 hover:bg-cyan-300 px-4 py-2.5 text-sm font-semibold text-slate-950 transition cursor-pointer"
          >
            Create your first project
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const Icon = platformIcons[project.platform] || Globe;
            return (
              <Link 
                to={`/projects/${project._id || project.id}/issues`} 
                key={project._id || project.id} 
                className="group relative rounded-3xl border border-white/10 bg-white/5 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/20 hover:bg-white/10 hover:shadow-xl hover:shadow-cyan-950/10"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-white/5 bg-slate-900/60 px-3 py-1 text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    <Icon size={12} className="text-cyan-400" />
                    {project.platform}
                  </div>
                </div>
                <h2 className="mt-4 text-xl font-semibold text-slate-100 group-hover:text-cyan-300 transition duration-150">
                  {project.name}
                </h2>
                <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
                  <span>Created {new Date(project.createdAt || Date.now()).toLocaleDateString()}</span>
                  <span className="font-mono text-cyan-400/70 opacity-0 group-hover:opacity-100 transition duration-200">
                    Open Stream &rarr;
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Creation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl">
            <button 
              onClick={() => setShowModal(false)} 
              className="absolute right-4 top-4 text-slate-400 hover:text-white transition cursor-pointer"
            >
              <X size={18} />
            </button>

            {!newProjectKey ? (
              <form onSubmit={createProject}>
                <h2 className="text-2xl font-bold text-white">New Project</h2>
                <p className="mt-1 text-sm text-slate-400">Configure details for your logging target.</p>

                <div className="mt-6 grid gap-4">
                  <div className="grid gap-1.5">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Project Name</label>
                    <input 
                      required
                      className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400 transition" 
                      placeholder="My Web App" 
                      type="text"
                      value={projectName} 
                      onChange={(e) => setProjectName(e.target.value)} 
                    />
                  </div>

                  <div className="grid gap-1.5">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Platform</label>
                    <select 
                      className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400 transition cursor-pointer"
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value)}
                    >
                      <option value="Web">Web (HTML/JS)</option>
                      <option value="React">React Framework</option>
                      <option value="Node.js">Node.js API</option>
                      <option value="Python">Python App</option>
                    </select>
                  </div>

                  <button 
                    type="submit"
                    disabled={creating} 
                    className="mt-2 rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 hover:bg-cyan-300 transition duration-150 disabled:opacity-60 cursor-pointer shadow-lg shadow-cyan-400/10"
                  >
                    {creating ? 'Creating...' : 'Create Project'}
                  </button>
                </div>
              </form>
            ) : (
              <div>
                <h2 className="text-2xl font-bold text-emerald-400">Project Created!</h2>
                <p className="mt-1 text-sm text-slate-400">Your SDK access credentials have been initialized.</p>

                <div className="mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-center">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Your Project SDK Key</div>
                  <div className="mt-2 font-mono text-sm text-slate-200 select-all break-all border border-white/5 bg-slate-950 p-3.5 rounded-xl flex items-center justify-between gap-2">
                    <span className="text-left font-mono">{newProjectKey}</span>
                    <button 
                      type="button"
                      onClick={copyToClipboard} 
                      className="shrink-0 p-1.5 rounded-lg border border-white/10 hover:bg-white/5 text-slate-400 hover:text-white transition cursor-pointer"
                    >
                      {copied ? <Check size={14} className="text-emerald-400" /> : <Clipboard size={14} />}
                    </button>
                  </div>
                  {copied && <p className="mt-1.5 text-xs text-emerald-400">Key copied to clipboard!</p>}
                </div>

                <button 
                  type="button"
                  onClick={closeSuccess} 
                  className="mt-6 w-full rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 hover:bg-cyan-300 transition duration-150 cursor-pointer shadow-lg shadow-cyan-400/10"
                >
                  Continue to Projects
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </AppShell>
  );
}
