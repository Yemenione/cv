import { Link, Head } from '@inertiajs/react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, FileText, Zap, Shield, ChevronRight, Layout, Brain, Target, Star, ArrowRight, MousePointer2, Layers, Cpu, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/Utils/cn';
import { useRef } from 'react';

import { PublicNavbar } from '@/Components/Layout/PublicNavbar';
import { PublicFooter } from '@/Components/Layout/PublicFooter';

const BentoCard = ({ title, desc, icon: Icon, className, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.8, ease: "circOut" }}
        viewport={{ once: true }}
        className={cn(
            "relative group overflow-hidden glass-card rounded-2xl p-8 lg:p-10 border-t-4 border-brand-primary/20 shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:shadow-brand-primary/10 transition-all active:scale-[0.98]",
            className
        )}
    >
        {/* File Folder Tab Aesthetic */}
        <div className="absolute top-0 left-8 w-24 h-1 bg-brand-primary/40 rounded-full" />
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 blur-[60px] group-hover:bg-brand-primary/20 transition-all duration-700" />
        <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
                <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-brand-primary mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                    <Icon size={24} />
                </div>
                <h3 className="text-lg lg:text-xl font-black text-white italic uppercase tracking-[0.2em] mb-4">{title}</h3>
                <p className="text-slate-100 text-xs font-bold leading-relaxed max-w-xs">{desc}</p>
            </div>
            <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center gap-2 text-[10px] font-black text-brand-primary tracking-widest uppercase">
                Explore Logic <ChevronRight size={14} />
            </div>
        </div>
    </motion.div>
);

