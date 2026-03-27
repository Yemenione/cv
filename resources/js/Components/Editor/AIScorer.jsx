import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Loader2, Target, CheckCircle2, ChevronRight, AlertCircle } from 'lucide-react';
import axios from 'axios';
import { useResumeStore } from '@/Store/useResumeStore';

const AIScorer = () => {
    const { resume } = useResumeStore();
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const analyzeResume = async () => {
        setIsAnalyzing(true);
        setError(null);
        try {
            const response = await axios.post(route('ai.analyze'), {
                resume_data: resume
            });
            setResult(response.data);
        } catch (err) {
            setError("Could not audit resume at this time.");
            console.error(err);
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="fixed top-24 right-8 z-40">
            <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-[2.5rem] border border-black/5 dark:border-white/5 shadow-2xl p-6 w-[320px] overflow-hidden group">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-brand-primary/10 text-brand-primary">
                            <Sparkles size={18} />
                        </div>
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-800 dark:text-white leading-none">Intelligence</h3>
                    </div>
                </div>

                {!result && !isAnalyzing && (
                    <div className="space-y-4">
                        <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest leading-relaxed">
                            Benchmark your professional identity against industry-leading ATS algorithms.
                        </p>
                        <button 
                            onClick={analyzeResume}
                            className="w-full py-4 bg-brand-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-glow flex items-center justify-center gap-2"
                        >
                            <Target size={14} /> Audit Resume
                        </button>
                    </div>
                )}

                {isAnalyzing && (
                    <div className="py-8 flex flex-col items-center justify-center text-center space-y-4">
                        <div className="relative">
                            <Loader2 size={40} className="text-brand-primary animate-spin" />
                            <motion.div 
                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="absolute inset-0 bg-brand-primary/20 blur-xl rounded-full"
                            />
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary animate-pulse">Running Neural Audit...</p>
                    </div>
                )}

                {result && (
                    <div className="space-y-6">
                        <div className="flex items-center justify-center relative py-4">
                            <svg className="w-24 h-24 transform -rotate-90">
                                <circle 
                                    cx="48" cy="48" r="40" 
                                    className="stroke-slate-100 dark:stroke-white/5" 
                                    strokeWidth="8" fill="transparent"
                                />
                                <motion.circle 
                                    cx="48" cy="48" r="40" 
                                    stroke="currentColor" 
                                    strokeWidth="8" fill="transparent"
                                    strokeDasharray="251.2"
                                    initial={{ strokeDashoffset: 251.2 }}
                                    animate={{ strokeDashoffset: 251.2 - (251.2 * result.score) / 100 }}
                                    className="text-brand-primary"
                                    transition={{ duration: 1, ease: "easeOut" }}
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-2xl font-black text-slate-900 dark:text-white leading-none">{result.score}</span>
                                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">SCORE</span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-black/5 dark:border-white/5 pb-2 flex items-center gap-2">
                                <CheckCircle2 size={12} className="text-emerald-500" /> Improvement Vector
                            </h4>
                            <div className="space-y-2 max-h-[150px] overflow-y-auto no-scrollbar pr-2">
                                {result.tips.map((tip, idx) => (
                                    <div key={idx} className="flex gap-2 p-2 rounded-xl bg-slate-50 dark:bg-white/5 border border-black/5 dark:border-white/5">
                                        <ChevronRight size={12} className="text-brand-primary flex-shrink-0 mt-0.5" />
                                        <p className="text-[9px] font-bold text-slate-600 dark:text-slate-300 uppercase leading-relaxed">{tip}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button 
                            onClick={() => setResult(null)}
                            className="w-full py-3 bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-white/10 transition-all"
                        >
                            Re-Run Audit
                        </button>
                    </div>
                )}

                {error && (
                    <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-start gap-3">
                        <AlertCircle size={16} className="text-red-500 mt-0.5" />
                        <p className="text-[10px] font-bold text-red-500 leading-relaxed uppercase">{error}</p>
                    </div>
                )}
            </div>
            
            <div className="mt-4 flex justify-end">
                <p className="text-[9px] font-black text-slate-300 dark:text-slate-700 uppercase tracking-[0.3em] italic">Powered by Groq Intelligence</p>
            </div>
        </div>
    );
};

export default AIScorer;
