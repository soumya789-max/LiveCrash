import { Link, NavLink, useParams } from 'react-router-dom';
import { BellRing, Settings2, FolderKanban, LogOut, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function navClass({ isActive }) {
  return `rounded-xl px-3 py-2 text-sm transition ${isActive ? 'bg-cyan-400/20 text-cyan-300 font-medium' : 'text-slate-400 hover:text-white hover:bg-white/5'}`;
}

export function AppShell({ children }) {
  const { logout, user } = useAuth();
  const { id } = useParams(); // Extract active project ID from URL if present

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10rem] top-[-8rem] h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-[-8rem] top-40 h-96 w-96 rounded-full bg-rose-500/10 blur-3xl" />
      </div>
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/projects" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300">
              <Zap size={20} />
            </span>
            <div>
              <div className="text-sm font-semibold tracking-[0.24em] text-cyan-300 uppercase">LiveCrash</div>
              <div className="text-xs text-slate-500">Real-time observability</div>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 md:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Stream live
            </div>
            <div className="text-right text-xs text-slate-500">
              <div className="font-medium text-slate-300">{user?.name ?? user?.email ?? 'Guest'}</div>
              <div>Authenticated session</div>
            </div>
            <button onClick={logout} className="rounded-xl border border-white/10 px-3 py-2 text-sm text-slate-300 hover:bg-white/5 transition duration-150">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="rounded-3xl border border-white/10 bg-white/5 p-4 self-start">
          <nav className="grid gap-2">
            <NavLink to="/projects" className={navClass} end>
              <span className="inline-flex items-center gap-2"><FolderKanban size={16} /> Projects</span>
            </NavLink>
            {id && (
              <>
                <div className="my-2 border-t border-white/5" />
                <div className="px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-slate-500 uppercase">Active Project</div>
                <NavLink to={`/projects/${id}/issues`} className={navClass}>
                  <span className="inline-flex items-center gap-2"><BellRing size={16} /> Issues</span>
                </NavLink>
                <NavLink to={`/projects/${id}/settings`} className={navClass}>
                  <span className="inline-flex items-center gap-2"><Settings2 size={16} /> Settings</span>
                </NavLink>
              </>
            )}
          </nav>
        </aside>
        <main>{children}</main>
      </div>
    </div>
  );
}
