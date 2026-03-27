import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { PublicNavbar } from '@/Components/Layout/PublicNavbar';
import { PublicFooter } from '@/Components/Layout/PublicFooter';
import { FileText, Scale, CheckCircle } from 'lucide-react';

const Terms = () => {
    const { t } = useTranslation();
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-indigo-500 selection:text-white overflow-x-hidden">
            <Head title={t('terms.title') || 'Terms of Service - Civio'} />
            <PublicNavbar />
            
            <main className="pt-40 pb-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-20"
                    >
                        <div className="w-20 h-20 bg-brand-primary/10 rounded-[32px] flex items-center justify-center text-brand-primary mx-auto mb-8">
                            <Scale size={40} />
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-6">{t('terms.title')}</h1>
                        <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">{t('terms.subtitle')}</p>
                    </motion.div>

                    <div className="space-y-12 glass-premium p-10 lg:p-16 rounded-[48px] border border-white/50 dark:border-white/10 shadow-2xl">
                        <section className="space-y-4">
                            <div className="flex items-center gap-3 text-brand-primary mb-2">
                                <CheckCircle size={20} />
                                <h2 className="text-xl font-black uppercase tracking-widest mt-1">{t('terms.sections.0.title')}</h2>
                            </div>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">{t('terms.sections.0.content')}</p>
                        </section>

                        <section className="space-y-4">
                            <div className="flex items-center gap-3 text-brand-primary mb-2">
                                <FileText size={20} />
                                <h2 className="text-xl font-black uppercase tracking-widest mt-1">{t('terms.sections.1.title')}</h2>
                            </div>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">{t('terms.sections.1.content')}</p>
                        </section>

                        <section className="space-y-4 pt-8 border-t border-slate-100 dark:border-white/5">
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest text-center">{t('terms.lastUpdated')}</p>
                        </section>
                    </div>
                </div>
            </main>

            <PublicFooter />
        </div>
    );
};

export default Terms;
