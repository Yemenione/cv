import { Link, router } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Globe, ChevronDown, Menu, X as CloseX } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/Utils/cn';
import React from 'react';

export const PublicNavbar = () => {
    const { t, i18n } = useTranslation();
    const [isLangOpen, setIsLangOpen] = React.useState(false);
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    const languages = [
        { code: 'en', label: 'English', flag: '🇺🇸', dir: 'ltr' },
        { code: 'ar', label: 'العربية', flag: '🇸🇦', dir: 'rtl' },
        { code: 'fr', label: 'Français', flag: '🇫🇷', dir: 'ltr' }
    ];

    const currentLang = languages.find(l => l.code === i18n.language) || languages[0];

    const changeLanguage = (lang) => {
        i18n.changeLanguage(lang.code);
        document.documentElement.dir = lang.dir;
        setIsLangOpen(false);
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-8">
            <div className="max-w-7xl mx-auto flex items-center justify-between glass-dark rounded-full px-8 py-3 border border-white/5 shadow-2xl">
                <Link href="/" className="flex items-center gap-3 group shrink-0">
                    <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-brand-primary group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shrink-0">
                        <Sparkles size={18} fill="currentColor" />
                    </div>
                    <span className="text-lg font-black text-white italic uppercase tracking-[0.1em] shrink-0">CIVIO</span>
                </Link>
                
                <div className="hidden lg:flex items-center gap-8 text-[8px] font-black uppercase tracking-[0.5em] text-white/30">
                    <Link href="/features" className="hover:text-white transition-colors">{t('common.features')}</Link>
                    <Link href="/explore" className="hover:text-white transition-colors">{t('common.explore')}</Link>
                    <Link href="/pricing" className="hover:text-white transition-colors">{t('common.pricing')}</Link>
                </div>

                <div className="flex items-center gap-6">
                    {/* Language Switcher */}
                    <div className="relative">
                        <button 
                            onClick={() => setIsLangOpen(!isLangOpen)}
                            className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-white/5 transition-colors text-[8px] font-black uppercase tracking-[0.3em] text-white/70 hover:text-white transition-colors"
                        >
                            <Globe size={14} className="text-brand-primary shrink-0" />
                            <span className="hidden sm:inline uppercase">{currentLang.code}</span>
                        </button>

                        <AnimatePresence>
                            {isLangOpen && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 15, scale: 0.95, filter: 'blur(10px)' }}
                                    animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                                    exit={{ opacity: 0, y: 15, scale: 0.95, filter: 'blur(10px)' }}
                                    className="absolute top-full right-0 mt-4 w-44 glass-dark overflow-hidden rounded-[24px] border border-white/10 shadow-2xl z-[60] p-2"
                                >
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.code}
                                            onClick={() => changeLanguage(lang)}
                                            className={cn(
                                                "w-full px-3 py-2.5 text-left text-[8px] font-black uppercase tracking-[0.3em] transition-all rounded-[12px] flex items-center justify-between group",
                                                i18n.language === lang.code 
                                                    ? "bg-brand-primary text-white" 
                                                    : "text-white/40 hover:bg-white/5 hover:text-white"
                                            )}
                                        >
                                            <span className="group-hover:translate-x-1 transition-transform">{lang.label}</span>
                                            <span className="text-sm">{lang.flag}</span>
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="h-4 w-px bg-white/10 hidden md:block" />

                    <Link 
                        href={route('login')} 
                        className="hidden sm:block text-[8px] font-black uppercase tracking-[0.5em] text-white/70 hover:text-white transition-colors"
                    >
                        {t('common.signIn')}
                    </Link>
                    <Link 
                        href={route('register')}
                        className="px-6 py-2.5 bg-white text-slate-950 text-[8px] font-black uppercase tracking-[0.5em] rounded-full hover:scale-105 active:scale-95 transition-all flex items-center justify-center shadow-lg shadow-white/5"
                    >
                        {t('common.getStarted')}
                    </Link>

                    <button 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="lg:hidden p-2 text-white/60 hover:bg-white/5 rounded-xl transition-all"
                    >
                        {isMenuOpen ? <CloseX size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className="lg:hidden mt-4 mx-auto max-w-7xl glass-dark rounded-[32px] border border-white/10 shadow-2xl overflow-hidden p-8 flex flex-col gap-6 text-[10px] font-black uppercase tracking-[0.4em] text-white/80"
                    >
                        <Link href="/features" className="hover:text-white transition-all" onClick={() => setIsMenuOpen(false)}>{t('common.features')}</Link>
                        <Link href="/explore" className="hover:text-white transition-all" onClick={() => setIsMenuOpen(false)}>{t('common.explore')}</Link>
                        <Link href="/pricing" className="hover:text-white transition-all" onClick={() => setIsMenuOpen(false)}>{t('common.pricing')}</Link>
                        <div className="h-px bg-white/5" />
                        <Link href={route('login')} className="hover:text-white transition-all" onClick={() => setIsMenuOpen(false)}>{t('common.signIn')}</Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
