import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, Head, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { useResumeStore } from '@/Store/useResumeStore';
import { 
    Layout, Sparkles, Star, FileText, CheckCircle2, ArrowRight,
    Search, Filter, Zap, Shield, Clock, Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const getTemplates = (t) => [
    { id: 'modern', name: t('explore.templates.modern.name'), desc: t('explore.templates.modern.desc'), color: 'bg-indigo-500', icon: Layout, category: t('templates.categories.professional') },
    { id: 'arabic-pro', name: t('explore.templates.arabic-pro.name'), desc: t('explore.templates.arabic-pro.desc'), color: 'bg-emerald-500', icon: Sparkles, category: t('templates.categories.regional') },
    { id: 'executive', name: t('explore.templates.executive.name'), desc: t('explore.templates.executive.desc'), color: 'bg-blue-600', icon: Star, category: t('templates.categories.professional') },
    { id: 'minimal', name: t('explore.templates.minimal.name'), desc: t('explore.templates.minimal.desc'), color: 'bg-slate-700', icon: FileText, category: t('templates.categories.simple') },
    { id: 'creative', name: t('explore.templates.creative.name'), desc: t('explore.templates.creative.desc'), color: 'bg-rose-500', icon: Layout, category: t('templates.categories.creative') },
    { id: 'academic', name: t('explore.templates.academic.name'), desc: t('explore.templates.academic.desc'), color: 'bg-amber-500', icon: FileText, category: t('templates.categories.simple') },
    { id: 'tech-startup', name: t('explore.templates.tech-startup.name'), desc: t('explore.templates.tech-startup.desc'), color: 'bg-cyan-500', icon: Zap, category: t('templates.categories.creative') },
    { id: 'legal-eagle', name: t('explore.templates.legal-eagle.name'), desc: t('explore.templates.legal-eagle.desc'), color: 'bg-slate-900', icon: Shield, category: t('templates.categories.professional') },
    { id: 'medical-core', name: t('explore.templates.medical-core.name'), desc: t('explore.templates.medical-core.desc'), color: 'bg-blue-400', icon: Heart, category: t('templates.categories.professional') },
];

const Templates = () => {
    const { t } = useTranslation();
    const { createResume, saveResume } = useResumeStore();
    const [selectedCategory, setSelectedCategory] = useState(t('templates.categories.all'));
    const [searchQuery, setSearchQuery] = useState('');

    const templates = getTemplates(t);
    const categories = [
        t('templates.categories.all'), 
        t('templates.categories.professional'), 
        t('templates.categories.creative'), 
        t('templates.categories.simple'), 
        t('templates.categories.regional')
    ];

    const filteredTemplates = templates.filter(t_entry => 
        (selectedCategory === t('templates.categories.all') || t_entry.category === selectedCategory) &&
        (t_entry.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
         t_entry.desc.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const handleSelectTemplate = async (templateId) => {
        const id = createResume(templateId);
        const success = await saveResume();
        if (success) {
            router.visit(route('resumes.edit', id));
        } else {
            // Error is already set in the store and should be displayed via a toast or alert
            console.error('Failed to create resume on server');
        }
    };

    return (
        <MainLayout title={t('templates.title')}>
            <Head title={t('templates.title')} />
            <div className="max-w-7xl mx-auto">
                <div className="mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-[10px] font-black uppercase tracking-widest rounded-full border border-brand-primary/20">
                                {t('templates.designLibrary')}
                            </span>
                        </div>
                        <h2 className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4 leading-none">
                            {t('templates.subtitle').split(t('templates.perfect'))[0]}
                            <span className="text-brand-primary underline decoration-brand-primary/20 decoration-8 underline-offset-8">{t('templates.perfect')}</span>
                            {t('templates.subtitle').split(t('templates.perfect'))[1]}
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-bold leading-relaxed">
                            {t('templates.description')}
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="relative group w-full sm:w-64">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-primary transition-colors" size={16} />
                            <input 
                                type="text"
                                placeholder={t('templates.search')}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 rounded-[24px] text-xs font-bold outline-none focus:border-brand-primary transition-all shadow-sm"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-4 no-scrollbar">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                                selectedCategory === cat 
                                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xl scale-105' 
                                : 'bg-white dark:bg-white/5 text-slate-500 hover:text-slate-900 dark:hover:text-white border border-slate-100 dark:border-white/5'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-32">
                    <AnimatePresence mode="popLayout">
                        {filteredTemplates.map((templ, idx) => (
                            <motion.div
                                key={templ.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                transition={{ duration: 0.4, delay: idx * 0.05 }}
                                className="group relative"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/20 to-violet-500/20 rounded-[40px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                
                                <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-[40px] p-8 overflow-hidden flex flex-col h-full hover:border-brand-primary/30 transition-all duration-500 shadow-sm hover:shadow-2xl">
                                    <div className="flex items-start justify-between mb-10">
                                        <div className={`w-16 h-16 rounded-[24px] ${templ.color} flex items-center justify-center text-white shadow-xl group-hover:rotate-6 transition-transform duration-500`}>
                                            <templ.icon size={32} />
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <span className="text-[10px] font-black text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full mb-2">
                                                {templ.category}
                                            </span>
                                            <div className="flex gap-1 text-slate-200 dark:text-slate-700">
                                                <Star size={10} fill="currentColor" />
                                                <Star size={10} fill="currentColor" />
                                                <Star size={10} fill="currentColor" />
                                                <Star size={10} fill="currentColor" />
                                                <Star size={10} fill="currentColor" />
                                            </div>
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-2">{templ.name}</h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mb-8 leading-relaxed">
                                        {templ.desc}
                                    </p>

                                    <div className="mt-auto pt-6 flex items-center justify-between border-t border-slate-50 dark:border-white/5">
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-1.5 text-slate-400">
                                                <Clock size={12} />
                                                <span className="text-[9px] font-black uppercase tracking-widest">5 min</span>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => handleSelectTemplate(templ.id)}
                                            className="px-6 py-3.5 bg-brand-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:brightness-110 shadow-lg shadow-brand-primary/20 transition-all active:scale-95"
                                        >
                                            {t('templates.useTemplate')}
                                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </MainLayout>
    );
};

export default Templates;
