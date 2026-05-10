/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react';
import { Mail, Lock, User, Hospital, ShieldCheck, ArrowRight, Stethoscope } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { auth, googleProvider } from '../services/firebase';
import { signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [userRole, setUserRole] = useState<'patient' | 'hospital' | 'admin'>('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Google login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      navigate('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl" />
      
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-slate-900/50 p-8 rounded-[40px] border border-white/5 backdrop-blur-md">
        
        {/* Brand Side */}
        <div className="hidden md:block space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Stethoscope className="text-white w-6 h-6" />
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Healthfinder Elite</h1>
          </div>
          
          <h2 className="text-5xl font-black text-white leading-[1.1]">
            Tomorrow's Health, <span className="text-indigo-400">Available Today.</span>
          </h2>
          
          <p className="text-slate-400 text-lg leading-relaxed max-w-md">
            The world's most advanced AI-integrated healthcare system for patients, doctors, and hospitals.
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'AI Diagnosis', icon: ShieldCheck },
              { label: 'Cloud Records', icon: ShieldCheck },
              { label: 'Elite Network', icon: Hospital },
              { label: 'Scan Tech', icon: ShieldCheck },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-slate-300">
                <item.icon className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Form Side */}
        <GlassCard className="p-8 bg-slate-800/80 border-slate-700">
          <form onSubmit={handleAuth} className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">
                {mode === 'login' ? 'Welcome Back' : 'Join the Elite'}
              </h3>
              <p className="text-slate-400 text-sm">
                Enter your details to access your medical dashboard.
              </p>
            </div>

            {error && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/50 rounded-lg text-rose-500 text-xs font-bold">
                {error}
              </div>
            )}

            {/* Role Selector */}
            <div className="flex p-1 bg-slate-950/50 rounded-xl gap-1">
              {[
                { id: 'patient', label: 'Patient', icon: User },
                { id: 'hospital', label: 'Hospital', icon: Hospital },
                { id: 'admin', label: 'Admin', icon: ShieldCheck },
              ].map((role) => (
                <button
                  type="button"
                  key={role.id}
                  onClick={() => setUserRole(role.id as any)}
                  className={`flex-1 flex flex-col items-center py-3 rounded-lg transition-all ${
                    userRole === role.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <role.icon className="w-5 h-5 mb-1" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">{role.label}</span>
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {mode === 'register' && (
                <div className="group relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400" />
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    className="w-full pl-12 pr-4 py-4 bg-slate-950/50 border border-white/5 rounded-xl text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  />
                </div>
              )}
              
              <div className="group relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full pl-12 pr-4 py-4 bg-slate-950/50 border border-white/5 rounded-xl text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>

              <div className="group relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full pl-12 pr-4 py-4 bg-slate-950/50 border border-white/5 rounded-xl text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
            </div>

            <button 
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 transform transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? 'Processing...' : mode === 'login' ? 'Secure Login' : 'Create Account'}
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-700"></div></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-slate-800 px-2 text-slate-500">Or continue with</span></div>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full bg-white text-slate-900 py-4 rounded-xl font-bold hover:bg-slate-100 transition-all flex items-center justify-center gap-2"
            >
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" />
              Google Infrastructure
            </button>

            <div className="text-center pt-4">
              <button
                type="button"
                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                className="text-slate-400 hover:text-indigo-400 text-sm font-medium transition-colors"
              >
                {mode === 'login' ? "Don't have an account? Sign up" : "Already have an account? Login"}
              </button>
            </div>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}

