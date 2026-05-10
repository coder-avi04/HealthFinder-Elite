import { useState, ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Star, 
  AlertCircle, 
  ChevronRight,
  Activity,
  HeartPulse,
  MapPin,
  Package,
  Loader2
} from 'lucide-react';
import { analyzeSymptoms } from './services/gemini';
import { Doctor, AnalysisResult } from './types';
import { MOCK_DOCTORS } from './constants';
import AuthPage from './pages/Auth';
import AiScanner from './pages/AiScanner';
import AiChatbot from './pages/AiChatbot';
import MedicineFinder from './pages/MedicineFinder';
import Plans from './pages/Plans';
import HospitalDashboard from './pages/HospitalDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ShellLayout from './components/layout/ShellLayout';
import { AuthProvider, useAuth } from './contexts/AuthContext';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/auth" replace />;
  }
  
  return <>{children}</>;
}

function Dashboard() {
  const [symptoms, setSymptoms] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [recommendedDoctors, setRecommendedDoctors] = useState<Doctor[]>([]);

  const handleAnalyze = async () => {
    if (!symptoms.trim()) return;
    
    setIsAnalyzing(true);
    try {
      const result = await analyzeSymptoms(symptoms);
      setAnalysis(result);
      
      const filtered = MOCK_DOCTORS.filter(doc => 
        result.recommendedSpecialties.some(spec => 
          doc.specialty.toLowerCase().includes(spec.toLowerCase()) || 
          spec.toLowerCase().includes(doc.specialty.toLowerCase())
        )
      );
      
      setRecommendedDoctors(filtered.length > 0 ? filtered : MOCK_DOCTORS.slice(0, 3));
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 lg:p-8 space-y-12">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-start">
        
        {/* Left: Input Section */}
        <section className="space-y-8">
          <div className="space-y-4">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl font-extrabold tracking-tight text-slate-900 lg:text-5xl uppercase"
            >
              Elite Triage <span className="text-indigo-600 drop-shadow-sm">Engine</span>.
            </motion.h2>
            <p className="text-lg text-slate-500 font-medium max-w-lg leading-relaxed">
              Our advanced AI infrastructure identifies the most efficient specialist pathway for your neurological and physiological needs.
            </p>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-3xl blur opacity-10 group-hover:opacity-25 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-white p-6 rounded-2xl border border-slate-100 space-y-4">
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Declare your physiological status (e.g. persistent migraine, joint inflammation)..."
                className="w-full min-h-[160px] p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none text-slate-700 font-medium placeholder:text-slate-400"
              />
              <div className="flex items-center gap-3">
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || !symptoms.trim()}
                  className="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-black text-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl shadow-indigo-200 flex items-center justify-center gap-2 uppercase tracking-[0.2em]"
                >
                  {isAnalyzing ? (
                    <>
                      <Activity className="w-5 h-5 animate-pulse" />
                      Inverting Data...
                    </>
                  ) : (
                    <>
                      <Search className="w-5 h-5" />
                      Run Analysis
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-4 p-4 bg-indigo-50/50 border border-indigo-100 rounded-2xl">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5 text-indigo-600" />
            </div>
            <p className="text-sm text-indigo-900/70 font-bold leading-relaxed italic">
              Elite Protocol: Triage suggestions only. Medical verification required for diagnosis.
            </p>
          </div>
        </section>

        {/* Right: Analysis & Results */}
        <section className="space-y-8">
          <AnimatePresence mode="wait">
            {analysis ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-8"
              >
                <div className="bg-white rounded-[40px] shadow-2xl border border-slate-100 overflow-hidden">
                  <div className="bg-slate-900 p-6 text-white flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <HeartPulse className="w-6 h-6 text-indigo-400" />
                      <h3 className="text-xl font-black tracking-widest uppercase">Intelligence Capture</h3>
                    </div>
                    <div className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] ${
                      analysis.severity === 'high' ? 'bg-rose-500 shadow-lg shadow-rose-500/20' : 
                      analysis.severity === 'medium' ? 'bg-amber-500 shadow-lg shadow-amber-500/20' : 'bg-emerald-500'
                    }`}>
                      {analysis.severity} Priority
                    </div>
                  </div>
                  <div className="p-10 space-y-8">
                    <div className="space-y-2">
                      <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em]">Detection Identified</span>
                      <p className="text-4xl font-black text-slate-800 tracking-tight uppercase leading-tight">{analysis.condition}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Medical Verticals</span>
                        <div className="flex flex-wrap gap-2">
                          {analysis.recommendedSpecialties.map(spec => (
                            <span key={spec} className="px-4 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-xl text-[10px] font-black uppercase tracking-widest">
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-3">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Trust Level</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                          <span className="font-black text-slate-800 text-lg uppercase tracking-tight">Verified Elite</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Structural Breakdown</span>
                      <p className="text-slate-600 leading-relaxed font-bold text-lg">{analysis.explanation}</p>
                    </div>

                    <div className="space-y-5">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Strategic Directives</span>
                      <div className="grid gap-4">
                        {analysis.nextSteps.map((step, idx) => (
                          <div key={idx} className="flex items-center gap-5 bg-slate-50 p-5 rounded-[24px] border border-slate-100 group hover:border-indigo-200 transition-all">
                            <div className="w-10 h-10 rounded-2xl bg-white text-indigo-600 border border-indigo-100 flex items-center justify-center text-sm font-black shadow-lg shrink-0">
                              {idx + 1}
                            </div>
                            <span className="text-sm text-slate-700 font-black tracking-tight">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between px-2">
                    <h3 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Elite Provider Network</h3>
                    <button className="text-indigo-600 font-black text-[10px] uppercase tracking-[0.3em] px-5 py-2.5 bg-indigo-50 rounded-2xl transition-all hover:bg-indigo-100">Expand Matrix</button>
                  </div>
                  <div className="grid gap-6">
                    {recommendedDoctors.map((doc) => (
                      <motion.div
                        key={doc.id}
                        whileHover={{ x: 12, scale: 1.02 }}
                        className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-xl flex items-center gap-6 group cursor-pointer hover:border-indigo-400 transition-all"
                      >
                        <div className="relative">
                          <img 
                            src={doc.imageUrl} 
                            alt={doc.name} 
                            className="w-24 h-24 rounded-[24px] object-cover ring-8 ring-slate-50 group-hover:ring-indigo-50 transition-all shadow-2xl"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 rounded-full border-4 border-white shadow-lg" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-black text-slate-800 text-xl group-hover:text-indigo-700 transition-colors tracking-tight uppercase leading-none mb-1">{doc.name}</h4>
                          <p className="text-[10px] text-indigo-400 font-black uppercase tracking-[0.3em] mb-4">{doc.specialty}</p>
                          <div className="flex items-center gap-6">
                            <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-600 rounded-lg">
                              <Star className="w-4 h-4 fill-current" />
                              <span className="font-black text-sm">{doc.rating}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-black uppercase tracking-widest">
                              <MapPin className="w-4 h-4" />
                              {doc.location}
                            </div>
                          </div>
                        </div>
                        <div className="text-right hidden md:block">
                          <div className="px-4 py-2 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-xl text-[10px] font-black uppercase tracking-widest mb-4">
                            {doc.availability}
                          </div>
                          <button className="p-4 bg-slate-900 rounded-2xl text-white group-hover:bg-indigo-600 group-hover:shadow-2xl shadow-indigo-500/20 transition-all">
                            <ChevronRight className="w-8 h-8" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="space-y-10">
                <div className="flex items-center justify-between px-2">
                  <h3 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Platform Infrastructure</h3>
                  <button className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.3em] px-5 py-2.5 bg-indigo-50 rounded-2xl">Explorer Modality</button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                  {[
                    { label: 'Hospitals', icon: HeartPulse, color: 'text-rose-600', bg: 'bg-rose-100/50' },
                    { label: 'Pharmacy', icon: Package, color: 'text-blue-600', bg: 'bg-blue-100/50' },
                    { label: 'Dentists', icon: Star, color: 'text-emerald-600', bg: 'bg-emerald-100/50' },
                    { label: 'Eye Care', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-100/50' }
                  ].map((cat) => (
                    <div key={cat.label} className="bg-white p-8 rounded-[38px] shadow-sm border border-slate-100 flex flex-col items-center gap-4 hover:border-indigo-400 hover:shadow-2xl transition-all cursor-pointer group">
                      <div className={`w-16 h-16 ${cat.bg} ${cat.color} rounded-[24px] flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg`}>
                        <cat.icon className="w-9 h-9" />
                      </div>
                      <span className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-800 transition-colors">{cat.label}</span>
                    </div>
                  ))}
                </div>
                
                <div className="bg-slate-200 w-full h-[360px] rounded-[64px] border-8 border-white shadow-[0_64px_128px_-32px_rgba(0,0,0,0.15)] overflow-hidden relative group">
                  <div className="absolute inset-0 bg-slate-300 transition-transform duration-[2000ms] group-hover:scale-125" style={{ backgroundImage: 'radial-gradient(#6366f1 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
                  <div className="absolute top-1/4 left-1/3 w-16 h-16 bg-indigo-600 rounded-full border-4 border-white shadow-2xl flex items-center justify-center">
                    <div className="w-5 h-5 bg-white rounded-full animate-ping"></div>
                  </div>
                  <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-72 bg-white/95 backdrop-blur-2xl p-6 rounded-[40px] shadow-2xl border border-white/40">
                    <p className="text-[10px] font-black text-indigo-600 text-center tracking-[0.4em] uppercase mb-1">Strategic Healthy Zone</p>
                    <p className="text-sm text-slate-800 text-center font-black tracking-tight mb-3">Syncing 128 Global Hubs</p>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="w-3/4 h-full bg-indigo-600 animate-pulse" />
                    </div>
                  </div>
                </div>

                <div className="bg-white p-16 border-2 border-dashed border-slate-200 rounded-[64px] text-center space-y-6">
                  <div className="w-28 h-28 bg-slate-50 rounded-[40px] flex items-center justify-center text-slate-200 mx-auto shadow-inner border border-slate-100">
                    <Activity className="w-14 h-14" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Awaiting Protocol</h4>
                    <p className="text-slate-400 font-bold text-base max-w-[320px] mx-auto leading-relaxed">
                      Declare your physiological status to initialize the triage intelligence sequence.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          
          <Route path="/dashboard" element={<ProtectedRoute><ShellLayout><Dashboard /></ShellLayout></ProtectedRoute>} />
          <Route path="/scanner" element={<ProtectedRoute><ShellLayout><AiScanner /></ShellLayout></ProtectedRoute>} />
          <Route path="/chatbot" element={<ProtectedRoute><ShellLayout><AiChatbot /></ShellLayout></ProtectedRoute>} />
          <Route path="/meds" element={<ProtectedRoute><ShellLayout><MedicineFinder /></ShellLayout></ProtectedRoute>} />
          <Route path="/plans" element={<ProtectedRoute><ShellLayout><Plans /></ShellLayout></ProtectedRoute>} />
          <Route path="/hospital" element={<ProtectedRoute><ShellLayout><HospitalDashboard /></ShellLayout></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><ShellLayout><AdminDashboard /></ShellLayout></ProtectedRoute>} />

          <Route path="/" element={<Navigate to="/auth" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

