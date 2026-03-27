import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import { 
    Layout, 
    CheckCircle2, 
    XCircle, 
    Eye, 
    ArrowLeft,
    Sparkles,
    Smartphone,
    Monitor
} from 'lucide-react';
import { motion } from 'framer-motion';

const Templates = ({ templates }) => {
    const { post, processing } = useForm();

    const toggleTemplate = (id, currentStatus) => {
        post(route('admin.templates.update'), {
            data: { id, active: !currentStatus },
            preserveScroll: true
        });
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans">
            <Head title="Terminal — Template Factory" />
            
            <header className="px-8 py-6 border-b border-white/5 bg-slate-950/50 backdrop-blur-xl flex justify-between items-center sticky top-0 z-50">
                <div className="flex items-center gap-6">
                    <Link href={route('admin.dashboard')} className="text-white/40 hover:text-white transition-colors"><ArrowLeft size={20} /></Link>
                    <div className="flex items-center gap-3">
                        <Layout className="text-brand-primary" size={24} />
                        <h1 className="text-xl font-black uppercase italic tracking-tighter">Asset Factory</h1>
                    </div>
                </div>
                <div className="px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-[10px] font-black uppercase tracking-widest animate-pulse">
                    Live Modulation Active
                </div>
            </header>

            <main className="p-8 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {templates.map((template) => (
                        <motion.div 
                            key={template.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`rounded-[2.5rem] overflow-hidden border transition-all duration-500 ${
                                template.active 
                                ? 'bg-white/5 border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.02)]' 
                                : 'bg-slate-900/50 border-white/5 opacity-60 grayscale'
                            }`}
                        >
                            <div className="aspect-[4/5] bg-slate-900 relative group overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                                
                                {/* Mockup Preview */}
                                <div className="absolute inset-8 border border-white/5 rounded-2xl bg-slate-950/50 backdrop-blur-sm p-4 flex flex-col gap-2">
                                    <div className="w-12 h-1 bg-white/20 rounded-full" />
                                    <div className="w-20 h-1 bg-white/10 rounded-full" />
                                    <div className="mt-4 flex flex-col gap-1.5">
                                        {[1,2,3,4].map(i => <div key={i} className="h-0.5 bg-white/5 rounded-full" style={{width: `${Math.random()*40 + 60}%`}} />)}
                                    </div>
                                </div>

                                <div className="absolute bottom-6 left-8 right-8 flex justify-between items-end">
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-1">Visual Skin</p>
                                        <h3 className="text-lg font-black uppercase italic tracking-tighter">{template.name}</h3>
                                    </div>
                                    <button className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all">
                                        <Eye size={18} />
                                    </button>
                                </div>
                            </div>

                            <div className="p-8">
                                <div className="flex justify-between items-center">
                                    <div className="flex gap-4">
                                        <Monitor size={14} className="text-white/20" />
                                        <Smartphone size={14} className="text-white/20" />
                                        <Sparkles size={14} className="text-brand-primary/40" />
                                    </div>
                                    <button 
                                        onClick={() => toggleTemplate(template.id, template.active)}
                                        disabled={processing}
                                        className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                            template.active 
                                            ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 hover:bg-emerald-500/20' 
                                            : 'bg-white/5 border border-white/10 text-white/40 hover:bg-white/10'
                                        }`}
                                    >
                                        {template.active ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                                        {template.active ? 'Active' : 'Offline'}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default Templates;
