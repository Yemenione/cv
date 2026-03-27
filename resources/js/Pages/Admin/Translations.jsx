import React, { useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import { 
    Languages, 
    ArrowLeft, 
    Search, 
    Save, 
    Globe, 
    RefreshCcw,
    CheckCircle2,
    AlertTriangle,
    Edit3
} from 'lucide-react';

const Translations = ({ translations }) => {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    const filtered = translations.filter(t => 
        (t.key.toLowerCase().includes(search.toLowerCase()) || 
         t.en.toLowerCase().includes(search.toLowerCase()) || 
         t.ar.toLowerCase().includes(search.toLowerCase())) &&
        (filter === 'all' || t.group === filter)
    );

    const groups = ['all', ...new Set(translations.map(t => t.group))];

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans">
            <Head title="Terminal — Global Lexicon" />
            
            <header className="px-8 py-6 border-b border-white/5 bg-slate-950/50 backdrop-blur-xl flex justify-between items-center sticky top-0 z-50">
                <div className="flex items-center gap-6">
                    <Link href={route('admin.dashboard')} className="text-white/40 hover:text-white"><ArrowLeft size={20} /></Link>
                    <div className="flex items-center gap-3">
                        <Globe className="text-brand-primary" size={24} />
                        <div>
                            <h1 className="text-xl font-black uppercase italic tracking-tighter leading-none">Global Lexicon</h1>
                            <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.4em] mt-1">Multi-Language Orchestration Suite</p>
                        </div>
                    </div>
                </div>
                <div className="flex gap-4">
                    <button className="px-6 py-2.5 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2">
                        <RefreshCcw size={14} /> Re-Sync
                    </button>
                </div>
            </header>

            <main className="p-8 max-w-[1600px] mx-auto space-y-8">
                {/* Search & Filters */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                        <input 
                            type="text" 
                            placeholder="Locate translation vector..." 
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold placeholder:text-white/10 focus:border-brand-primary outline-none transition-all"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                        {groups.map(g => (
                            <button 
                                key={g}
                                onClick={() => setFilter(g)}
                                className={`px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all whitespace-nowrap ${filter === g ? 'bg-brand-primary text-slate-950 border-brand-primary' : 'bg-white/5 border-white/5 text-white/40 hover:border-white/20'}`}
                            >
                                {g}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Translation Grid */}
                <div className="space-y-4">
                    {filtered.map(item => (
                        <TranslationRow key={item.id} translation={item} />
                    ))}
                    {filtered.length === 0 && (
                        <div className="p-20 text-center rounded-[3rem] border border-dashed border-white/10">
                            <AlertTriangle className="mx-auto text-white/10 mb-4" size={32} />
                            <p className="text-[10px] font-black uppercase text-white/20 tracking-widest">No matching vectors found in current subspace</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

const TranslationRow = ({ translation }) => {
    const { data, setData, post, processing, recentlySuccessful } = useForm({
        id: translation.id,
        en: translation.en,
        ar: translation.ar
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.translations.update'), {
            preserveScroll: true
        });
    };

    return (
        <form onSubmit={submit} className="p-8 rounded-[2.5rem] bg-white/5 border border-white/5 hover:border-white/10 transition-all flex flex-col lg:flex-row gap-8 items-start">
            <div className="w-full lg:w-1/4">
                <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded-md bg-white/10 text-[8px] font-black uppercase text-white/40 tracking-widest italic">{translation.group}</span>
                    <h3 className="text-[10px] font-black uppercase tracking-tighter text-white/80">{translation.key}</h3>
                </div>
                <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest leading-relaxed">Neural Key ID: {translation.id}</p>
            </div>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                <div className="space-y-2">
                    <label className="text-[8px] font-black uppercase text-white/20 tracking-[0.2em] ml-2 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> English Prime
                    </label>
                    <textarea 
                        value={data.en}
                        onChange={e => setData('en', e.target.value)}
                        className="w-full bg-slate-950 border border-white/5 rounded-2xl p-4 text-xs font-bold leading-relaxed focus:border-brand-primary outline-none transition-all min-h-[80px]"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-[8px] font-black uppercase text-white/20 tracking-[0.2em] ml-2 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Arabic Dynamic
                    </label>
                    <textarea 
                        dir="rtl"
                        value={data.ar}
                        onChange={e => setData('ar', e.target.value)}
                        className="w-full bg-slate-950 border border-white/5 rounded-2xl p-4 text-xs font-bold leading-relaxed focus:border-brand-primary outline-none transition-all min-h-[80px] font-arabic"
                    />
                </div>
            </div>

            <div className="lg:w-32 flex flex-col gap-2 w-full lg:self-stretch justify-center">
                <button 
                    disabled={processing}
                    type="submit"
                    className={`h-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${recentlySuccessful ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-brand-primary text-slate-950 border-brand-primary hover:brightness-110'}`}
                >
                    {recentlySuccessful ? <CheckCircle2 size={16} /> : <>{processing ? '...' : <><Save size={14} /> Sync</>}</>}
                </button>
            </div>
        </form>
    );
};

export default Translations;
