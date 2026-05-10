import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Info, MapPin, Star, ShieldCheck, ShoppingCart, Clock } from 'lucide-react';

interface Medicine {
  id: string;
  name: string;
  category: string;
  price: string;
  rating: number;
  available: boolean;
  image: string;
  description: string;
  sideEffects: string[];
}

const MOCK_MEDS: Medicine[] = [
  {
    id: '1',
    name: 'Amoxicillin Elite',
    category: 'Antibiotic',
    price: '$24.99',
    rating: 4.8,
    available: true,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=200&h=200&auto=format&fit=crop',
    description: 'High-grade broad-spectrum antibiotic used to treat bacterial infections.',
    sideEffects: ['Nausea', 'Dizziness', 'Rash']
  },
  {
    id: '2',
    name: 'NeuroGuard Pro',
    category: 'Nerve Health',
    price: '$45.00',
    rating: 4.9,
    available: true,
    image: 'https://images.unsplash.com/photo-1471864190281-ad5fe9ac5721?q=80&w=200&h=200&auto=format&fit=crop',
    description: 'Advanced vitamin complex designed for optimal neurological performance and recovery.',
    sideEffects: ['Increased energy', 'Better focus']
  },
  {
    id: '3',
    name: 'EpiRestore',
    category: 'Dermatology',
    price: '$32.50',
    rating: 4.7,
    available: false,
    image: 'https://images.unsplash.com/photo-1550573105-12772d275f00?q=80&w=200&h=200&auto=format&fit=crop',
    description: 'Specialized cream for rapid skin barrier repair and hydration.',
    sideEffects: ['Mild tingling']
  }
];

export default function MedicineFinder() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMed, setSelectedMed] = useState<Medicine | null>(null);

  const filteredMeds = MOCK_MEDS.filter(med => 
    med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    med.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-4 lg:p-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Medicine Discovery</h1>
          <p className="text-slate-500 font-medium tracking-tight">Search and verify medications through our elite pharmacology database.</p>
        </div>
        <div className="bg-white p-2 rounded-2xl border border-slate-200 flex items-center gap-2 shadow-sm">
          <Clock className="w-5 h-5 text-indigo-600 ml-2" />
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest mr-4">Near you: 12 Pharmacies Open</span>
        </div>
      </div>

      {/* Search Header */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur opacity-20 group-focus-within:opacity-40 transition duration-500"></div>
        <div className="relative bg-white rounded-2xl border border-slate-200 p-2 flex items-center gap-2 shadow-xl">
          <Search className="w-6 h-6 text-slate-400 ml-4" />
          <input 
            type="text" 
            placeholder="Search by name, category, or symptoms..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none py-4 text-lg font-medium text-slate-700 placeholder:text-slate-400 px-2"
          />
          <button className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 transition-all">
            Elite Search
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMeds.map((med) => (
          <motion.div
            key={med.id}
            layoutId={med.id}
            onClick={() => setSelectedMed(med)}
            className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl hover:border-indigo-200 transition-all cursor-pointer group"
          >
            <div className="aspect-square rounded-2xl overflow-hidden mb-4 relative">
              <img 
                src={med.image} 
                alt={med.name} 
                className="w-full h-full object-cover transition-transform group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-md rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-800 shadow-lg border border-white/20">
                {med.category}
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black text-slate-800 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{med.name}</h3>
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-xs font-black">{med.rating}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black text-slate-900">{med.price}</span>
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md ${
                  med.available ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'
                }`}>
                  {med.available ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedMed && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMed(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              layoutId={selectedMed.id}
              className="relative w-full max-w-2xl bg-white rounded-[40px] shadow-2xl overflow-hidden overflow-y-auto max-h-[90vh]"
            >
              <div className="aspect-video relative">
                <img 
                  src={selectedMed.image} 
                  alt={selectedMed.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => setSelectedMed(null)}
                  className="absolute top-6 right-6 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all text-xl font-bold"
                >
                  ×
                </button>
              </div>
              <div className="p-8 space-y-8">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em]">{selectedMed.id}</span>
                    <span className="w-1 h-1 bg-slate-200 rounded-full" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{selectedMed.category}</span>
                  </div>
                  <h2 className="text-4xl font-black text-slate-800 tracking-tight uppercase">{selectedMed.name}</h2>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      About this Med
                    </h4>
                    <p className="text-slate-600 font-medium leading-relaxed">
                      {selectedMed.description}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4" />
                      Side Effects
                    </h4>
                    <ul className="space-y-2">
                      {selectedMed.sideEffects.map(effect => (
                        <li key={effect} className="flex items-center gap-2 text-sm font-bold text-slate-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                          {effect}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-4">
                  <button className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 transition-all flex items-center justify-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button className="px-8 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black hover:bg-slate-200 transition-all flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Pharmacy Finder
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
