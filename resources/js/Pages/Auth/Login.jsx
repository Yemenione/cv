import React, { useState, useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Code, Globe, Loader2, AlertCircle } from 'lucide-react';

export default function Login({ status, canResetPassword }) {
    const { t } = useTranslation();
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
            <Head title={t('auth.login.title')} />
            
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="sm:mx-auto sm:w-full sm:max-w-md px-6 text-left rtl:text-right"
            >
                <div className="flex justify-center mb-8">
                    <Link href="/">
                        <div className="w-16 h-16 bg-brand-primary rounded-2xl flex items-center justify-center shadow-xl shadow-brand-primary/20 rotate-12">
                            <span className="text-white text-3xl font-black italic">C</span>
                        </div>
                    </Link>
                </div>
                <h2 className="text-center text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tighter uppercase mb-4">
                    {t('auth.login.title')}
                </h2>
                <p className="text-center text-sm text-slate-500 dark:text-slate-400 font-medium">
                    {t('auth.login.subtitle')}{' '}
                    <Link href={route('register')} className="text-brand-primary font-black hover:underline underline-offset-4">
                        {t('auth.login.signupLink')}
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
                    {status && (
                        <div className="mb-8 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-600 font-bold">
                            {status}
                        </div>
                    )}

                    {(errors.email || errors.password) && (
                        <motion.div 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="mb-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-start gap-3"
                        >
                            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                            <div className="text-sm text-red-500 font-bold">
                                {errors.email || errors.password}
                            </div>
                        </motion.div>
                    )}

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3 ml-1">
                                {t('auth.login.emailLabel')}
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
                            <div className="flex items-center justify-between mb-3 ml-1">
                                <label className="block text-xs font-black uppercase tracking-widest text-slate-400">
                                    {t('auth.login.passwordLabel')}
                                </label>
                                {canResetPassword && (
                                    <Link href={route('password.request')} className="text-[10px] font-black uppercase tracking-widest text-brand-primary hover:opacity-70">
                                        {t('auth.login.forgotPassword')}
                                    </Link>
                                )}
                            </div>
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

                        <div className="flex items-center">
                            <input
                                id="remember-me"
                                type="checkbox"
                                name="remember"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-slate-300 rounded cursor-pointer"
                            />
                            <label htmlFor="remember-me" className="ml-2 block text-xs font-black uppercase tracking-widest text-slate-400 cursor-pointer">
                                {t('auth.login.rememberMe')}
                            </label>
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
                                    {t('auth.login.submit')}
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
                                    {t('auth.login.orContinueWith')}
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
