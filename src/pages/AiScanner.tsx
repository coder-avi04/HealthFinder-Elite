import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, FileText, CheckCircle2, AlertTriangle, Loader2, Camera, ShieldAlert, Activity } from 'lucide-react';
import { analyzePrescription, PrescriptionAnalysis } from '../services/gemini';
import { GlassCard } from '../components/ui/GlassCard';
import { db } from '../services/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AiScanner() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [result, setResult] = useState<PrescriptionAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const performAnalysis = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const base64 = image.split(',')[1];
      const analysis = await analyzePrescription(base64);
      setResult(analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveResult = async () => {
    if (!result || !profile?.uid) return;
    setIsSaving(true);
    try {
      await addDoc(collection(db, 'medical_history'), {
        userId: profile.uid,
        type: 'prescription',
        result,
        createdAt: serverTimestamp(),
      });
      navigate('/dashboard');
    } catch (err) {
      console.error("Save failed", err);
      setError("Failed to save history. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 lg:p-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">AI Vision Scanner</h1>
          <p className="text-slate-500 font-medium tracking-tight">Upload prescriptions to extract medication data instantly.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100 italic text-sm">
          <ShieldAlert className="w-4 h-4" />
          HIPAA Compliant AI Processing
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Upload Section */}
        <section className="space-y-6">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`relative aspect-video rounded-[32px] border-4 border-dashed transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden group ${
              image ? 'border-indigo-500/50 bg-indigo-50/10' : 'border-slate-200 bg-slate-50 hover:bg-white hover:border-indigo-400'
            }`}
          >
            {image ? (
              <>
                <img src={image} alt="Prescription" className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105" />
                <div className="absolute inset-0 bg-indigo-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white backdrop-blur-sm">
                  <Camera className="w-12 h-12 mb-2" />
                  <span className="font-black text-lg">Replace Image</span>
                </div>
              </>
            ) : (
              <div className="text-center space-y-4 p-8">
                <div className="w-20 h-20 bg-indigo-600 rounded-[24px] flex items-center justify-center mx-auto shadow-xl shadow-indigo-200">
                  <Upload className="w-10 h-10 text-white" />
                </div>
                <div className="space-y-1">
                  <p className="text-xl font-black text-slate-800">Drop prescription here</p>
                  <p className="text-slate-400 font-bold">or click to browse your files</p>
                </div>
              </div>
            )}
            <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
          </div>

          <button
            onClick={performAnalysis}
            disabled={!image || isAnalyzing}
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-3"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Processing Medical Data...
              </>
            ) : (
              <>
                <FileText className="w-6 h-6" />
                Start AI Analysis
              </>
            )}
          </button>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-600">OCR Extraction</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-600">Drug Interaction</span>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="space-y-6">
          <AnimatePresence mode="wait">
            {isAnalyzing ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-[32px] p-12 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center space-y-6 h-full"
              >
                <div className="w-24 h-24 relative">
                  <div className="absolute inset-0 border-4 border-indigo-600 rounded-2xl animate-spin" />
                  <div className="absolute inset-2 border-4 border-emerald-500 rounded-2xl animate-spin-slow" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Activity className="w-8 h-8 text-indigo-600 animate-pulse" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-800 tracking-tight">Reading Prescriptions</h3>
                  <p className="text-slate-400 font-bold max-w-xs md:max-w-none">Our AI is decyphering handwriting and extracting dosages...</p>
                </div>
              </motion.div>
            ) : result ? (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <GlassCard className="p-8 border-indigo-100 bg-white/90">
                  <div className="flex items-center justify-between mb-8">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Analysis Result</span>
                      <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Prescription Found</h3>
                    </div>
                    <div className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest ${
                      result.isValidPrescription ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
                    }`}>
                      {result.isValidPrescription ? 'Authentic' : 'Verifying...'}
                    </div>
                  </div>

                  <div className="space-y-6">
                    {result.medications.map((med, i) => (
                      <div key={i} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 group hover:border-indigo-200 transition-all">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-xl font-black text-indigo-600 uppercase tracking-tight">{med.name}</h4>
                          <span className="text-xs font-black px-3 py-1 bg-white rounded-lg border border-slate-100">{med.dosage}</span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-slate-500 font-bold text-sm">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            {med.frequency}
                          </div>
                          <p className="text-sm text-slate-600 font-medium italic">{med.instructions}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {result.warnings.length > 0 && (
                    <div className="mt-8 p-6 bg-rose-50 border border-rose-100 rounded-2xl space-y-3">
                      <div className="flex items-center gap-2 text-rose-600">
                        <AlertTriangle className="w-5 h-5" />
                        <span className="font-black text-sm uppercase tracking-widest">Medical Alert</span>
                      </div>
                      <ul className="space-y-2">
                        {result.warnings.map((warn, i) => (
                          <li key={i} className="text-sm text-rose-800 font-bold flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                            {warn}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </GlassCard>
                <button 
                  onClick={handleSaveResult}
                  disabled={isSaving}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-black transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isSaving ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5" />
                  )}
                  Save to Medical History
                </button>
              </motion.div>
            ) : error ? (
              <div className="bg-rose-50 p-8 rounded-[32px] border-2 border-rose-100 text-center space-y-4">
                <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto" />
                <h3 className="text-xl font-black text-rose-800">Scan Failed</h3>
                <p className="text-rose-600 font-bold">{error}</p>
                <button 
                  onClick={() => setError(null)}
                  className="px-6 py-2 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 transition-all"
                >
                  Try Again
                </button>
              </div>
            ) : (
              <div className="bg-white p-12 border-2 border-dashed border-slate-200 rounded-[40px] flex flex-col items-center justify-center text-center space-y-6 h-full">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 mx-auto shadow-inner">
                  <FileText className="w-12 h-12" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-black text-slate-400 tracking-tight uppercase">Ready to Extract</h4>
                  <p className="text-slate-300 font-bold text-sm max-w-[280px] mx-auto leading-relaxed">
                    Upload a photo of your medical prescription to begin AI analysis.
                  </p>
                </div>
              </div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
