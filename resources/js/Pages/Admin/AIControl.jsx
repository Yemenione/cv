import React, { useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import { 
    Zap, 
    ArrowLeft, 
    Save, 
    Settings, 
    Brain, 
    Activity, 
    Terminal,
    ChevronDown,
    ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SettingGroup = ({ title, icon: Icon, children }) => (
    <div className="space-y-6">
        <div className="flex items-center gap-3 px-2">
            <div className="p-2 rounded-lg bg-white/5 text-white/40">
                <Icon size={18} />
            </div>
            <h2 className="text-sm font-black uppercase tracking-[0.3em] italic">{title}</h2>
        </div>
        <div className="grid gap-4">
            {children}
        </div>
    </div>
);

const PromptEditor = ({ setting }) => {
    const { data, setData, post, processing, recentlySuccessful } = useForm({
        key: setting.key,
        value: setting.value
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.ai.update'), { preserveScroll: true });
    };

    return (
        <form onSubmit={submit} className="p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-white/10 transition-all">
            <div className="flex justify-between items-center mb-4">
                <div className="space-y-1">
                    <p className="text-[10px] font-black text-brand-primary uppercase tracking-widest">{setting.key.replace(/_/g, ' ')}</p>
                    <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest">{setting.description}</p>
                </div>
                <button 
                    disabled={processing}
                    className={`p-2 rounded-xl transition-all ${recentlySuccessful ? 'bg-emerald-500 text-slate-950' : 'bg-white/5 hover:bg-brand-primary hover:text-slate-950 text-white/40'}`}
                >
                    {recentlySuccessful ? 'SYNCED' : <Save size={16} />}
                </button>
            </div>
            <textarea 
                value={data.value}
                onChange={e => setData('value', e.target.value)}
                className="w-full h-32 bg-black/40 border border-white/5 rounded-2xl p-4 text-xs font-mono text-slate-300 focus:border-brand-primary outline-none custom-scrollbar leading-relaxed"
            />
        </form>
    );
};

const AIControl = ({ settings, usage_logs }) => {
    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans">
            <Head title="Terminal — AI Neural Gateway" />
            
            <header className="px-8 py-6 border-b border-white/5 bg-slate-950/50 backdrop-blur-xl flex justify-between items-center sticky top-0 z-50">
                <div className="flex items-center gap-6">
                    <Link href={route('admin.dashboard')} className="text-white/40 hover:text-white"><ArrowLeft size={20} /></Link>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary">
                            <Brain size={24} />
                        </div>
                        <div>
                            <h1 className="text-xl font-black uppercase italic tracking-tighter leading-none">AI Neural Gateway</h1>
                            <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.4em] mt-1">Cognitive Orchestration Console</p>
                        </div>
                    </div>
                </div>
            </header>

            <main className="p-8 max-w-[1700px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Left Column: Settings & Prompts */}
                <div className="lg:col-span-8 space-y-12">
                    <SettingGroup title="Engine Orchestration" icon={Settings}>
                        <div className="grid grid-cols-2 gap-4">
                            {settings.engine?.map(s => (
                                <div key={s.id} className="p-6 rounded-3xl bg-white/5 border border-white/5">
                                    <p className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-3">{s.description}</p>
                                    <div className="flex gap-3">
                                        <input 
                                            type="text" 
                                            defaultValue={s.value} 
                                            className="flex-1 bg-black/20 border border-white/5 rounded-xl px-4 py-3 text-[10px] font-black uppercase tracking-widest text-brand-primary"
                                        />
                                        <button className="px-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all text-[10px] font-black uppercase tracking-widest">Update</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SettingGroup>

                    <SettingGroup title="Neural Prompt Library" icon={Terminal}>
                        <div className="grid gap-6">
                            {settings.prompts?.map(s => (
                                <PromptEditor key={s.id} setting={s} />
                            ))}
                        </div>
                    </SettingGroup>
                </div>

                {/* Right Column: Live Logs & Limits */}
                <div className="lg:col-span-4 space-y-12">
                    <SettingGroup title="Consumption Guardrails" icon={ShieldAlert}>
                        <div className="space-y-4">
                            {settings.limits?.map(s => (
                                <div key={s.id} className="p-5 rounded-2xl bg-white/5 border border-white/5 flex justify-between items-center">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">{s.key.split('_').slice(1).join(' ')}</p>
                                        <p className="text-xs font-black uppercase tracking-widest text-white italic">{s.value}</p>
                                    </div>
                                    <button className="text-[10px] font-black text-brand-primary uppercase tracking-widest hover:underline">Edit</button>
                                </div>
                            ))}
                        </div>
                    </SettingGroup>

                    <SettingGroup title="Live Intelligence Feed" icon={Activity}>
                        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                            {usage_logs.map((log) => (
                                <div key={log.id} className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-start gap-4 hover:bg-white/10 transition-all group">
                                    <div className="p-2 rounded-lg bg-slate-900 border border-white/10 text-white/20">
                                        <Zap size={14} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <p className="text-[10px] font-black uppercase tracking-widest truncate">{log.user?.name}</p>
                                            <span className="text-[9px] font-black text-brand-primary italic">-{log.prompt_tokens + log.completion_tokens}T</span>
                                        </div>
                                        <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest mt-1">
                                            {new Date(log.created_at).toLocaleTimeString()} • {(log.prompt_tokens + log.completion_tokens) > 1000 ? 'High Intensity' : 'Standard'}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SettingGroup>
                </div>
            </main>
        </div>
    );
};

export default AIControl;
