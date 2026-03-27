import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { PublicNavbar } from '@/Components/Layout/PublicNavbar';
import { PublicFooter } from '@/Components/Layout/PublicFooter';
import { Shield, Lock, Eye } from 'lucide-react';

const Privacy = () => {
    const { t } = useTranslation();
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-indigo-500 selection:text-white overflow-x-hidden">
            <Head title={t('privacy.title') || 'Privacy Policy - Civio'} />
            <PublicNavbar />
            
            <main className="pt-32 lg:pt-40 pb-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-20"
                    >
                        <div className="w-20 h-20 bg-emerald-500/10 rounded-[32px] flex items-center justify-center text-emerald-500 mx-auto mb-10">
                            <Shield size={40} />
                        </div>
                        <h1 className="text-5xl lg:text-[110px] font-black text-slate-900 dark:text-white tracking-tighter mb-8 uppercase italic leading-none">{t('privacy.title')}</h1>
                        <p className="text-xl lg:text-3xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">{t('privacy.subtitle')}</p>
                    </motion.div>

                    <div className="space-y-12 glass-premium p-10 lg:p-16 rounded-[48px] border border-white/50 dark:border-white/10 shadow-2xl">
                        <section className="space-y-4">
                            <div className="flex items-center gap-3 text-brand-primary mb-2">
                                <Lock size={20} />
                                <h2 className="text-xl font-black uppercase tracking-widest mt-1">{t('privacy.sections.0.title')}</h2>
                            </div>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">{t('privacy.sections.0.content')}</p>
                        </section>

                        <section className="space-y-4">
                            <div className="flex items-center gap-3 text-brand-primary mb-2">
                                <Eye size={20} />
                                <h2 className="text-xl font-black uppercase tracking-widest mt-1">{t('privacy.sections.1.title')}</h2>
                            </div>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">{t('privacy.sections.1.content')}</p>
                        </section>

                        <section className="space-y-4 pt-8 border-t border-slate-100 dark:border-white/5">
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest text-center">{t('privacy.lastUpdated')}</p>
                        </section>
                    </div>
                </div>
            </main>

            <PublicFooter />
        </div>
    );
};

export default Privacy;
