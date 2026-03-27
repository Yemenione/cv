import { useState } from 'react';
import { Link, Head, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { PublicNavbar } from '@/Components/Layout/PublicNavbar';
import { PublicFooter } from '@/Components/Layout/PublicFooter';
import { 
    Layout, Sparkles, Star, FileText, ArrowRight,
    Search, Clock, Zap, Target, Rocket, Shield, Heart
} from 'lucide-react';
import { cn } from '@/Utils/cn';

const templates = [
    { id: 'modern', name: 'Modern Pro', desc: 'Sleek & Professional Design', color: 'bg-indigo-500', icon: Layout, category: 'Professional' },
    { id: 'executive', name: 'Executive Corporate', desc: 'Standard High-Level Style', color: 'bg-blue-600', icon: Star, category: 'Professional' },
    { id: 'creative', name: 'Creative Vision', desc: 'Bold & Impactful Grid', color: 'bg-rose-500', icon: Layout, category: 'Creative' },
    { id: 'arabic-pro', name: 'Arabic Pro', desc: 'RTL Optimized & Elegant', color: 'bg-emerald-500', icon: Sparkles, category: 'Regional' },
    { id: 'minimal', name: 'Minimalist Clean', desc: 'Simple & Effective', color: 'bg-slate-700', icon: FileText, category: 'Simple' },
    { id: 'academic', name: 'Academic Scholar', desc: 'Full Detail Focus', color: 'bg-amber-500', icon: FileText, category: 'Simple' },
    { id: 'tech-startup', name: 'Tech Pioneer', desc: 'Modern & Agile Aesthetic', color: 'bg-cyan-500', icon: Zap, category: 'Creative' },
    { id: 'legal-eagle', name: 'Legal Standard', desc: 'Formal & Trustworthy', color: 'bg-slate-900', icon: Shield, category: 'Professional' },
    { id: 'medical-core', name: 'Medical Professional', desc: 'Clean & Structured', color: 'bg-blue-400', icon: Heart, category: 'Professional' },
];

const services = [
    { title: 'AI Content Generation', desc: 'Perfect descriptions in seconds.', icon: Zap },
    { title: 'ATS Optimization', desc: 'Pass every automated screening.', icon: Target },
    { title: 'Resume Review', desc: 'Expert feedback on your story.', icon: Rocket },
];

const Explore = () => {
    const { t } = useTranslation();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('Templates');

    const filteredTemplates = templates.map(temp => ({
        ...temp,
        name: t(`explore.templates.${temp.id}.name`),
        desc: t(`explore.templates.${temp.id}.desc`)
    })).filter(t => 
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        t.desc.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-indigo-500 selection:text-white">
            <Head title={t('explore.title') || 'Explore Templates - Civio'} />
            <PublicNavbar />
            
            <main className="pt-28 lg:pt-36 pb-32 px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="max-w-5xl mb-24 lg:mb-32 text-center mx-auto">
                        <motion.h1 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl lg:text-[110px] font-black leading-[1.05] lg:leading-[0.85] text-slate-900 dark:text-white tracking-tighter mb-10 uppercase italic"
                        >
                            {t('explore.heroTitle')} <br/> <span className="text-brand-primary">{t('explore.heroTitleAccent')}</span>
                        </motion.h1>
                        <p className="text-xl lg:text-3xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-3xl mx-auto mb-20">{t('explore.heroDesc')}</p>

                        {/* Search Bar - Large & Centered */}
                        <div className="relative group max-w-4xl mx-auto">
                            <Search className="absolute left-10 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-primary transition-colors" size={32} />
                            <input 
                                type="text"
                                placeholder={t('explore.searchPlaceholder')}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-24 pr-12 py-10 bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-[48px] text-2xl font-black outline-none focus:ring-8 focus:ring-brand-primary/5 transition-all shadow-premium italic"
                            />
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-4 mb-16 border-b border-slate-200 dark:border-white/5 pb-6">
                        {['Templates', 'Services'].map(tab => (
                            <button 
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={cn(
                                    "px-10 py-4 rounded-[24px] text-[10px] font-black uppercase tracking-widest transition-all",
                                    activeTab === tab 
                                        ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-2xl scale-105" 
                                        : "text-slate-400 hover:text-slate-600 dark:hover:text-white"
                                )}
                            >
                                {t(`explore.tabs.${tab.toLowerCase()}`)}
                            </button>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        {activeTab === 'Templates' ? (
                            <motion.div 
                                key="templates"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
                            >
                                {filteredTemplates.map((templ, idx) => (
                                    <div key={templ.id} className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-[40px] lg:rounded-[48px] p-8 lg:p-10 hover:shadow-2xl transition-all duration-500 text-left rtl:text-right h-full flex flex-col">
                                        <div className={`w-16 h-16 rounded-[24px] ${templ.color} flex items-center justify-center text-white mb-8 lg:mb-10 shadow-lg group-hover:scale-105 group-hover:rotate-3 transition-transform shrink-0`}>
                                            <templ.icon size={32} />
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4 tracking-tight uppercase leading-none">{templ.name}</h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-8 lg:mb-10 flex-1">{templ.desc}</p>
                                        <Link 
                                            href={route('register')}
                                            className="w-full py-5 px-8 bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl lg:rounded-[24px] flex items-center justify-between group-hover:bg-gradient-to-r group-hover:from-brand-primary group-hover:to-indigo-600 group-hover:text-white transition-all shadow-xl shadow-brand-primary/5 hover:shadow-brand-primary/20 border border-transparent group-hover:border-white/20"
                                        >
                                            {t('explore.getStarted')}
                                            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                                        </Link>
                                    </div>
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="services"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="grid grid-cols-1 md:grid-cols-3 gap-10"
                            >
                                {services.map((service, idx) => (
                                    <div key={idx} className="p-12 glass-premium rounded-[48px] shadow-2xl text-center flex flex-col items-center">
                                        <div className="w-20 h-20 bg-brand-primary/10 rounded-[32px] flex items-center justify-center text-brand-primary mb-8 shadow-inner">
                                            <service.icon size={40} />
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4 uppercase leading-none">{t(`explore.services.${idx}.title`)}</h3>
                                        <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{t(`explore.services.${idx}.desc`)}</p>
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </main>

            <PublicFooter />
        </div>
    );
};

export default Explore;
