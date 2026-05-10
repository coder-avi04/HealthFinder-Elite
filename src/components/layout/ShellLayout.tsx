import { ReactNode, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, 
  LayoutDashboard, 
  Scan, 
  MessageSquare, 
  Package, 
  ClipboardList, 
  CreditCard,
  Bell,
  Search,
  LogOut,
  Settings,
  Phone,
  Video,
  X,
  Mic,
  MicOff
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { auth } from '../../services/firebase';
import { signOut } from 'firebase/auth';

interface ShellLayoutProps {
  children: ReactNode;
}

export default function ShellLayout({ children }: ShellLayoutProps) {
  const navigate = useNavigate();
  const { user, profile, isAdmin, isHospital } = useAuth();
  const [isCalling, setIsCalling] = useState(false);
  const [micActive, setMicActive] = useState(true);

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/scanner', label: 'AI Scanner', icon: Scan },
    { to: '/chatbot', label: 'AI Chatbot', icon: MessageSquare },
    { to: '/meds', label: 'Meds Finder', icon: Package },
    { to: '/plans', label: 'Plans', icon: CreditCard },
  ];

  const adminItems = [];
  if (isHospital || isAdmin) adminItems.push({ to: '/hospital', label: 'Hospital Portal', icon: ClipboardList });
  if (isAdmin) adminItems.push({ to: '/admin', label: 'Global Admin', icon: Settings });

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate('/auth');
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  return (
    <div className="flex h-screen bg-slate-900 font-sans text-slate-900 overflow-hidden relative">
      {/* 3D Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 rounded-full blur-[120px]" />
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ backgroundImage: 'radial-gradient(#6366f1 1.5px, transparent 1.5px)', backgroundSize: '30px 30px' }} 
        />
      </div>

      {/* Sidebar */}
      <aside className="w-64 bg-white/80 backdrop-blur-xl border-r border-slate-200 flex flex-col hidden lg:flex shrink-0 z-10 relative">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 transition-transform hover:scale-110 rotate-3">
            <Stethoscope className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-black tracking-tight text-slate-800 uppercase">Healthfinder</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 mt-4 overflow-y-auto custom-scrollbar">
          <div className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">Medical Ops</div>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-2xl font-black text-xs transition-all group uppercase tracking-widest
                ${isActive 
                  ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100 scale-[1.02]' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'}
              `}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </NavLink>
          ))}

          <div className="px-4 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Executive Management</div>
          {adminItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-2xl font-black text-xs transition-all group uppercase tracking-widest
                ${isActive 
                  ? 'bg-slate-900 text-white shadow-xl scale-[1.02]' 
                  : 'text-slate-400 hover:bg-slate-50 hover:text-indigo-600'}
              `}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 mt-auto mb-6 mx-4 bg-slate-900/90 backdrop-blur-md rounded-3xl text-white overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/20 rounded-full -mr-8 -mt-8 transition-transform group-hover:scale-150" />
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest relative z-10 mb-1">Premium Plan</p>
          <p className="text-sm font-black mb-3 relative z-10 tracking-tight">Healthcare Plus</p>
          <button 
            onClick={() => navigate('/plans')}
            className="w-full py-2.5 bg-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-indigo-700 transition-all relative z-10 shadow-xl shadow-indigo-600/30"
          >
            Upgrade Now
          </button>
        </div>

        <button 
          onClick={handleSignOut}
          className="mx-4 mb-8 flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-rose-600 font-bold text-sm transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative z-10">
        {/* Header */}
        <header className="h-20 bg-white/90 backdrop-blur-xl border-b border-slate-200 px-8 flex items-center justify-between shadow-sm shrink-0 z-20">
          <div className="flex-1 max-w-xl">
            <div className="relative group">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                <Search className="h-5 w-5" />
              </span>
              <input 
                type="text" 
                className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-xl bg-slate-50 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                placeholder="Search matrix infrastructure..."
              />
            </div>
          </div>
          <div className="flex items-center gap-4 pl-8">
            <button 
              onClick={() => setIsCalling(true)}
              className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl flex items-center gap-2 text-xs font-black uppercase tracking-widest hover:bg-emerald-100 transition-all border border-emerald-100"
            >
              <Phone className="w-4 h-4" />
              Elite Call
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600 relative">
              <Bell className="w-6 h-6" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 bg-slate-50 p-1.5 pr-4 rounded-full border border-slate-200 cursor-pointer hover:bg-slate-100 transition-all">
              <div className="w-8 h-8 rounded-full bg-slate-300 border-2 border-white shadow-sm overflow-hidden">
                <img src={user?.photoURL || `https://ui-avatars.com/api/?name=${profile?.displayName || 'User'}&background=6366f1&color=fff`} alt="User" />
              </div>
              <span className="text-xs font-black text-slate-700 tracking-tight">{profile?.displayName || 'Elite Profile'}</span>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto relative">
          {children}
        </div>
      </main>

      {/* Call Modal */}
      <AnimatePresence>
        {isCalling && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-2xl"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-slate-800 rounded-[48px] overflow-hidden shadow-2xl border border-white/10"
            >
              <div className="aspect-video bg-slate-900 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                <div className="w-32 h-32 rounded-full bg-indigo-600/20 animate-ping absolute" />
                <div className="w-24 h-24 rounded-[32px] bg-indigo-600 flex items-center justify-center z-20 shadow-2xl">
                  <Stethoscope className="text-white w-12 h-12" />
                </div>
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-center space-y-1">
                  <h3 className="text-xl font-black text-white uppercase tracking-tight">Elite Hospital Support</h3>
                  <p className="text-indigo-400 font-black text-[10px] uppercase tracking-widest">Secure Video Encryption Active</p>
                </div>
              </div>
              
              <div className="p-10 flex flex-col items-center gap-8">
                <div className="grid grid-cols-3 gap-6">
                  <button 
                    onClick={() => setMicActive(!micActive)}
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                      micActive ? 'bg-slate-700 text-slate-300' : 'bg-rose-500 text-white'
                    }`}>
                    {micActive ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
                  </button>
                  <button className="w-16 h-16 rounded-full bg-slate-700 text-slate-300 flex items-center justify-center">
                    <Video className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={() => setIsCalling(false)}
                    className="w-16 h-16 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-xl shadow-rose-500/20 animate-pulse"
                  >
                    <Phone className="w-6 h-6 rotate-[135deg]" />
                  </button>
                </div>
                
                <div className="flex items-center gap-4 px-6 py-2 bg-slate-900/50 rounded-full border border-white/5">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Call Duration: 00:42</span>
                </div>
              </div>
              
              <button 
                onClick={() => setIsCalling(false)}
                className="absolute top-6 right-6 w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
