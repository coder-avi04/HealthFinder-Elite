/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, Bot, Plus, ShieldCheck, Sparkles } from 'lucide-react';
import { startMedicalChat } from '../services/gemini';
import { db } from '../services/firebase';
import { collection, addDoc, serverTimestamp, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';

interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export default function AiChatbot() {
  const { profile } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: "Hello! I'm your Healthfinder Elite Medical Concierge. How can I assist you with your health concerns today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<any>(null);

  const suggestions = [
    "Identify symptoms of fatigue",
    "Interpret my blood report",
    "Find a cardiologist nearby",
    "Allergy precautions"
  ];

  // Initialize chat session
  useEffect(() => {
    const initChat = async () => {
      chatSessionRef.current = await startMedicalChat();
    };
    initChat();
  }, []);

  // Fetch recent chat history
  useEffect(() => {
    async function fetchHistory() {
      if (!profile?.uid) return;
      try {
        const q = query(
          collection(db, 'chat_history'),
          where('userId', '==', profile.uid),
          orderBy('createdAt', 'desc'),
          limit(10)
        );
        const snapshot = await getDocs(q);
        const history = snapshot.docs.reverse().map(doc => {
          const data = doc.data();
          return {
            role: data.role as 'user' | 'model',
            text: data.text,
            timestamp: data.createdAt?.toDate() || new Date()
          };
        });
        if (history.length > 0) {
          setMessages(history);
        }
      } catch (err) {
        console.error("Chat history fetch failed", err);
      }
    }
    fetchHistory();
  }, [profile?.uid]);

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (messageText?: string) => {
    const textToSend = messageText || input;
    if (!textToSend.trim() || isTyping) return;

    const userMessage: Message = {
      role: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      if (!chatSessionRef.current) {
        chatSessionRef.current = await startMedicalChat();
      }
      
      const response = await chatSessionRef.current.sendMessage({ message: textToSend });
      
      const modelMessage: Message = {
        role: 'model',
        text: response.text || "I apologize, but I couldn't generate a response.",
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, modelMessage]);

      // Persist to Firestore
      if (profile?.uid) {
        await Promise.all([
          addDoc(collection(db, 'chat_history'), {
            userId: profile.uid,
            role: 'user',
            text: textToSend,
            createdAt: serverTimestamp()
          }),
          addDoc(collection(db, 'chat_history'), {
            userId: profile.uid,
            role: 'model',
            text: response.text,
            createdAt: serverTimestamp()
          })
        ]);
      }

    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        role: 'model',
        text: "I apologize, but I encountered a connection error. Please try again in a moment.",
        timestamp: new Date()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-50 overflow-hidden">
      {/* Chat Header */}
      <div className="bg-white px-8 py-6 border-b border-slate-200 flex items-center justify-between shadow-sm shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
            <Bot className="text-white w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              Elite Medical Concierge
              <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-[10px] font-black uppercase tracking-widest border border-indigo-100">AI Powered</span>
            </h2>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Assistant is online and ready
            </div>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2 text-slate-400 text-sm font-bold">
            <ShieldCheck className="w-5 h-5 text-indigo-500" />
            End-to-End Encrypted
          </div>
          <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-black transition-all">
            Clear Session
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 md:p-12 space-y-8 scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg shrink-0 ${
                msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white text-indigo-600 border border-indigo-100'
              }`}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              
              <div className={`max-w-[80%] md:max-w-[70%] space-y-1 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                <div className={`p-5 rounded-3xl shadow-sm text-sm font-medium leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none shadow-indigo-200' 
                    : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none shadow-slate-100'
                }`}>
                  {msg.text}
                </div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-2xl bg-white text-indigo-600 border border-indigo-100 flex items-center justify-center shadow-lg shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div className="bg-white p-5 rounded-3xl rounded-tl-none border border-slate-100 shadow-sm flex items-center gap-2">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-indigo-300 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" />
              </div>
              <span className="text-xs font-black text-indigo-400 uppercase tracking-widest ml-2">Elite AI is thinking...</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-8 bg-white border-t border-slate-200 shrink-0">
        <div className="max-w-4xl mx-auto mb-6">
          <div className="flex flex-wrap gap-2 justify-center">
            {suggestions.map((s, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => handleSend(s)}
                className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs font-bold text-slate-600 hover:bg-white hover:border-indigo-500 hover:text-indigo-600 transition-all shadow-sm"
              >
                {s}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-3xl blur opacity-0 group-focus-within:opacity-20 transition duration-500"></div>
          <div className="relative bg-slate-50 rounded-2xl border border-slate-200 p-2 flex items-center gap-2 shadow-inner">
            <button className="p-3 text-slate-400 hover:text-indigo-600 transition-colors">
              <Plus className="w-6 h-6" />
            </button>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything about symptoms, medication, or wellness..."
              className="flex-1 bg-transparent border-none outline-none text-slate-700 font-medium placeholder:text-slate-400 px-2"
            />
            <button 
              onClick={() => handleSend()}
              disabled={!input.trim() || isTyping}
              className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/20"
            >
              Send Secure
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="max-w-4xl mx-auto mt-4 flex items-center justify-center gap-4 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Elite Intelligence
          </span>
          <span className="w-1 h-1 bg-slate-200 rounded-full" />
          <span>Real-time Triage</span>
          <span className="w-1 h-1 bg-slate-200 rounded-full" />
          <span>Pharmacological Safety</span>
        </div>
      </div>
    </div>
  );
}
