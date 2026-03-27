import { Link, Head, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { PublicNavbar } from '@/Components/Layout/PublicNavbar';
import { PublicFooter } from '@/Components/Layout/PublicFooter';
import { cn } from '@/Utils/cn';
import { Sparkles, Check, ChevronRight, HelpCircle } from 'lucide-react';

const PricingCard = ({ title, price, subtitle, features, isPro, isAgency, delay }) => {
    const { t } = useTranslation();
    return (
    <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay, duration: 0.5 }}
        viewport={{ once: true }}
        className={cn(
            "relative flex flex-col p-10 rounded-[48px] border transition-all duration-500",
            isPro 
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent shadow-2xl scale-105 z-10" 
                : "bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-100 dark:border-white/5 shadow-sm"
        )}
    >
        {isPro && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-brand-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-glow whitespace-nowrap">
                {t('home.pricing.mostPopular')}
            </div>
        )}

        <div className="mb-10 text-center">
            <h3 className="text-xl font-black uppercase tracking-[0.2em] mb-4 opacity-80">{title}</h3>
            <div className="flex items-baseline justify-center gap-1 mb-2">
                <span className="text-6xl font-black tracking-tighter">${price}</span>
                <span className="text-sm font-bold opacity-60">/mo</span>
            </div>
            <p className="text-xs font-bold opacity-50">{subtitle}</p>
        </div>

        <ul className="flex-1 space-y-5 mb-12">
            {features.map((f, i) => (
                <li key={i} className="flex items-center gap-4 text-sm font-bold">
                    <div className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center shrink-0",
                        isPro ? "bg-brand-primary/20 text-brand-primary" : "bg-emerald-500/10 text-emerald-500"
                    )}>
                        <Check size={14} strokeWidth={3} />
                    </div>
                    <span className="opacity-90 leading-tight">{f}</span>
                </li>
            ))}
        </ul>

        <Link 
            href={route('register')}
            className={cn(
            "w-full py-5 rounded-[24px] text-xs font-black uppercase tracking-[0.2em] transition-all active:scale-95 flex items-center justify-center gap-3 border shadow-2xl",
            isPro 
                ? "bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 text-white shadow-indigo-500/30 hover:shadow-indigo-500/50 border-white/20" 
                : "bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white border-transparent hover:border-slate-200 dark:hover:border-white/10 shadow-black/5"
        )}>
            {t('common.getStarted')}
            <ChevronRight size={16} className="group-hover:translate-x-1" />
        </Link>
    </motion.div>
    );
};

const Pricing = () => {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-indigo-500 selection:text-white overflow-x-hidden">
            <Head title={t('pricing.title') || 'Pricing - Civio'} />
            <PublicNavbar />
            
            <main className="pt-28 lg:pt-36 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-24 lg:mb-32 max-w-5xl mx-auto px-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 px-6 py-2.5 bg-brand-primary/10 rounded-full mb-12 border border-brand-primary/20"
            >
              <Sparkles className="text-brand-primary" size={16} />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary">
                {t('pricing.heroTag')}
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl lg:text-[110px] font-black text-slate-900 dark:text-white tracking-tighter mb-10 leading-[1.05] lg:leading-[0.85] uppercase italic"
            >
              {t('pricing.heroTitle')} <br/> 
              <span className="text-brand-primary">{t('pricing.heroTitleAccent')}</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl lg:text-3xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-3xl mx-auto"
            >
              {t('pricing.heroDesc')}
            </motion.p>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-7xl mx-auto mb-32">
            <PricingCard 
              title={t('pricing.starter.title')}
              price="0"
              subtitle={t('pricing.starter.subtitle')}
              features={[
                '2 Premium Resumes',
                '1 Cover Letter',
                'Basic PDF Downloads',
                'Standard Templates',
                'Essential AI Assistant'
              ]}
              isPro={false}
              delay={0.1}
            />
            <PricingCard 
              title={t('pricing.pro.title')}
              price="12"
              subtitle={t('pricing.pro.subtitle')}
              features={[
                'Unlimited Resumes',
                'Unlimited Cover Letters',
                'AI Content Strategy',
                'Ultra-HD PDF Exports',
                'All Premium Templates',
                'Personal Portfolio Link'
              ]}
              isPro={true}
              delay={0.2}
            />
            <PricingCard 
              title={t('pricing.agency.title')}
              price="49"
              subtitle={t('pricing.agency.subtitle')}
              features={[
                'Multi-user Management',
                'Team Collaboration',
                'Custom Brand Kits',
                'Priority API Access',
                'Dedicated Success Manager',
                'Bulk Document Export'
              ]}
              isPro={false}
              delay={0.3}
            />
          </div>

          {/* FAQ Mini Section */}
          <div className="max-w-4xl mx-auto pt-32 border-t border-slate-200 dark:border-white/5 text-center">
            <div className="inline-flex items-center gap-2 mb-8 text-slate-400">
              <HelpCircle size={20} />
              <h2 className="text-sm font-black uppercase tracking-[0.4em]">{t('pricing.faqTitle')}</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left rtl:text-right">
              <div className="space-y-3">
                <h4 className="text-slate-900 dark:text-white font-black">{t('pricing.faq1Q')}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{t('pricing.faq1A')}</p>
              </div>
              <div className="space-y-3">
                <h4 className="text-slate-900 dark:text-white font-black">{t('pricing.faq2Q')}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{t('pricing.faq2A')}</p>
              </div>
            </div>
          </div>
        </div>
            </main>

            <PublicFooter />
        </div>
    );
};

export default Pricing;
