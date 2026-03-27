import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { PublicNavbar } from '@/Components/Layout/PublicNavbar';
import { PublicFooter } from '@/Components/Layout/PublicFooter';
import { 
    Zap, Shield, Sparkles, Cpu, Globe, Layers, 
    MessageSquare, Search, Smartphone, Layout
} from 'lucide-react';
import { cn } from '@/Utils/cn';

const FeatureBlock = ({ icon: Icon, title, desc, delay, color }) => (
    <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.6 }}
        viewport={{ once: true }}
        className="group relative p-8 lg:p-12 glass-premium rounded-[48px] lg:rounded-[56px] border border-white/50 dark:border-white/10 shadow-2xl overflow-hidden h-full flex flex-col"
    >
        <div className={cn("absolute -top-24 -right-24 w-64 h-64 opacity-5 group-hover:opacity-10 transition-opacity rounded-full", color)} />
        
        <div className={cn("w-16 h-16 lg:w-20 lg:h-20 rounded-[24px] lg:rounded-[32px] flex items-center justify-center text-white mb-8 lg:mb-10 shadow-xl group-hover:scale-105 group-hover:rotate-3 transition-all duration-500 shrink-0", color)}>
            <Icon size={32} className="lg:size-9" />
        </div>
        
        <h3 className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4 lg:mb-6 leading-none">{title}</h3>
        <p className="text-base lg:text-lg text-slate-500 dark:text-slate-400 font-medium leading-relaxed flex-1">{desc}</p>
    </motion.div>
);

const Features = () => {
    const { t } = useTranslation();
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-indigo-500 selection:text-white">
            <Head title={t('features.title') || 'Features - Civio'} />
            <PublicNavbar />
            
            <main className="pt-28 lg:pt-36 pb-32">
                {/* Hero Header */}
                <div className="max-w-7xl mx-auto px-6 mb-24 lg:mb-32 text-center">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-3 px-6 py-2.5 bg-brand-primary/10 rounded-full mb-12 border border-brand-primary/20"
                    >
                        <Sparkles className="text-brand-primary" size={16} />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary">{t('features.heroTag')}</span>
                    </motion.div>
                    
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl lg:text-[110px] font-black text-slate-900 dark:text-white tracking-tighter mb-10 leading-[1.05] lg:leading-[0.85] uppercase italic"
                    >
                        {t('features.heroTitle')} <br/> <span className="text-brand-primary">{t('features.heroTitleAccent')}</span>
                    </motion.h1>
                    
                    <p className="text-xl lg:text-3xl text-slate-500 dark:text-slate-400 font-medium max-w-3xl mx-auto leading-relaxed">
                        {t('features.heroDesc')}
                    </p>
                </div>

                {/* Main Feature Grid */}
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 mb-40">
                    <FeatureBlock 
                        icon={Cpu}
                        title={t('features.item1.title')}
                        desc={t('features.item1.desc')}
                        color="bg-indigo-600"
                        delay={0.1}
                    />
                    <FeatureBlock 
                        icon={Shield}
                        title={t('features.item2.title')}
                        desc={t('features.item2.desc')}
                        color="bg-emerald-600"
                        delay={0.2}
                    />
                    <FeatureBlock 
                        icon={Layout}
                        title={t('features.item3.title')}
                        desc={t('features.item3.desc')}
                        color="bg-rose-600"
                        delay={0.3}
                    />
                    <FeatureBlock 
                        icon={Globe}
                        title={t('features.item4.title')}
                        desc={t('features.item4.desc')}
                        color="bg-blue-600"
                        delay={0.4}
                    />
                </div>

                {/* Technical Showcase */}
                <div className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-40 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-primary/10 blur-[120px] rounded-full translate-x-1/2" />
                    
                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                            <div>
                                <h2 className="text-5xl lg:text-7xl font-black tracking-tighter mb-10 leading-none">
                                    {t('features.realtime.title')} <br/> <span className="text-brand-primary">{t('features.realtime.accent')}</span>
                                </h2>
                                <div className="space-y-8 text-left rtl:text-right">
                                    {[
                                        { t: t('features.realtime.item1.t'), d: t('features.realtime.item1.d') },
                                        { t: t('features.realtime.item2.t'), d: t('features.realtime.item2.d') },
                                        { t: t('features.realtime.item3.t'), d: t('features.realtime.item3.d') },
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex gap-6">
                                            <div className="w-px h-16 bg-brand-primary/30" />
                                            <div>
                                                <h4 className="text-lg font-black uppercase tracking-widest mb-2">{item.t}</h4>
                                                <p className="text-sm opacity-60 font-medium">{item.d}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="relative">
                                <div className="aspect-square bg-white/5 dark:bg-slate-50 shadow-2xl rounded-[64px] border border-white/10 dark:border-slate-200 p-12 flex flex-col justify-center gap-12">
                                    <div className="space-y-4">
                                        <div className="w-1/2 h-4 bg-brand-primary/20 rounded-full" />
                                        <div className="w-full h-4 bg-brand-primary/10 rounded-full" />
                                        <div className="w-3/4 h-4 bg-brand-primary/10 rounded-full" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-8">
                                        <div className="aspect-video bg-gradient-to-br from-brand-primary to-indigo-600 rounded-3xl flex items-center justify-center text-4xl font-black text-white italic shadow-2xl shadow-brand-primary/20 transition-transform hover:scale-105">AI</div>
                                        <div className="aspect-video bg-slate-900 dark:bg-slate-200 rounded-3xl border border-white/10 dark:border-black/5 shadow-xl transition-transform hover:scale-105 flex items-center justify-center">
                                            <Cpu size={32} className="text-slate-700 dark:text-slate-400 opacity-20" />
                                        </div>
                                    </div>
                                    
                                    <motion.div 
                                        animate={{ y: [0, -10, 0] }}
                                        transition={{ duration: 4, repeat: Infinity }}
                                        className="absolute -right-8 top-1/4 p-6 bg-brand-primary rounded-[32px] shadow-glow flex items-center gap-4"
                                    >
                                        <div className="w-10 h-10 bg-white/20 rounded-xl" />
                                        <div className="text-xs font-black uppercase tracking-widest text-white">{t('features.optimizeScore')}</div>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="py-40 px-6 text-center">
                    <h2 className="text-4xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tighter mb-12 leading-tight">
                        {t('features.cta.title')}
                    </h2>
                        <Link 
                            href={route('dashboard')}
                            className="px-12 py-5 bg-gradient-to-r from-brand-primary via-indigo-600 to-violet-600 text-white text-sm font-black rounded-[28px] shadow-2xl shadow-brand-primary/30 hover:shadow-brand-primary/50 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-4 group uppercase tracking-[0.2em] border border-white/20"
                        >
                            {t('features.getCvTitle')}
                            <Sparkles size={18} fill="currentColor" />
                        </Link>
                </div>
            </main>

            <PublicFooter />
        </div>
    );
};

export default Features;
