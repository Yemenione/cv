import { Link } from '@inertiajs/react';
import { Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import React from 'react';

export const PublicFooter = () => {
    const { t, i18n } = useTranslation();

    const changeLanguage = (langCode, dir) => {
        i18n.changeLanguage(langCode);
        document.documentElement.dir = dir;
    };

    return (
        <footer className="pt-16 pb-10 px-6 relative overflow-hidden bg-[#020202]">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
            
            <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-8">
                <div className="space-y-3">
                    <div className="flex items-center gap-2 justify-center">
                        <div className="w-7 h-7 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-brand-primary">
                            <Sparkles size={14} fill="currentColor" />
                        </div>
                        <span className="text-sm font-black text-white italic uppercase tracking-[0.2em] shrink-0">CIVIO</span>
                    </div>
                    <p className="text-[7px] font-black text-white/50 uppercase tracking-[0.5em] max-w-xs leading-loose">
                        {t('common.footer.tagline')}
                    </p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-[7px] font-black uppercase tracking-[0.6em] text-white/50">
                    <Link href="/features" className="hover:text-white transition-colors">{t('common.features')}</Link>
                    <Link href="/explore" className="hover:text-white transition-colors">{t('common.explore')}</Link>
                    <Link href="/pricing" className="hover:text-white transition-colors">{t('common.pricing')}</Link>
                    <Link href="/privacy" className="hover:text-white transition-colors">{t('common.privacy')}</Link>
                    <Link href="/terms" className="hover:text-white transition-colors">{t('common.terms')}</Link>
                </div>

                <div className="flex gap-2">
                    {['en', 'ar', 'fr'].map((code) => (
                        <button 
                            key={code}
                            onClick={() => changeLanguage(code, code === 'ar' ? 'rtl' : 'ltr')}
                            className={`text-[7px] font-black w-7 h-7 rounded-md transition-all uppercase border ${i18n.language === code ? 'border-brand-primary bg-brand-primary text-white' : 'border-white/10 text-white/40 hover:border-white/20 hover:text-white'}`}
                        >
                            {code}
                        </button>
                    ))}
                </div>

                <div className="pt-8 border-t border-white/5 w-full flex flex-col md:flex-row items-center justify-between gap-4 opacity-40">
                    <div className="text-[7px] font-black uppercase tracking-[0.6em]">
                        {t('common.footer.rights')}
                    </div>
                    <div className="flex gap-4">
                        <div className="w-2 h-2 bg-white rounded-full opacity-5" />
                        <div className="w-2 h-2 bg-white rounded-full opacity-5" />
                        <div className="w-2 h-2 bg-white rounded-full opacity-5" />
                    </div>
                </div>
            </div>
        </footer>
    );
};
