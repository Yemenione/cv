import React from 'react';
import { useTranslation } from 'react-i18next';
import { Head, usePage, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { 
    Zap, Check, CreditCard, Clock, Receipt, 
    ArrowUpRight, Sparkles, Shield, Info, ExternalLink 
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useResumeStore } from '@/Store/useResumeStore';
import axios from 'axios';
import { useState } from 'react';

const PlanFeature = ({ text }) => (
    <div className="flex items-center gap-3">
        <div className="w-5 h-5 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
            <Check size={12} strokeWidth={3} />
        </div>
        <span className="text-sm font-bold text-slate-600 dark:text-slate-400">{text}</span>
    </div>
);

const Subscription = ({ payments = [], plans = [], currentPlan = null, aiUsageCount = 0 }) => {
    const { t } = useTranslation();
    const { auth } = usePage().props;
    const { resumes } = useResumeStore();
    const user = auth.user;
    const [loading, setLoading] = useState(false);

    const handleUpgrade = async (planId) => {
        if (!planId) return;
        setLoading(true);
        try {
            const response = await axios.post(route('payments.checkout'), { plan_id: planId });
            if (response.data.url) {
                window.location.href = response.data.url;
            }
        } catch (error) {
            console.error('Checkout error:', error);
            alert('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const isPro = user.plan?.toUpperCase() === 'PRO' || (currentPlan && currentPlan.slug === 'pro');

    return (
        <MainLayout title={t('layout.subscription')}>
            <Head title={t('layout.subscription')} />
            
            <div className="max-w-5xl mx-auto space-y-8 pb-20">
                
                {/* --- Main HERO Card --- */}
                <div className={`relative overflow-hidden rounded-[48px] p-10 shadow-2xl transition-all border ${
                    isPro 
                    ? 'bg-slate-900 border-white/5 text-white' 
                    : 'bg-white border-slate-200 text-slate-900'
                }`}>
                    {/* Decorative Background */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px] pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-[80px] pointer-events-none" />

                    <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center">
                        <div className="flex-1 space-y-6">
                            <div className="flex items-center gap-4">
                                <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                                    isPro
                                    ? 'bg-brand-primary/20 text-brand-primary border-brand-primary/30'
                                    : 'bg-slate-100 text-slate-500 border-slate-200'
                                }`}>
                                    {currentPlan?.name || user.plan || t('subscription.free')} {t('subscription.planSuffix')}
                                </div>
                                {isPro && (
                                    <div className="flex items-center gap-1.5 text-brand-primary animate-pulse">
                                        <Shield size={14} fill="currentColor" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">{t('subscription.securedStatus')}</span>
                                    </div>
                                )}
                            </div>

                            <h1 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter leading-tight">
                                {isPro ? t('subscription.activePremiumTitle') : t('subscription.unlockProTitle')}
                            </h1>

                            <p className={`text-lg font-bold leading-relaxed max-w-xl ${isPro ? 'text-slate-400' : 'text-slate-500'}`}>
                                {isPro 
                                    ? t('subscription.activePremiumDesc') 
                                    : t('subscription.unlockProDesc')}
                            </p>

                            <div className="flex flex-wrap gap-x-8 gap-y-4 pt-4">
                                <PlanFeature text={t('subscription.features.unlimitedCvs')} />
                                <PlanFeature text={t('subscription.features.aiContent')} />
                                <PlanFeature text={t('subscription.features.pdfExport')} />
                                <PlanFeature text={t('subscription.features.prioritySupport')} />
                            </div>
                        </div>

                        <div className="w-full lg:w-auto min-w-[320px]">
                            <div className={`p-8 rounded-[40px] border shadow-2xl flex flex-col items-center text-center space-y-6 ${
                                isPro ? 'bg-white/5 border-white/10' : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10'
                            }`}>
                                {isPro ? (
                                    <>
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('subscription.remainingPeriod')}</p>
                                            <p className="text-6xl font-black text-brand-primary">{user.days_premium || 0}{t('subscription.daysSuffix')}</p>
                                            <p className="text-xs font-bold text-slate-500">{t('subscription.daysLeft')}</p>
                                        </div>
                                        <div className="w-full h-px bg-white/10" />
                                        <button 
                                            onClick={() => router.get(route('pricing'))}
                                            className="w-full py-4 bg-brand-primary text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:brightness-110 shadow-lg shadow-brand-primary/20 transition-all active:scale-95"
                                        >
                                            {t('subscription.renewPlan')}
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <div className="w-20 h-20 rounded-3xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-2">
                                            <Zap size={40} fill="currentColor" />
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-sm font-black text-slate-900 uppercase">{t('subscription.startJourney')}</p>
                                            <p className="text-xs text-slate-500 font-bold px-4">{t('subscription.upgradePromo')}</p>
                                        </div>
                                        <button 
                                            onClick={() => handleUpgrade(plans.find(p => p.slug === 'pro')?.id)}
                                            disabled={loading}
                                            className="w-full py-4 bg-brand-primary text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:brightness-110 shadow-lg shadow-brand-primary/20 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
                                        >
                                            {loading ? t('subscription.processing') : t('subscription.upgradeNow')} <ArrowUpRight size={16} />
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- Grid: Details & History --- */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Usage Statistics */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 rounded-[40px] p-8 space-y-6 shadow-sm">
                            <div className="flex items-center gap-3 mb-2">
                                <Sparkles className="text-brand-primary" size={20} />
                                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{t('subscription.usage.title')}</h3>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-wider">
                                        <span className="text-slate-500">{t('subscription.usage.activeResumes')}</span>
                                        <span className="text-slate-900 dark:text-white">
                                            {isPro ? `${resumes.length} / ${t('common.unlimited')}` : `${resumes.length} / 10`}
                                        </span>
                                    </div>
                                    <div className="w-full h-1.5 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                        <div 
                                            className="h-full bg-brand-primary transition-all duration-1000" 
                                            style={{ width: `${Math.min((resumes.length / (isPro ? 100 : 10)) * 100, 100)}%` }} 
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-wider">
                                        <span className="text-slate-500">{t('subscription.usage.aiAssistancy')}</span>
                                        <span className="text-slate-900 dark:text-white">
                                            {aiUsageCount} {t('subscription.usage.requests')}
                                        </span>
                                    </div>
                                    <div className="w-full h-1.5 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-indigo-500" style={{ width: `${Math.min((aiUsageCount / 500) * 100, 100)}%` }} />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-wider">
                                        <span className="text-slate-500">{t('subscription.usage.profileAccess')}</span>
                                        <span className="text-slate-900 dark:text-white">{user.profile_views || 0} {t('subscription.usage.views')}</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-emerald-500" style={{ width: '20%' }} />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-slate-100 dark:border-white/5">
                                <div className="flex items-start gap-3 p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10">
                                    <Info size={16} className="text-indigo-500 mt-0.5 shrink-0" />
                                    <p className="text-[10px] font-bold text-slate-500 leading-relaxed">
                                        {t('subscription.usage.usageNote')}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Billing History */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 rounded-[40px] shadow-sm overflow-hidden">
                            <div className="p-8 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Receipt className="text-brand-primary" size={20} />
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{t('subscription.billing.title')}</h3>
                                </div>
                                {payments.length > 0 && (
                                    <button className="text-[10px] font-black uppercase tracking-widest text-brand-primary hover:underline transition-all">{t('subscription.billing.downloadAll')}</button>
                                )}
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-slate-50/50 dark:bg-white/5">
                                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">{t('subscription.billing.transactionId')}</th>
                                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">{t('subscription.billing.date')}</th>
                                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">{t('subscription.billing.amount')}</th>
                                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">{t('subscription.billing.status')}</th>
                                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                                        {payments.length > 0 ? (
                                            payments.map((inv) => (
                                                <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                                                    <td className="px-8 py-5 text-sm font-black text-slate-900 dark:text-white uppercase tracking-tighter">{inv.transaction_id || `#TRANS-${inv.id}`}</td>
                                                    <td className="px-8 py-5 text-sm font-bold text-slate-500">{new Date(inv.created_at).toLocaleDateString()}</td>
                                                    <td className="px-8 py-5 text-sm font-black text-slate-900 dark:text-white tracking-widest">{inv.amount} {inv.currency || 'USD'}</td>
                                                    <td className="px-8 py-5">
                                                        <span className={`px-3 py-1 text-[9px] font-black uppercase tracking-widest rounded-full border ${
                                                            inv.status === 'success' || inv.status === 'paid'
                                                            ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                                                            : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                                                        }`}>
                                                            {inv.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-8 py-5 text-right font-black">
                                                        <button className="p-2 text-slate-400 hover:text-brand-primary transition-all group-hover:scale-110">
                                                            <ExternalLink size={16} />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="5" className="px-8 py-10 text-center text-slate-400 font-bold text-xs uppercase tracking-widest">
                                                    {t('subscription.billing.noTransactions')}
                                                </td>
                                            </tr>
                                        )
                                        }
                                    </tbody>
                                </table>
                            </div>

                            <div className="p-8 bg-slate-50/50 dark:bg-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center text-slate-400 shadow-sm">
                                        <CreditCard size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-tight">{t('subscription.billing.activeMethod')}</p>
                                        <p className="text-[10px] font-bold text-slate-500">{t('subscription.billing.managedByProvider')}</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => router.get(route('pricing'))}
                                    className="px-6 py-3 bg-brand-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:brightness-110 shadow-lg shadow-brand-primary/20 transition-all"
                                >
                                    {t('subscription.billing.viewPlans')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- Help / FAQ Section --- */}
                <div className="p-10 bg-brand-primary/5 rounded-[48px] border border-brand-primary/10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="space-y-4">
                        <h4 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">{t('subscription.help.title')}</h4>
                        <p className="text-sm font-medium text-slate-500 max-w-lg leading-relaxed">
                            {t('subscription.help.desc', { 
                                status: isPro ? t('subscription.help.premium') : t('subscription.help.standard'), 
                                priority: isPro ? t('subscription.help.priority') : t('subscription.help.normal') 
                            })}
                        </p>
                    </div>
                </div>

            </div>
        </MainLayout>
    );
};

export default Subscription;
