import React, { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Code, Globe, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Register() {
    const { t } = useTranslation();
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
            <Head title={t('auth.signup.title')} />

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="sm:mx-auto sm:w-full sm:max-w-md px-6 text-left rtl:text-right"
            >
                <div className="flex justify-center mb-8">
                    <Link href="/">
                        <div className="w-16 h-16 bg-brand-primary rounded-2xl flex items-center justify-center shadow-xl shadow-brand-primary/20 -rotate-12">
                            <span className="text-white text-3xl font-black italic">C</span>
                        </div>
                    </Link>
                </div>
                <h2 className="text-center text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tighter uppercase mb-4">
                    {t('auth.signup.title')}
                </h2>
                <p className="text-center text-sm text-slate-500 dark:text-slate-400 font-medium">
                    {t('auth.signup.subtitle')}{' '}
                    <Link href={route('login')} className="text-brand-primary font-black hover:underline underline-offset-4">
                        {t('auth.signup.loginLink')}
                    </Link>
                </p>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4"
            >
                <div className="bg-white dark:bg-slate-900 py-10 px-8 shadow-2xl border border-slate-100 dark:border-white/5 rounded-[40px]">
                    {Object.keys(errors).length > 0 && (
                        <motion.div 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="mb-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-start gap-3"
                        >
                            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                            <div className="text-sm text-red-500 font-bold">
                                {Object.values(errors)[0]}
                            </div>
                        </motion.div>
                    )}

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3 ml-1">
                                {t('auth.signup.nameLabel')}
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
                                </div>
                                <input
                                    type="text"
                                    required
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="block w-full pl-12 pr-4 py-4 border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 rounded-2xl focus:ring-4 focus:ring-brand-primary/10 focus:border-brand-primary outline-none transition-all dark:text-white font-bold"
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3 ml-1">
                                {t('auth.signup.emailLabel')}
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
                                </div>
                                <input
                                    type="email"
                                    required
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="block w-full pl-12 pr-4 py-4 border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 rounded-2xl focus:ring-4 focus:ring-brand-primary/10 focus:border-brand-primary outline-none transition-all dark:text-white font-bold"
                                    placeholder="name@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3 ml-1">
                                {t('auth.signup.passwordLabel')}
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="block w-full pl-12 pr-4 py-4 border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 rounded-2xl focus:ring-4 focus:ring-brand-primary/10 focus:border-brand-primary outline-none transition-all dark:text-white font-bold"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3 ml-1">
                                {t('auth.signup.confirmPasswordLabel')}
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={data.password_confirmation}
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    className="block w-full pl-12 pr-4 py-4 border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 rounded-2xl focus:ring-4 focus:ring-brand-primary/10 focus:border-brand-primary outline-none transition-all dark:text-white font-bold"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="space-y-4 pt-4">
                            <div className="flex items-start gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                                <span>{t('auth.signup.passwordTip')}</span>
                            </div>
                            <div className="flex items-center">
                                <input
                                    id="terms"
                                    type="checkbox"
                                    required
                                    className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-slate-300 rounded cursor-pointer"
                                />
                                <label htmlFor="terms" className="ml-3 block text-[10px] font-black uppercase tracking-widest text-slate-400 cursor-pointer">
                                    {t('auth.signup.termsText')} <Link href="/terms" className="text-brand-primary hover:underline">{t('auth.signup.termsLink')}</Link> {t('auth.signup.and')} <Link href="/privacy" className="text-brand-primary hover:underline">{t('auth.signup.privacyLink')}</Link>
                                </label>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full flex justify-center items-center py-5 px-4 bg-brand-primary text-white text-xs font-black uppercase tracking-widest rounded-2xl shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                        >
                            {processing ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    {t('auth.signup.submit')}
                                    <ArrowRight className="ml-2 w-4 h-4 rtl:rotate-180" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-10">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-100 dark:border-white/5" />
                            </div>
                            <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
                                <span className="px-4 bg-white dark:bg-slate-900 text-slate-400">
                                    {t('auth.signup.orContinueWith')}
                                </span>
                            </div>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <button 
                                type="button"
                                className="flex items-center justify-center px-4 py-4 border border-slate-200 dark:border-white/10 rounded-2xl bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors shadow-sm"
                            >
                                <Globe className="w-5 h-5 text-slate-600 dark:text-slate-300 mr-3" />
                                <span className="text-xs font-black uppercase tracking-widest text-slate-700 dark:text-slate-200">Google</span>
                            </button>
                            <button 
                                type="button"
                                className="flex items-center justify-center px-4 py-4 border border-slate-200 dark:border-white/10 rounded-2xl bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors shadow-sm"
                            >
                                <Code className="w-5 h-5 text-slate-600 dark:text-slate-300 mr-3" />
                                <span className="text-xs font-black uppercase tracking-widest text-slate-700 dark:text-slate-200">GitHub</span>
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
