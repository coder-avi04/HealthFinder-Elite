import { ReactNode, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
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
  Mic,
  MicOff,
  ChevronRight,
  Menu,
  Activity
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { auth } from '../../services/firebase';
import { signOut } from 'firebase/auth';

interface ShellLayoutProps {
  children: ReactNode;
}

export default function ShellLayout({ children }: ShellLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, profile, isAdmin, isHospital } = useAuth();
  const [isCalling, setIsCalling] = useState(false);
  const [micActive, setMicActive] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navItems = [
    { to: '/dashboard', label: 'Command Center', icon: LayoutDashboard },
    { to: '/scanner', label: 'Bio Scanner', icon: Scan },
    { to: '/chatbot', label: 'Health Concierge', icon: MessageSquare },
    { to: '/meds', label: 'Supply Locator', icon: Package },
    { to: '/plans', label: 'Pro Membership', icon: CreditCard },
  ];

  const adminItems = [];
  if (isHospital || isAdmin) adminItems.push({ to: '/hospital', label: 'Clinical Ops', icon: ClipboardList });
  if (isAdmin) adminItems.push({ to: '/admin', label: 'Systems Root', icon: Settings });

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate('/auth');
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans text-slate-900 overflow-hidden relative">
      {/* Collapsible Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="bg-white border-r border-slate-200 hidden lg:flex flex-col relative z-20 shrink-0"
      >
        <div className="p-6 mb-8 flex items-center justify-between">
          <div className={`flex items-center gap-3 transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 overflow-hidden w-0'}`}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black text-xl italic shadow-lg">H</div>
            <span className="font-black text-lg tracking-tighter text-slate-900 uppercase">Health<span className="text-indigo-600">Elite</span></span>
          </div>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-slate-50 rounded-lg text-slate-400">
            {isSidebarOpen ? <ChevronRight className="w-5 h-5 rotate-180" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
          <div className={`mb-2 px-4 flex items-center justify-between transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0'}`}>
            <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Modules</span>
          </div>
          {navItems.map((item) => (
            <button
              key={item.to}
              onClick={() => navigate(item.to)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all group relative ${
                location.pathname === item.to 
                  ? 'bg-indigo-600 text-white shadow-lg' 
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <item.icon className={`w-5 h-5 flex-shrink-0 ${location.pathname === item.to ? 'text-white' : 'group-hover:text-indigo-600'}`} />
              <span className={`whitespace-nowrap transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0'}`}>{item.label}</span>
            </button>
          ))}

          {adminItems.length > 0 && (
            <div className="pt-8">
              <div className={`mb-2 px-4 flex items-center justify-between transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0'}`}>
                <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Privileged</span>
              </div>
              {adminItems.map((item) => (
                <button
                  key={item.to}
                  onClick={() => navigate(item.to)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all group ${
                    location.pathname === item.to 
                      ? 'bg-slate-900 text-white shadow-lg' 
                      : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  <span className={`whitespace-nowrap transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0'}`}>{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </nav>

        <div className="p-4">
          <button 
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-rose-600 font-bold text-sm transition-colors rounded-2xl hover:bg-rose-50"
          >
            <LogOut className="w-5 h-5" />
            <span className={`${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0 h-0'} transition-opacity overflow-hidden`}>Logout</span>
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative z-10">
        {/* Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 flex items-center justify-between shadow-sm shrink-0 z-20">
          <div className="flex-1 max-w-xl">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search global health matrix..." 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2.5 text-slate-400 hover:text-indigo-600 bg-slate-50 rounded-xl border border-slate-200 hidden md:block">
              <Bell className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 bg-slate-50 p-1 pl-4 rounded-full border border-slate-200 cursor-pointer hover:bg-slate-100 transition-all group">
              <div className="flex flex-col items-end mr-1">
                <span className="text-xs font-black text-slate-900 leading-none">{profile?.displayName || 'Elite User'}</span>
                <span className="text-[9px] uppercase font-bold text-indigo-600 tracking-widest leading-none mt-1">{profile?.role || 'Member'}</span>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-white shadow-sm overflow-hidden bg-white">
                <img src={user?.photoURL || `https://ui-avatars.com/api/?name=${profile?.displayName || 'User'}&background=6366f1&color=fff`} alt="User" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area with Page Transitions */}
        <div className="flex-1 overflow-y-auto bg-[#F8FAFC]">
          <AnimatePresence mode="wait">
             <motion.div
               key={location.pathname}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -10 }}
               transition={{ duration: 0.2 }}
             >
                {children}
             </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button 
          onClick={() => setIsCalling(!isCalling)}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-90 ${
            isCalling ? 'bg-rose-500 animate-pulse ring-4 ring-rose-500/20' : 'bg-slate-900'
          }`}
        >
          <Phone className="w-5 h-5 text-white" />
        </button>
      </div>

      {isCalling && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="fixed bottom-24 right-8 z-50 w-72 bg-slate-900 text-white rounded-[32px] shadow-2xl p-6 border border-white/10"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-rose-500" />
            </div>
            <div>
              <p className="font-bold text-sm">Virtual ER</p>
              <p className="text-[10px] text-rose-400 font-bold uppercase tracking-widest">Biometric Link...</p>
            </div>
          </div>
          <div className="flex justify-center gap-6">
            <button onClick={() => setMicActive(!micActive)} className={`p-4 rounded-2xl bg-white/5 hover:bg-white/10 ${!micActive && 'text-rose-400'}`}>
              {micActive ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>
            <button onClick={() => setIsCalling(false)} className="p-4 rounded-2xl bg-rose-500 hover:bg-rose-600">
              <Phone className="w-5 h-5 rotate-[135deg]" />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
