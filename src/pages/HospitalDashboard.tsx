import { motion } from 'motion/react';
import { Users, Calendar, Activity, Phone, MessageSquare, ShieldAlert, CheckCircle2, Clock, MapPin, ChevronRight } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';

interface PatientRequest {
  id: string;
  name: string;
  age: number;
  symptoms: string;
  severity: 'low' | 'medium' | 'high';
  time: string;
}

const MOCK_REQUESTS: PatientRequest[] = [
  { id: '1', name: 'James Wilson', age: 34, symptoms: 'Severe chest pain, left arm numbness', severity: 'high', time: '2 mins ago' },
  { id: '2', name: 'Maria Garcia', age: 28, symptoms: 'Persistent migraine for 48 hours', severity: 'medium', time: '15 mins ago' },
  { id: '3', name: 'Robert Chen', age: 52, symptoms: 'Routine follow-up for hypertension', severity: 'low', time: '45 mins ago' },
];

export default function HospitalDashboard() {
  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-8 space-y-8">
      {/* Hospital Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Live Triage', value: '12', icon: Activity, color: 'rose' },
          { label: 'Appointments Today', value: '48', icon: Calendar, color: 'indigo' },
          { label: 'Available Beds', value: '156', icon: MapPin, color: 'emerald' },
          { label: 'Elite Rating', value: '4.9', icon: CheckCircle2, color: 'amber' }
        ].map((stat, i) => (
          <GlassCard key={i} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl bg-${stat.color}-100 text-${stat.color}-600`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Global Sync</span>
            </div>
            <p className="text-3xl font-black text-slate-800 tracking-tight">{stat.value}</p>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{stat.label}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Queue */}
        <section className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Strategic Patient Queue</h2>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50">Filter</button>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20">All Requests</button>
            </div>
          </div>

          <div className="space-y-4">
            {MOCK_REQUESTS.map((req) => (
              <motion.div
                key={req.id}
                whileHover={{ scale: 1.01, x: 10 }}
                className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-6 group hover:border-indigo-300 transition-all border-l-[6px] border-l-rose-500"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-indigo-600 transition-colors">
                  <Users className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="font-black text-slate-800 text-lg uppercase tracking-tight">{req.name}</h4>
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-black uppercase tracking-widest">{req.age} yrs</span>
                  </div>
                  <p className="text-sm text-slate-500 font-bold mb-3 italic">"{req.symptoms}"</p>
                  <div className="flex items-center gap-4">
                    <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${
                      req.severity === 'high' ? 'text-rose-600' : 'text-amber-500'
                    }`}>
                      <ShieldAlert className="w-3.5 h-3.5" />
                      {req.severity} priority
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 font-black uppercase tracking-widest">
                      <Clock className="w-3.5 h-3.5" />
                      {req.time}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl hover:bg-emerald-100 transition-all shadow-sm">
                    <Phone className="w-5 h-5" />
                  </button>
                  <button className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl hover:bg-indigo-100 transition-all shadow-sm">
                    <MessageSquare className="w-5 h-5" />
                  </button>
                  <button className="p-4 bg-slate-900 text-white rounded-2xl hover:bg-black transition-all shadow-lg">
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Sidebar: Hospital Ops */}
        <section className="space-y-6">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Operational Modality</h2>
          <GlassCard className="p-8 space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">Active Infrastructure</h3>
              <div className="space-y-3">
                {[
                  { label: 'Emergency Wing', status: 'Full Capacity', color: 'rose' },
                  { label: 'Radiology Unit', status: 'Active', color: 'emerald' },
                  { label: 'Outpatient AI', status: 'Optimal', color: 'indigo' },
                  { label: 'Surgical Suite', status: 'Standby', color: 'slate' }
                ].map((unit, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-slate-50/50 rounded-xl border border-slate-100">
                    <span className="text-xs font-black text-slate-600 uppercase tracking-widest">{unit.label}</span>
                    <span className={`text-[10px] font-black uppercase tracking-widest text-${unit.color}-600`}>{unit.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight mb-4">Broadcast Directive</h3>
              <textarea 
                placeholder="Broadcast a message to all elite medical staff..."
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-indigo-500 h-24 mb-3"
              />
              <button className="w-full py-4 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all">
                Execute Broadcast
              </button>
            </div>
          </GlassCard>

          <div className="bg-rose-900 rounded-[32px] p-8 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 animate-pulse" />
            <h4 className="text-xl font-black tracking-tight uppercase mb-2">Emergency Hub</h4>
            <p className="text-xs text-rose-300 font-bold mb-6">Direct secure line to national emergency response matrix.</p>
            <button className="w-full py-3 bg-white text-rose-900 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-rose-100 transition-all group-hover:scale-105">
              Secure Override Call
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
