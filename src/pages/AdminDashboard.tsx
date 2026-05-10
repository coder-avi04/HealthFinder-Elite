import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  ShieldCheck, 
  Activity, 
  Settings, 
  Database, 
  Globe, 
  Server,
  Terminal,
  Lock,
  ArrowUpRight
} from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';

export default function AdminDashboard() {
  const [systemLogs] = useState([
    { id: 1, type: 'AUTH', msg: 'Elite user identified at segment 04', time: '12:45:01' },
    { id: 2, type: 'AI_SCAN', msg: 'Prescription analysis successful for instance #928', time: '12:48:33' },
    { id: 3, type: 'SECURITY', msg: 'End-to-end encryption verified on medical records', time: '12:50:12' },
  ]);

  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-8 space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-slate-800 tracking-tight uppercase">Sovereign Control Panel</h1>
          <p className="text-slate-500 font-black text-sm uppercase tracking-[0.2em]">Platform Administrator Status: <span className="text-emerald-500">Global Authority</span></p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20 flex items-center gap-2">
            <Lock className="w-4 h-4" />
            Locked Protocol
          </div>
          <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-400">
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Infrastructure Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Active Matrix Users', value: '42,901', diff: '+12%', icon: Users, color: 'indigo' },
          { label: 'Daily AI Cycles', value: '1,2M', diff: '+8%', icon: Activity, color: 'emerald' },
          { label: 'Storage Capacity', value: '84%', diff: 'Limit 10PB', icon: Database, color: 'amber' },
          { label: 'Uptime Protocol', value: '99.99%', diff: 'Optimal', icon: ShieldCheck, color: 'rose' }
        ].map((stat, i) => (
          <GlassCard key={i} className="p-8 group cursor-pointer hover:border-indigo-400 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-4 rounded-2xl bg-${stat.color}-100 text-${stat.color}-600 group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-7 h-7" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-400 transition-colors" />
            </div>
            <p className="text-4xl font-black text-slate-800 tracking-tight mb-1">{stat.value}</p>
            <div className="flex justify-between items-end">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <span className="text-[10px] font-black text-emerald-500">{stat.diff}</span>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Network Traffic */}
        <section className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight uppercase flex items-center gap-2">
              <Globe className="w-6 h-6 text-indigo-600" />
              Infrastructure Traffic
            </h2>
          </div>
          <GlassCard className="p-0 overflow-hidden h-[400px] flex flex-col">
            <div className="bg-slate-900 p-4 border-b border-white/10 flex items-center gap-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Matrix Visualizer 2.0</span>
            </div>
            <div className="flex-1 p-8 flex items-end justify-between gap-4">
              {[60, 80, 45, 90, 100, 70, 85, 40, 55, 75, 95, 65].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.05, duration: 1 }}
                  className="w-full bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-xl group relative"
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[8px] font-black px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    {h}k
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-between px-8 bg-slate-50/50">
              {['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'].map((m) => (
                <span key={m} className="text-[10px] font-black text-slate-400 tracking-tight">{m}</span>
              ))}
            </div>
          </GlassCard>
        </section>

        {/* Real-time Logs */}
        <section className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight uppercase flex items-center gap-2">
              <Terminal className="w-6 h-6 text-indigo-600" />
              System Log Stream
            </h2>
          </div>
          <GlassCard className="p-8 space-y-6 bg-slate-950/95 border-slate-800 h-[400px] flex flex-col font-mono">
            <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar">
              {systemLogs.map((log) => (
                <div key={log.id} className="flex items-start gap-4 text-xs">
                  <span className="text-slate-500">[{log.time}]</span>
                  <span className={`font-black ${
                    log.type === 'SECURITY' ? 'text-rose-400' : 
                    log.type === 'AUTH' ? 'text-emerald-400' : 'text-indigo-400'
                  }`}>[{log.type}]</span>
                  <span className="text-slate-300">{log.msg}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 text-emerald-400 text-xs animate-pulse">
                <span className="w-1 h-1 bg-emerald-400 rounded-full" />
                Listening for incoming segments...
              </div>
            </div>
            <div className="pt-4 border-t border-white/5 flex items-center justify-between">
              <div className="flex gap-4">
                <button className="text-[10px] font-black uppercase text-slate-500 hover:text-white transition-colors">Export DB</button>
                <button className="text-[10px] font-black uppercase text-slate-500 hover:text-white transition-colors">Flush Cache</button>
              </div>
              <span className="text-[10px] font-black text-slate-500">SERVER_ID: ALPHA-9-X</span>
            </div>
          </GlassCard>
        </section>
      </div>

      <div className="bg-gradient-to-r from-rose-900 to-indigo-900 rounded-[48px] p-12 text-white relative overflow-hidden">
        <Server className="absolute top-1/2 -right-20 -translate-y-1/2 w-96 h-96 opacity-5 rotate-12" />
        <div className="relative z-10 space-y-6 max-w-xl">
          <h2 className="text-4xl font-black tracking-tight uppercase leading-none">Security Override <br /> <span className="text-rose-400">Authority Matrix</span></h2>
          <p className="text-rose-200 font-bold text-sm leading-relaxed">
            Administrator access grants ability to override database partitions, bypass rate limits, and execute root-level health protocols. Usage is strictly logged.
          </p>
          <div className="flex gap-4">
            <button className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all">Enable Root Authority</button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-all">Verify Matrix Keys</button>
          </div>
        </div>
      </div>
    </div>
  );
}
