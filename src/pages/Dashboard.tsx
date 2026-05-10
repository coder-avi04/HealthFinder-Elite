import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  Activity, 
  HeartPulse, 
  MapPin, 
  ChevronRight,
  Clock,
  ShieldCheck,
  Zap,
  TrendingUp,
  Search
} from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../services/firebase';
import { collection, query, where, limit, getDocs, orderBy } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

interface HealthEvent {
  id: string;
  source: 'analysis' | 'history';
  createdAt?: { seconds: number; nanoseconds: number };
  result?: {
    condition?: string;
    severity?: string;
    medications?: Array<{ name: string }>;
  };
}

export default function Dashboard() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [history, setHistory] = useState<HealthEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      if (!profile?.uid) return;
      try {
        const analysesQuery = query(
          collection(db, 'analyses'),
          where('userId', '==', profile.uid),
          orderBy('createdAt', 'desc'),
          limit(5)
        );
        const historyQuery = query(
          collection(db, 'medical_history'),
          where('userId', '==', profile.uid),
          orderBy('createdAt', 'desc'),
          limit(5)
        );

        const [analysesSnapshot, historySnapshot] = await Promise.all([
          getDocs(analysesQuery),
          getDocs(historyQuery)
        ]);

        const analyses = analysesSnapshot.docs.map(doc => ({ 
          id: doc.id, 
          source: 'analysis' as const,
          ...doc.data() 
        })) as HealthEvent[];
        
        const historyData = historySnapshot.docs.map(doc => ({ 
          id: doc.id, 
          source: 'history' as const,
          ...doc.data() 
        })) as HealthEvent[];

        const combined = [...analyses, ...historyData].sort((a: HealthEvent, b: HealthEvent) => 
          (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)
        ).slice(0, 5);

        setHistory(combined);
      } catch (error) {
        console.error("Telemetry fetch failed", error);
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, [profile?.uid]);

  const stats = [
    { label: 'Health Score', value: '94', icon: Activity, color: 'text-emerald-500', trend: '+2%' },
    { label: 'Check-ups', value: '12', icon: HeartPulse, color: 'text-indigo-500', trend: 'On track' },
    { label: 'Saved Meds', value: '4', icon: Zap, color: 'text-amber-500', trend: 'Active' },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-8 space-y-8">
      {/* Hero Welcome */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-1"
        >
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">
            Good morning, <span className="text-indigo-600">{profile?.displayName?.split(' ')[0] || 'Elite'}</span>
          </h1>
          <p className="text-slate-500 font-medium">Your biometric systems are standing by.</p>
        </motion.div>
        
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search diagnosis..."
              className="bg-white border border-slate-200 rounded-full pl-10 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all w-64"
            />
          </div>
          <button 
            onClick={() => navigate('/scanner')}
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 flex items-center gap-2 transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            New Screening
          </button>
        </div>
      </div>

      {/* Stats Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <GlassCard key={i} delay={i * 0.1}>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
                <h3 className="text-3xl font-black text-slate-900">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-2xl bg-slate-50 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <TrendingUp className="w-3 h-3 text-emerald-500" />
              <span className="text-xs font-bold text-emerald-600">{stat.trend}</span>
              <span className="text-xs text-slate-400">vs last period</span>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: AI Insights & Quick Actions */}
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-500" />
            Sovereign Health Intelligence
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard className="group cursor-pointer hover:border-indigo-500/50 transition-colors" onClick={() => navigate('/scanner')}>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Virtual Triage</h4>
                  <p className="text-sm text-slate-500">Instant AI-powered symptom analysis and risk stratification.</p>
                </div>
                <div className="flex items-center text-indigo-600 text-xs font-bold gap-1">
                  Start Analysis <ChevronRight className="w-3 h-3" />
                </div>
              </div>
            </GlassCard>

            <GlassCard className="group cursor-pointer hover:border-indigo-500/50 transition-colors" onClick={() => navigate('/chatbot')}>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">AI Concierge</h4>
                  <p className="text-sm text-slate-500">24/7 medical advice and specialist coordination.</p>
                </div>
                <div className="flex items-center text-emerald-600 text-xs font-bold gap-1">
                  Open Terminal <ChevronRight className="w-3 h-3" />
                </div>
              </div>
            </GlassCard>
          </div>

          <GlassCard>
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-lg font-bold text-slate-900">Recent Health Vectors</h4>
              <button className="text-xs font-bold text-indigo-600 hover:underline">View History</button>
            </div>
            {loading ? (
              <div className="py-12 flex justify-center"><Activity className="w-8 h-8 text-indigo-500 animate-spin" /></div>
            ) : history.length > 0 ? (
              <div className="space-y-4">
                {history.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-md transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center">
                        {item.source === 'history' ? (
                          <ShieldCheck className="w-5 h-5 text-indigo-500" />
                        ) : (
                          <Activity className="w-5 h-5 text-emerald-500" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 leading-none mb-1">
                          {item.source === 'history' ? (item.result?.medications?.[0]?.name || 'Prescription Scan') : (item.result?.condition || 'Symptom Analysis')}
                        </p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">
                          {item.createdAt?.seconds ? new Date(item.createdAt.seconds * 1000).toLocaleDateString() : 'Just now'} • {item.source}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {item.source === 'analysis' && (
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-tighter ${
                          item.result?.severity === 'high' ? 'bg-rose-100 text-rose-600' : 
                          item.result?.severity === 'medium' ? 'bg-amber-100 text-amber-600' : 
                          'bg-emerald-100 text-emerald-600'
                        }`}>
                          {item.result?.severity}
                        </span>
                      )}
                      <ChevronRight className="w-4 h-4 text-slate-300" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-slate-400 text-sm">
                No telemetry data yet. Run your first screening.
              </div>
            )}
          </GlassCard>
        </div>

        {/* Sidebar: Proactive Alerts & Map */}
        <div className="space-y-8">
          <GlassCard className="bg-slate-900 border-indigo-500/30 text-white">
            <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              Elite Insights
            </h4>
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-xs text-indigo-300 font-bold mb-1 uppercase tracking-widest">Active Forecast</p>
                <p className="text-sm leading-relaxed text-slate-300">High pollen counts detected in your area. Consider taking antihistamines if symptoms persist.</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-xs text-indigo-300 font-bold mb-1 uppercase tracking-widest">Security Protocol</p>
                <p className="text-sm leading-relaxed text-slate-300">Your medical vault is 100% encrypted with quantum-resistant keys.</p>
              </div>
            </div>
            <button className="w-full mt-6 py-3 bg-indigo-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-700 transition-colors">
              Upgrade to Ultra
            </button>
          </GlassCard>

          <GlassCard>
            <h4 className="text-md font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-rose-500" />
              Nearest Bio-Centres
            </h4>
            <div className="aspect-square bg-slate-100 rounded-2xl overflow-hidden relative border border-slate-200">
               {/* Mock Map View */}
               <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/0,0,1,0,0/400x400?access_token=pk.xxx')] bg-cover opacity-50 grayscale" />
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-4 h-4 bg-indigo-600 rounded-full animate-ping absolute" />
                 <div className="w-4 h-4 bg-indigo-600 rounded-full border-2 border-white relative" />
               </div>
               <div className="absolute bottom-4 left-4 right-4 p-3 bg-white/90 backdrop-blur-sm rounded-xl border border-slate-200">
                  <p className="text-xs font-bold text-slate-900">Elite General Hospital</p>
                  <p className="text-[10px] text-slate-500">1.2km away • Emergency Open</p>
               </div>
            </div>
            <button className="w-full mt-4 py-2 text-xs font-bold text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" onClick={() => navigate('/meds')}>
              Find Pharmacies nearby
            </button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
