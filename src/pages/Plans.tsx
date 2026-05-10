import { motion } from 'motion/react';
import { Check, Zap, Crown, Shield, Activity, Users, Globe, Headset } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';

const PLANS = [
  {
    name: 'Standard',
    price: '$0',
    description: 'Essential health tracking for individuals.',
    features: ['Symptom Checker', 'Medicine Finder', 'Basic AI Analysis', 'Community Support'],
    icon: Activity,
    color: 'slate',
    buttonText: 'Current Plan'
  },
  {
    name: 'Elite Pro',
    price: '$29',
    description: 'Advanced AI features and priority access.',
    features: ['Vision Scanner (100/mo)', 'AI Concierge 24/7', 'Detailed Health Reports', 'Specialist Matching', 'Ad-free Experience'],
    icon: Zap,
    color: 'indigo',
    buttonText: 'Get Pro',
    popular: true
  },
  {
    name: 'Hospital Network',
    price: 'Custom',
    description: 'Enterprise healthcare for institutions.',
    features: ['Infinite Vision API', 'Patient Management', 'Hospital Portal', 'Custom Medical AI', 'Direct Patient Chat', 'Dedicated Support'],
    icon: Globe,
    color: 'emerald',
    buttonText: 'Contact Sales'
  }
];

export default function Plans() {
  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-12 space-y-16">
      <div className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-xs font-black uppercase tracking-[0.3em] border border-indigo-100"
        >
          <Crown className="w-4 h-4" />
          Elite Tiers
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-black text-slate-800 tracking-tight leading-tight">
          Scalable Health <br /> <span className="text-indigo-600">Infrastructure</span>
        </h1>
        <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
          Choose the level of intelligence that fits your needs. From personal checkups to massive hospital networks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PLANS.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className={`relative p-8 h-full flex flex-col border-2 ${
              plan.popular ? 'border-indigo-500 shadow-2xl shadow-indigo-200' : 'border-white/50'
            }`}>
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1.5 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="space-y-6 flex-1">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-2xl ${
                    plan.color === 'indigo' ? 'bg-indigo-50 text-indigo-600' :
                    plan.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-600'
                  }`}>
                    <plan.icon className="w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-slate-900">{plan.price}</p>
                    {plan.price !== 'Custom' && <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">per month</p>}
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-slate-800 tracking-tight uppercase">{plan.name}</h3>
                  <p className="text-sm font-medium text-slate-500 leading-relaxed">{plan.description}</p>
                </div>

                <div className="space-y-4 pt-6 border-t border-slate-100">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        plan.color === 'indigo' ? 'bg-indigo-100 text-indigo-600' :
                        plan.color === 'emerald' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500'
                      }`}>
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-sm font-bold text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className={`w-full mt-10 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl ${
                plan.popular 
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200' 
                  : 'bg-white text-slate-800 border border-slate-200 hover:bg-slate-50'
              }`}>
                {plan.buttonText}
              </button>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Global Trust */}
      <div className="bg-slate-900 rounded-[48px] p-12 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-[120px]" />
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-black tracking-tight leading-tight uppercase">
              The World's Safest <br /> <span className="text-indigo-400">Health Matrix</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { icon: Shield, label: 'Data Sovereignty', desc: 'Your medical records belong solely to you.' },
                { icon: Headset, label: 'Elite Support', desc: 'Instant access to human specialists.' },
                { icon: Users, label: 'Hospital Sync', desc: 'Direct mapping to 5,000+ centers.' },
                { icon: Globe, label: 'Global Coverage', desc: 'Available in 150+ territories.' }
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <item.icon className="w-8 h-8 text-indigo-400" />
                  <h4 className="font-black text-sm uppercase tracking-widest">{item.label}</h4>
                  <p className="text-xs text-slate-400 font-medium leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[32px] space-y-6">
            <h3 className="text-2xl font-black tracking-tight uppercase">Elite Corporate</h3>
            <p className="text-slate-400 font-medium text-sm leading-relaxed">
              We provide custom integration for governments and large-scale healthcare networks. Inquire about the Elite Sovereign plan.
            </p>
            <button className="w-full py-4 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-100 transition-all">
              Request Sovereign Access
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