const TemplatePreview = ({ name, delay = 0 }) => {
    const isArchitect = name.includes('Architect');
    const isNeural = name.includes('Neural');
    const isCorporate = name.includes('Corporate');

    return (
        <div
            className="relative min-h-[500px] bg-slate-900 border border-white/10 rounded-2xl overflow-hidden group shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] flex flex-col hover:border-brand-primary/30 transition-colors"
        >
            {/* Paper Stack Effect */}
            <div className="absolute inset-0 bg-white/5 -rotate-1 translate-y-1 translate-x-1 rounded-2xl -z-10" />
            <div className="absolute inset-0 bg-white/5 rotate-1 -translate-y-1 -translate-x-1 rounded-2xl -z-10" />
            <div className={cn(
                "absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 blur-[80px] pointer-events-none",
                isArchitect ? "bg-blue-500/10" : isNeural ? "bg-purple-500/10" : "bg-emerald-500/10"
            )} />
            
            <div className="p-6 flex-1 flex flex-col items-center">
                <div className="w-full h-full bg-white rounded-2xl shadow-2xl p-5 overflow-hidden flex flex-col text-slate-950">
                    {isArchitect && (
                        <div className="flex h-full gap-4 text-[5px] leading-tight font-bold">
                            <div className="w-1/3 bg-slate-50 rounded-lg p-3 space-y-4 border-r border-slate-100">
                                <div className="w-10 h-10 rounded-full bg-slate-200 mx-auto flex items-center justify-center text-[8px]">👤</div>
                                <div className="space-y-1 text-center">
                                    <p className="uppercase tracking-tighter">JORDAN M.</p>
                                    <p className="text-brand-primary opacity-60">Architect</p>
                                </div>
                                <div className="pt-4 space-y-2">
                                     <p className="text-slate-400 border-b border-slate-200 pb-1 uppercase">Skills</p>
                                     <div className="flex flex-wrap gap-1">
                                        {['CAD', 'BIM', '3D'].map(s => <span key={s} className="px-1 bg-slate-200 rounded-sm">{s}</span>)}
                                     </div>
                                </div>
                            </div>
                            <div className="flex-1 space-y-4 pt-2">
                                <div className="border-b border-slate-100 pb-2">
                                    <p className="text-[7px] font-black uppercase text-slate-900">Experience</p>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        { t: 'Senior Architect', c: 'Foster + Partners' },
                                        { t: 'Design Lead', c: 'Zaha Hadid' }
                                    ].map((exp, i) => (
                                        <div key={i} className="space-y-1">
                                            <div className="flex justify-between items-center">
                                                <p className="font-black text-slate-800">{exp.t}</p>
                                                <p className="text-slate-300">202{3-i}</p>
                                            </div>
                                            <p className="text-brand-primary/80">{exp.c}</p>
                                            <p className="text-slate-400 font-medium">Spearheading sustainable urban ecosystems and parametric modeling at scale.</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {isNeural && (
                        <div className="flex flex-col h-full items-center text-center space-y-5 pt-4 text-[5px] font-bold">
                            <div className="w-14 h-14 rounded-2xl bg-slate-950 flex flex-col items-center justify-center text-white p-2">
                                <Brain size={16} className="text-brand-primary mb-1" />
                                <p className="text-[4px] font-black tracking-widest">NEURAL</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-lg font-black tracking-tighter text-slate-900">SARAH CHEN</p>
                                <p className="text-brand-primary tracking-[0.2em] font-black">AI ETHICS ARCHITECT</p>
                            </div>
                            <div className="grid grid-cols-2 gap-3 w-full pt-4">
                                {[
                                    { l: 'Ethics', v: '98%' },
                                    { l: 'Neural', v: '95%' },
                                    { l: 'PyTorch', v: '92%' },
                                    { l: 'LLMs', v: '99%' }
                                ].map((s, i) => (
                                    <div key={i} className="p-2 bg-slate-50 rounded-xl flex flex-col items-start gap-1 border border-slate-100">
                                        <div className="flex justify-between w-full uppercase">
                                            <span>{s.l}</span>
                                            <span className="text-brand-primary">{s.v}</span>
                                        </div>
                                        <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                                            <div className="h-full bg-brand-primary/40" style={{ width: s.v }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="w-full h-20 bg-slate-900 rounded-xl flex flex-col justify-center px-6 space-y-2 text-white/90">
                                <p className="text-left font-black tracking-widest text-brand-primary uppercase">Core Mission</p>
                                <p className="text-left opacity-80 leading-relaxed italic">"Engineering reliable neural frameworks for the autonomous era."</p>
                            </div>
                        </div>
                    )}

                    {isCorporate && (
                        <div className="flex flex-col h-full space-y-5 text-[5px] font-bold">
                            <div className="h-14 bg-slate-900 rounded-xl flex items-center px-5 justify-between text-white">
                                <div className="space-y-0.5">
                                    <p className="text-[10px] font-black italic tracking-tighter">MARCUS VOGUE</p>
                                    <p className="text-white/40 tracking-widest uppercase">Global Strategy Director</p>
                                </div>
                                <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center font-black text-xs text-white shadow-lg">MV</div>
                            </div>
                            <div className="flex-1 space-y-5">
                                <section className="space-y-3">
                                    <p className="text-slate-300 border-b border-slate-100 pb-1 uppercase tracking-widest">Professional Trajectory</p>
                                    {[
                                        { r: 'Managing Director', o: 'Goldman Sachs' },
                                        { r: 'VP Operations', o: 'BlackRock' }
                                    ].map((j, i) => (
                                        <div key={i} className="w-full p-3 bg-slate-50 rounded-xl border border-slate-100 flex gap-3">
                                            <div className="w-10 h-10 bg-slate-200/50 rounded-lg flex items-center justify-center text-[10px]">🏢</div>
                                            <div className="flex-1 space-y-1">
                                                <p className="text-slate-900 font-black uppercase">{j.r}</p>
                                                <p className="text-brand-primary/60">{j.o}</p>
                                                <p className="text-slate-400 font-medium">Orchestrating multi-billion dollar liquidities across EMEA markets.</p>
                                            </div>
                                        </div>
                                    ))}
                                </section>
                                <div className="flex gap-2 justify-center pt-2">
                                    {['LFX', 'ISO', 'NYSE', 'SEC', 'FCA'].map(t => (
                                        <span key={t} className="px-1.5 py-0.5 rounded-sm bg-slate-950 text-white flex items-center justify-center">{t}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="p-6 bg-slate-950/90 backdrop-blur-xl border-t border-white/5">
                <h4 className="text-xl font-black italic uppercase text-white mb-2">{name}</h4>
                <div className="flex items-center gap-4 text-[9px] font-black text-brand-primary tracking-[0.4em] uppercase">
                    Neural Optimized <ArrowRight size={10} />
                </div>
            </div>
        </div>
    );
};

const Home = () => {
    const { t } = useTranslation();
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <div className="min-h-screen relative mesh-gradient text-white selection:bg-brand-primary selection:text-white">
            <Head title={t('home.title') || 'Civio - Engineering Your Professional Future'} />
            <PublicNavbar />

            {/* Hero Section */}
            <section ref={heroRef} className="relative pt-24 lg:pt-32 pb-20 px-6 overflow-hidden flex flex-col items-center justify-center text-center">
                <motion.div style={{ opacity }} className="relative z-10">
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 backdrop-blur-3xl rounded-full border border-white/10 shadow-glow mb-12"
                    >
                        <Sparkles className="text-brand-primary" size={14} />
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/90">{t('home.revolution')}</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter uppercase italic mb-10">
                        {t('home.heroTitle')}<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">{t('home.heroTitleAccent')}</span><br />
                        <span className="text-shadow-glow">{t('home.heroTitleSub')}</span>
                    </h1>

                    <p className="text-lg lg:text-xl text-slate-100 max-w-3xl mx-auto mb-16 font-bold leading-relaxed italic">
                        {t('home.heroDesc')}
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-6 mb-24 child-scale-105 transition-all">
                        <Link 
                            href={route('dashboard')}
                            className="px-12 py-6 bg-white text-slate-950 text-xs font-black rounded-full shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:scale-110 hover:shadow-white/30 transition-all flex items-center justify-center gap-4 group uppercase tracking-[0.4em]"
                        >
                            {t('home.startDesigning')}
                            <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                        </Link>
                        <Link 
                            href={route('explore')}
                            className="px-12 py-6 glass-card bg-white/5 text-white text-xs font-black rounded-full hover:bg-white/10 transition-all uppercase tracking-[0.4em] backdrop-blur-3xl"
                        >
                            {t('home.viewDemo')}
                        </Link>
                    </div>
                </motion.div>

                {/* Main Product Mockup */}
                <motion.div 
                    style={{ y }}
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 1.5, ease: "circOut" }}
                    className="relative w-full max-w-6xl mt-12 aspect-[16/9] glass rounded-3xl border border-white/10 overflow-hidden shadow-[0_50px_100px_-30px_rgba(0,0,0,0.8)]"
                >
                    <div className="absolute inset-0 bg-slate-950 p-6 lg:p-12">
                        <div className="w-full h-full bg-slate-900/50 rounded-[40px] border border-white/5 flex overflow-hidden">
                             {/* Mock Editor Sidebar */}
                             <div className="w-1/4 border-r border-white/5 p-8 flex flex-col justify-between hidden lg:flex">
                                <div className="space-y-10">
                                    <div className="space-y-4">
                                        <div className="text-[8px] font-black text-white/20 uppercase tracking-[0.3em]">Editor Mode</div>
                                        <div className="w-12 h-12 bg-brand-primary/20 border border-brand-primary/40 rounded-xl" />
                                    </div>
                                    <div className="space-y-3">
                                        {[1,2,3,4].map(i => (
                                            <div key={i} className="flex gap-3 items-center">
                                                <div className="w-4 h-4 rounded-md bg-white/5" />
                                                <div className="h-1 w-full bg-white/5 rounded-full" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="h-24 bg-gradient-to-t from-brand-primary/10 to-transparent rounded-2xl border border-white/5" />
                             </div>
                             
                             {/* Mock Paper Preview */}
                             <div className="flex-1 p-8 lg:p-16 flex flex-col items-center bg-black/40 backdrop-blur-3xl overflow-y-auto custom-scrollbar">
                                <Link 
                                    href={route('register')}
                                    className="w-full max-w-2xl bg-white rounded-lg shadow-2xl relative overflow-hidden p-10 lg:p-16 text-slate-900 group/cv transition-transform"
                                >
                                    {/* CV Header */}
                                    {/* Real Header */}
                                    <div className="flex justify-between items-start mb-14 border-b-2 border-slate-100 pb-10">
                                        <div className="space-y-4 text-left">
                                            <h1 className="text-5xl font-black tracking-tighter uppercase italic text-slate-950 leading-none">
                                                YOUR <span className="text-brand-primary">NAME</span>
                                            </h1>
                                            <div className="flex items-center gap-4">
                                                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-900 bg-slate-100 px-3 py-1 rounded-full">Principal Product Architect</p>
                                                <div className="flex gap-2">
                                                    <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                                                    <span className="text-[8px] font-black uppercase text-emerald-600 tracking-widest">Available for hire</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right space-y-2 text-slate-600 font-bold text-[9px] uppercase tracking-[0.3em]">
                                            <p className="flex items-center justify-end gap-2 text-slate-950"><Globe size={10} className="text-brand-primary" /> San Francisco, CA</p>
                                            <p>alex@civio.ai</p>
                                            <p>linkedin.com/in/arivera</p>
                                            <p className="pt-2 text-[8px] opacity-40 font-black">Ref: 9128-CX-00</p>
                                        </div>
                                    </div>

                                    {/* Real Body Grid */}
                                    <div className="flex gap-16 text-left">
                                        {/* Main Content */}
                                        <div className="flex-[2] space-y-12">
                                            <section className="space-y-6">
                                                <div className="flex items-center gap-4">
                                                    <h2 className="text-[11px] font-black uppercase tracking-[0.6em] text-brand-primary">Professional Narrative</h2>
                                                    <div className="flex-1 h-px bg-slate-100" />
                                                </div>
                                                <p className="text-sm font-bold text-slate-700 leading-relaxed italic">
                                                    "A high-stakes Product Architect specializing in the convergence of neural computational frameworks and human-centric design systems. Orchestrating digital transformations that have collectively scaled over $4.2B in market value across EMEA and North American tech corridors."
                                                </p>
                                            </section>

                                            <section className="space-y-8">
                                                <div className="flex items-center gap-4">
                                                    <h2 className="text-[11px] font-black uppercase tracking-[0.6em] text-slate-400">Strategic Trajectory</h2>
                                                    <div className="flex-1 h-px bg-slate-50" />
                                                </div>
                                                <div className="space-y-10 pl-4 border-l-2 border-slate-50">
                                                    {[
                                                        { r: 'Principal Design Lead', c: 'Global SaaS Platform', d: '2021 — PRESENT', s: 'Architected the industry-standard high-performance engine for issue-tracking, reducing global input latency by 44%.' },
                                                        { r: 'Systems Architect', c: 'Elite Tech Solutions', d: '2018 — 2021', s: 'Spearheaded human-interface guidelines for visionOS and the spatial computing ecosystem, defining the next decade of UX.' }
                                                    ].map((exp, i) => (
                                                        <div key={i} className="relative group/exp">
                                                            <div className="absolute -left-[18px] top-1.5 w-3 h-3 rounded-full bg-white border-2 border-brand-primary group-hover/exp:scale-150 transition-transform" />
                                                            <div className="flex justify-between items-baseline mb-2">
                                                                <h3 className="text-base font-black text-slate-950 uppercase tracking-tighter">{exp.r}</h3>
                                                                <span className="text-[9px] font-black text-brand-primary tracking-widest">{exp.d}</span>
                                                            </div>
                                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{exp.c}</p>
                                                            <p className="text-[11px] font-bold text-slate-600 leading-relaxed max-w-xl">{exp.s}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </section>
                                        </div>

                                        {/* Side Info */}
                                        <div className="flex-1 space-y-12">
                                            <section className="space-y-6">
                                                <h2 className="text-[11px] font-black uppercase tracking-[0.6em] text-slate-400">Neural Core</h2>
                                                <div className="flex flex-wrap gap-2">
                                                    {['Product Strategy', 'Neural Nets', 'B2B SaaS', 'Spatial UX', 'Logic', 'GTM'].map(s => (
                                                        <span key={s} className="px-3 py-1.5 bg-slate-950 text-white rounded-lg text-[8px] font-black uppercase tracking-widest shadow-lg">
                                                            {s}
                                                        </span>
                                                    ))}
                                                </div>
                                            </section>

                                            <section className="space-y-6">
                                                <h2 className="text-[11px] font-black uppercase tracking-[0.6em] text-slate-400">Education</h2>
                                                <div className="space-y-4">
                                                    <div>
                                                        <p className="text-[10px] font-black text-slate-900 uppercase">Computer Science (AI Focus)</p>
                                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest pt-1">Stanford University</p>
                                                    </div>
                                                </div>
                                            </section>

                                            <section className="space-y-6">
                                                <h2 className="text-[11px] font-black uppercase tracking-[0.6em] text-slate-400">Quantifiable Wins</h2>
                                                <div className="space-y-4">
                                                    {[
                                                        { l: 'Adoption', v: '+420%' },
                                                        { l: 'Retention', v: '98%' },
                                                        { l: 'Efficiency', v: '14.2ms' }
                                                    ].map(w => (
                                                        <div key={w.l} className="flex justify-between items-center border-b border-slate-50 pb-2">
                                                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{w.l}</span>
                                                            <span className="text-[11px] font-black text-brand-primary uppercase">{w.v}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </section>
                                        </div>
                                    </div>

                                    {/* AI Insight Overlay */}
                                    <div className="absolute inset-x-12 top-1/2 -translate-y-1/2 bg-brand-primary/5 border border-brand-primary/20 backdrop-blur-xl rounded-2xl p-8 lg:p-12 opacity-0 group-hover/cv:opacity-100 transition-all duration-700 flex items-center gap-8 shadow-2xl">
                                        <div className="w-20 h-20 rounded-3xl bg-brand-primary/10 flex items-center justify-center text-brand-primary border border-brand-primary/20">
                                             <Brain size={44} />
                                        </div>
                                        <div className="text-left">
                                            <p className="text-xs font-black uppercase tracking-[0.4em] text-brand-primary mb-3">AI Synergy Active</p>
                                            <p className="text-sm font-bold text-slate-900 leading-relaxed italic">"Optimizing tone and ATS keywords for industry-leading standards. Synergy score increased by 42%."</p>
                                        </div>
                                    </div>

                                    <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand-primary/5 rounded-full blur-[100px]" />
                                </Link>
                             </div>
                        </div>
                    </div>
                    {/* Mockup Floating Elements */}
                    <motion.div 
                        animate={{ y: [0, -20, 0] }}
                        transition={{ repeat: Infinity, duration: 4 }}
                        className="absolute top-1/4 right-10 lg:right-32 glass rounded-3xl p-6 border-glow z-20"
                    >
                        <div className="flex items-center gap-4">
                            <Brain size={32} className="text-brand-primary" />
                            <div>
                                <p className="text-[8px] font-black uppercase text-white/50 mb-1">Neural Engine</p>
                                <p className="text-xs font-black uppercase tracking-widest">Optimizing...</p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </section>

            {/* Bento Grid Features */}
            <section id="features" className="py-20 lg:py-32 px-6 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="max-w-3xl mb-32">
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="inline-flex items-center gap-3 px-4 py-1.5 bg-brand-primary/10 rounded-full border border-brand-primary/20 mb-10"
                        >
                            <Cpu size={14} className="text-brand-primary" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em]">{t('home.engineered')}</span>
                        </motion.div>
                        <h2 className="text-5xl lg:text-7xl font-black leading-[0.85] tracking-tighter uppercase italic mb-10">
                            {t('home.results')}
                        </h2>
                        <p className="text-xl text-slate-100 font-bold max-w-2xl leading-relaxed italic">
                            {t('home.detailDesc')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[400px]">
                        <BentoCard 
                            title={t('home.features.ai.title')}
                            desc={t('home.features.ai.desc')}
                            icon={Brain}
                            className="md:col-span-8"
                            delay={0.1}
                        />
                        <BentoCard 
                            title="Velocity"
                            desc="Real-time rendering and instant export for the high-speed professional."
                            icon={Zap}
                            className="md:col-span-4"
                            delay={0.2}
                        />
                        <BentoCard 
                            title={t('home.features.standards.title')}
                            desc={t('home.features.standards.desc')}
                            icon={Shield}
                            className="md:col-span-4"
                            delay={0.3}
                        />
                        <BentoCard 
                            title="Global Presence"
                            desc="Deploy your career narrative across every time zone with specialized multilingual frameworks."
                            icon={Globe}
                            className="md:col-span-8"
                            delay={0.4}
                        />
                    </div>
                </div>
            </section>

            {/* Elite Collection Showcase */}
            <section className="py-20 lg:py-32 relative overflow-hidden bg-slate-950">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-[150%] bg-brand-primary/5 rounded-full blur-[200px] pointer-events-none" />
                <div className="max-w-6xl mx-auto px-6 relative z-10">
                    <div className="text-center mb-32">
                        <h2 className="text-5xl lg:text-7xl font-black italic uppercase tracking-tighter leading-none mb-10">
                             {t('home.templatesChoice.title')}
                        </h2>
                        <div className="inline-flex items-center gap-4 px-6 py-2.5 bg-white/5 rounded-full border border-white/10 uppercase font-black text-[10px] tracking-[0.6em]">
                            {t('home.templatesChoice.subtitle')}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        <TemplatePreview name="Architect Elite" delay={0.1} />
                        <TemplatePreview name="Neural Flux" delay={0.2} />
                        <TemplatePreview name="Corporate Axiom" delay={0.3} />
                    </div>
                    
                    <div className="mt-32 text-center">
                        <Link 
                            href={route('templates')}
                            className="inline-flex items-center gap-4 text-xs font-black uppercase tracking-[0.6em] text-white hover:text-brand-primary transition-colors border-b border-white/10 pb-2"
                        >
                            {t('home.templatesChoice.viewAll')} <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Process Section - How it Works */}
            <section className="py-20 lg:py-32 px-6 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-20">
                        {[
                            { step: '01', title: 'Initialize', desc: 'Choose your blueprint from the elite collection.' },
                            { step: '02', title: 'Synthesize', desc: 'Neural AI amplifies your professional narrative.' },
                            { step: '03', title: 'Architect', desc: 'Precise design refinements at the atomic level.' },
                            { step: '04', title: 'Deploy', desc: 'Export and dominate in high-stakes environments.' }
                        ].map((m, i) => (
                            <motion.div 
                                key={m.step}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.2 }}
                                viewport={{ once: true }}
                                className="relative lg:pt-20 border-t border-white/10"
                            >
                                <span className="absolute top-0 left-0 text-6xl font-black text-white/5 -translate-y-1/2 select-none italic">{m.step}</span>
                                <h4 className="text-3xl font-black uppercase italic mb-6 text-white tracking-tighter">{m.title}</h4>
                                <p className="text-slate-200 font-bold opacity-100">{m.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Neural AI Innovation (Deep Dive) */}
            <section className="py-20 lg:py-32 px-6 relative bg-slate-900 overflow-hidden">
                 <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
                    <motion.div 
                        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 10 }}
                        className="w-40 h-40 bg-brand-primary/20 blur-[80px] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    />
                    <div className="w-24 h-24 bg-brand-primary/10 rounded-[32px] flex items-center justify-center text-brand-primary mb-16 relative z-10 border-glow">
                        <Brain size={48} />
                    </div>
                    <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9] italic mb-10 relative z-10">
                        {t('home.aiInnovation.title')}<br />
                        <span className="text-brand-primary">{t('home.aiInnovation.subtitle')}</span>
                    </h2>
                    <p className="max-w-3xl text-lg lg:text-xl text-slate-300 font-bold opacity-100 leading-relaxed mb-24 relative z-10">
                        {t('home.aiInnovation.desc')}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 w-full relative z-10">
                        {[
                            { icon: Target, title: t('home.aiInnovation.featureATS'), desc: t('home.aiInnovation.featureATSDesc') },
                            { icon: Sparkles, title: t('home.aiInnovation.featureKeywords'), desc: t('home.aiInnovation.featureKeywordsDesc') },
                            { icon: Star, title: t('home.aiInnovation.featureTone'), desc: t('home.aiInnovation.featureToneDesc') }
                        ].map((f, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <div className="w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center text-brand-primary mb-10 border border-white/10">
                                    <f.icon size={28} />
                                </div>
                                <h4 className="text-lg font-black uppercase italic mb-4 tracking-[0.2em]">{f.title}</h4>
                                <p className="text-[10px] font-bold opacity-80 text-white uppercase leading-relaxed tracking-[0.3em]">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                 </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-20 lg:py-32 px-6 relative bg-slate-950 overflow-hidden">
                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="text-center mb-48">
                        <h2 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter leading-none italic mb-10">
                             {t('home.pricing.subtitle')}
                        </h2>
                        <div className="inline-flex items-center gap-4 px-6 py-2.5 bg-brand-primary/10 rounded-full border border-brand-primary/20 uppercase font-black text-[10px] tracking-[0.6em] text-brand-primary">
                            {t('home.pricing.title')}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 items-stretch max-w-7xl mx-auto">
                        {[
                            { plan: t('home.pricing.starter.plan'), price: "0", features: t('home.pricing.starter.features', { returnObjects: true }), delay: 0.1 },
                            { plan: t('home.pricing.pro.plan'), price: "12", features: t('home.pricing.pro.features', { returnObjects: true }), recommended: true, delay: 0.2 },
                            { plan: t('home.pricing.agency.plan'), price: "49", features: t('home.pricing.agency.features', { returnObjects: true }), delay: 0.3 }
                        ].map((p, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: p.delay, duration: 0.8 }}
                                viewport={{ once: true }}
                                className={cn(
                                    "p-8 lg:p-12 rounded-3xl border transition-all duration-700 relative flex flex-col h-full",
                                    p.recommended 
                                        ? "bg-white text-slate-950 border-transparent shadow-[0_30px_60px_-15px_rgba(255,255,255,0.2)] scale-105 z-10" 
                                        : "bg-white/5 border-white/5 backdrop-blur-3xl hover:border-white/20"
                                )}
                            >
                                {p.recommended && (
                                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-10 py-3 bg-brand-primary text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-full shadow-glow z-20">
                                        {t('home.pricing.mostPopular')}
                                    </div>
                                )}
                                <div className="mb-16">
                                    <h3 className="text-xs font-black uppercase tracking-[0.4em] mb-8 opacity-40 italic">{p.plan}</h3>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-8xl font-black tracking-tighter tracking-[-0.05em]">${p.price}</span>
                                        <span className="text-sm font-black opacity-30">{t('home.pricing.perMonth')}</span>
                                    </div>
                                </div>
                                <div className="space-y-6 mb-20 flex-1">
                                    {p.features.map((f, idx) => (
                                        <div key={idx} className="flex items-center gap-6">
                                            <div className={cn("w-6 h-6 rounded-full flex items-center justify-center shrink-0", p.recommended ? "bg-slate-900/10" : "bg-white/10")}>
                                                <Zap size={10} className={p.recommended ? "text-slate-900" : "text-brand-primary"} fill="currentColor" />
                                            </div>
                                            <span className="text-sm font-black uppercase tracking-widest leading-none">{f}</span>
                                        </div>
                                    ))}
                                </div>
                                    <Link 
                                        href={route('subscription')}
                                        className={cn(
                                        "w-full py-6 rounded-full font-black uppercase tracking-[0.4em] text-[10px] transition-all active:scale-95 text-center",
                                        p.recommended 
                                            ? "bg-slate-950 text-white hover:opacity-90 shadow-2xl" 
                                            : "bg-brand-primary text-white hover:bg-brand-primary/90"
                                    )}>
                                        {t('subscription.upgradeNow')}
                                    </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-24 lg:py-48 px-6 relative overflow-hidden flex flex-col items-center justify-center text-center">
                <div className="absolute w-full h-full pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary/20 rounded-full blur-[200px]" />
                </div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <h2 className="text-6xl lg:text-8xl font-black italic uppercase tracking-tighter leading-[0.9] mb-12">
                        {t('home.ctaFinal.title')}
                    </h2>
                    <p className="text-xl lg:text-3xl text-slate-400 font-semibold mb-20 max-w-4xl mx-auto leading-relaxed">
                        {t('home.ctaFinal.subtitle')}
                    </p>
                    <Link 
                        href={route('register')}
                        className="px-16 py-8 bg-white text-slate-950 text-xl font-black rounded-full shadow-[0_0_60px_rgba(255,255,255,0.2)] hover:scale-110 hover:shadow-white transition-all flex items-center justify-center gap-8 group mx-auto w-full max-w-xl uppercase tracking-[0.5em]"
                    >
                        {t('home.ctaFinal.button')}
                        <ArrowRight size={32} className="group-hover:translate-x-3 transition-transform" />
                    </Link>
                </div>
            </section>

            <PublicFooter />
        </div>
    );
};

export default Home;
