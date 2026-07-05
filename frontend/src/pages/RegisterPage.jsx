import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, AlertCircle } from 'lucide-react';

export default function RegisterPage() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');

    if (!form.name || !form.email || !form.password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      await register(form);
      navigate('/projects');
    } catch (err) {
      setError(err.message || 'Unable to register');
    }
  };

  return (
    <div className="relative grid min-h-screen place-items-center bg-slate-950 px-4 text-white font-sans overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute left-[-10rem] top-[-8rem] h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
      <div className="absolute right-[-8rem] bottom-[-8rem] h-96 w-96 rounded-full bg-rose-500/10 blur-3xl pointer-events-none" />

      <form onSubmit={submit} className="relative w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-2xl shadow-cyan-950/20">
        <div className="flex items-center gap-3 mb-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300">
            <Zap size={20} />
          </span>
          <div>
            <div className="text-sm font-semibold tracking-[0.24em] text-cyan-300 uppercase">LiveCrash</div>
            <div className="text-xs text-slate-500">Real-time observability</div>
          </div>
        </div>

        <h1 className="text-3xl font-semibold text-slate-100">Create account</h1>
        <p className="mt-2 text-sm text-slate-400">Register a new profile to start debugging.</p>
        
        <div className="mt-6 grid gap-4">
          <div className="grid gap-1.5">
            <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Full Name</label>
            <input 
              className="rounded-2xl border border-white/10 bg-slate-900/50 px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400 transition" 
              placeholder="Alex Mercer" 
              type="text"
              value={form.name} 
              onChange={(e) => setForm({ ...form, name: e.target.value })} 
            />
          </div>

          <div className="grid gap-1.5">
            <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Email Address</label>
            <input 
              className="rounded-2xl border border-white/10 bg-slate-900/50 px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400 transition" 
              placeholder="alex@livecrash.io" 
              type="email"
              value={form.email} 
              onChange={(e) => setForm({ ...form, email: e.target.value })} 
            />
          </div>
          
          <div className="grid gap-1.5">
            <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Password</label>
            <input 
              className="rounded-2xl border border-white/10 bg-slate-900/50 px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400 transition" 
              placeholder="••••••••" 
              type="password" 
              value={form.password} 
              onChange={(e) => setForm({ ...form, password: e.target.value })} 
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 mt-2 rounded-xl border border-rose-500/20 bg-rose-500/10 p-3.5 text-sm text-rose-300">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button disabled={loading} className="mt-2 rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 hover:bg-cyan-300 transition duration-150 disabled:opacity-60 cursor-pointer shadow-lg shadow-cyan-400/10">
            {loading ? 'Creating...' : 'Create account'}
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-cyan-400 hover:text-cyan-300 transition">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}
