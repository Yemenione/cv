import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Head, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import Modal from '@/Components/Common/Modal';
import { 
    User, Bell, Shield, LogOut, ChevronRight, Camera, 
    CreditCard, Zap, Globe, Moon, Sun, Trash2, Check, Copy,
    Save, Key, Smartphone, Mail, Info, FileText, Sparkles, Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useResumeStore } from '@/Store/useResumeStore';
import { useConfigStore } from '@/Store/useConfigStore';

const SettingsSection = ({ icon: Icon, title, desc, onClick, danger = false }) => (
    <button 
        onClick={onClick}
        className={`w-full flex items-center justify-between p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 rounded-[32px] hover:bg-slate-50 dark:hover:bg-white/5 transition-all group shadow-sm hover:shadow-md ${danger ? 'hover:border-red-500/30' : 'hover:border-brand-primary/30'}`}
    >
        <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 ${
                danger 
                ? 'bg-red-500/10 text-red-500 group-hover:bg-red-500 group-hover:text-white' 
                : 'bg-slate-100 dark:bg-white/5 text-slate-500 group-hover:bg-brand-primary group-hover:text-white'
            }`}>
                <Icon size={24} />
            </div>
            <div className="text-left rtl:text-right">
                <h3 className={`text-sm font-black uppercase tracking-tight ${danger ? 'text-red-600' : 'text-slate-900 dark:text-white'}`}>{title}</h3>
                <p className="text-xs text-slate-500 font-medium">{desc}</p>
            </div>
        </div>
        <ChevronRight size={20} className={`${danger ? 'text-red-400' : 'text-slate-400'} group-hover:translate-x-1 transition-transform rtl:rotate-180`} />
    </button>
);

const StatCard = ({ label, value, color }) => (
    <div className="flex-1 p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 rounded-3xl shadow-sm text-center">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">{label}</p>
        <p className={`text-2xl font-black ${color}`}>{value}</p>
    </div>
);

const Profile = ({ auth }) => {
    const { t, i18n } = useTranslation();
    const { resumes } = useResumeStore();
    const { theme, setTheme, settings, billing } = useConfigStore();
    
    // User data from Inertia auth prop
    const displayUser = auth.user;

    // Construct Real Stats Object
    const realStats = {
        totalResumes: resumes.length.toString(),
        profileViews: (displayUser.profile_views || 0).toLocaleString(),
        appDownloads: (displayUser.app_downloads || 0).toLocaleString(),
        daysPremium: (displayUser.days_premium || 0).toLocaleString(),
    };
    
    // UI State
    const [copied, setCopied] = useState(false);
    const [activeModal, setActiveModal] = useState(null); // 'personal' | 'notifications' | 'security' | 'billing' | 'edit-profile' | 'avatar'
    
    // Avatar Catalog
    const AVATAR_OPTIONS = [
        'https://api.dicebear.com/7.x/micah/svg?seed=Felix&backgroundColor=b6e3f4',
        'https://api.dicebear.com/7.x/micah/svg?seed=Aneka&backgroundColor=c0aede',
        'https://api.dicebear.com/7.x/micah/svg?seed=Jasper&backgroundColor=ffdfbf',
        'https://api.dicebear.com/7.x/adventurer/svg?seed=Destiny&backgroundColor=b6e3f4',
        'https://api.dicebear.com/7.x/adventurer/svg?seed=Bella&backgroundColor=c0aede',
        'https://api.dicebear.com/7.x/adventurer/svg?seed=Jack&backgroundColor=ffdfbf',
        'https://api.dicebear.com/7.x/lorelei/svg?seed=Jasmine&backgroundColor=b6e3f4',
        'https://api.dicebear.com/7.x/lorelei/svg?seed=Lilly&backgroundColor=c0aede',
        'https://api.dicebear.com/7.x/lorelei/svg?seed=Sasha&backgroundColor=ffdfbf',
        'https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=b6e3f4',
        'https://api.dicebear.com/7.x/notionists/svg?seed=Aneka&backgroundColor=c0aede',
        'https://api.dicebear.com/7.x/notionists/svg?seed=Jasper&backgroundColor=ffdfbf',
    ];
    
    // Form States
    const [personalForm, setPersonalForm] = useState({ 
        name: displayUser.name || '',
        email: displayUser.email || '',
        phone: displayUser.phone || '',
        role: displayUser.role || '',
        bio: displayUser.bio || ''
    });

    const handleShare = () => {
        const url = window.location.origin + '/profile/' + displayUser.id;
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSavePersonal = (e) => {
        e.preventDefault();
        router.patch(route('profile.update'), personalForm, {
            onSuccess: () => setActiveModal(null),
        });
    };

    const handleSelectAvatar = (url) => {
        router.patch(route('profile.update'), { avatar: url }, {
            onSuccess: () => setActiveModal(null),
        });
    };

    const confirmDelete = () => {
        if (window.confirm(t('profile.security.alerts.deleteConfirm'))) {
            router.delete(route('profile.destroy'));
        }
    };

    const handleLogout = () => {
        router.post(route('logout'));
    };

    return (
        <MainLayout title={t('profile.title')}>
            <Head title={t('profile.title')} />
            <div className="max-w-4xl mx-auto py-10 px-4 space-y-12">
                
                {/* ——— Profile Header ——— */}
                <div className="flex flex-col md:flex-row items-center gap-10 bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-slate-100 dark:border-white/5 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                    
                    <div className="relative group cursor-pointer z-10" onClick={() => setActiveModal('avatar')}>
                        <div className="w-40 h-40 rounded-full bg-indigo-500 p-1 shadow-2xl transition-transform group-hover:scale-105 duration-500">
                            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-5xl font-black text-white relative overflow-hidden ring-4 ring-white/10 group-hover:ring-brand-primary/20 transition-all">
                                {displayUser.avatar?.includes('http') ? (
                                    <img src={displayUser.avatar} alt={t('profile.personal.avatars.title')} className="w-full h-full object-cover z-10" />
                                ) : (
                                    <span className="z-10">{displayUser.avatar || displayUser.name?.charAt(0)}</span>
                                )}
                                <div className="absolute inset-0 bg-white/5 hover:bg-white/10 transition-colors z-20" />
                            </div>
                        </div>
                        <button className="absolute bottom-2 right-2 w-12 h-12 bg-white dark:bg-slate-800 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center text-brand-primary shadow-2xl hover:bg-brand-primary hover:text-white transition-all scale-90 group-hover:scale-100 z-30">
                            <Camera size={22} />
                        </button>
                    </div>
                    
                    <div className="flex-1 text-center md:text-left rtl:md:text-right z-10 w-full">
                        <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">{displayUser.name}</h2>
                            <div className="flex self-center md:self-auto px-3 py-1 bg-brand-primary/10 text-brand-primary text-[10px] font-black uppercase tracking-widest rounded-full items-center gap-1.5 border border-brand-primary/20">
                                <Zap size={10} fill="currentColor" />
                                {t('layout.member', { plan: (displayUser.plan?.toUpperCase() === 'PRO' ? t('subscription.pro') : t('subscription.free')) })}
                            </div>
                        </div>
                        <p className="text-slate-500 font-bold mb-6 flex items-center justify-center md:justify-start gap-2">
                            <span>{displayUser.email}</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                            <span>{displayUser.role === 'Admin' ? t('common.admin') : t('common.user')}</span>
                        </p>
                        
                        <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start">
                            <button 
                                onClick={() => setActiveModal('personal')}
                                className="px-6 py-2.5 bg-brand-primary text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:brightness-110 transition-all shadow-lg shadow-brand-primary/20 active:scale-95 text-center"
                            >
                                {t('profile.editProfile')}
                            </button>
                            <button 
                                onClick={handleShare}
                                className="px-6 py-2.5 bg-transparent border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all flex items-center gap-2 font-bold"
                            >
                                {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                {copied ? t('profile.linkCopied') : t('profile.shareProfile')}
                            </button>
                        </div>
                    </div>
                </div>

                {/* ——— Quick Stats ——— */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <StatCard label={t('profile.totalResumes')} value={realStats.totalResumes} color="text-brand-primary" />
                    <StatCard label={t('profile.profileViews')} value={realStats.profileViews} color="text-brand-primary" />
                    <StatCard label={t('profile.appDownloads')} value={realStats.appDownloads} color="text-brand-primary" />
                    <StatCard label={t('profile.daysPremium')} value={realStats.daysPremium} color="text-brand-primary" />
                </div>

                {/* ——— Integrated Subscription HERO ——— */}
                <div className={`p-10 rounded-[48px] border relative overflow-hidden group shadow-2xl transition-all ${
                    displayUser.plan?.toUpperCase() === 'PRO' 
                    ? 'bg-slate-900 border-white/5 text-white' 
                    : 'bg-white border-slate-200 text-slate-900'
                }`}>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px] pointer-events-none" />
                    
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 relative z-10">
                        <div className="space-y-4 max-w-xl">
                            <div className="flex items-center gap-3">
                                <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                                    displayUser.plan?.toUpperCase() === 'PRO'
                                    ? 'bg-brand-primary/20 text-brand-primary border-brand-primary/30'
                                    : 'bg-slate-100 text-slate-500 border-slate-200'
                                }`}>
                                    {displayUser.plan || t('subscription.free')} {t('subscription.planSuffix')}
                                </div>
                                {displayUser.plan?.toUpperCase() === 'PRO' && (
                                    <div className="flex items-center gap-1.5 text-brand-primary animate-pulse">
                                        <Sparkles size={14} fill="currentColor" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">{t('profile.billingDetails.hero.status')}</span>
                                    </div>
                                )}
                            </div>
                            
                            <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter leading-none">
                                {displayUser.plan?.toUpperCase() === 'PRO' ? t('profile.billingDetails.hero.premiumTitle') : t('profile.billingDetails.hero.upgradeTitle')}
                            </h2>
                            
                            <p className={`text-base font-bold leading-relaxed ${displayUser.plan?.toUpperCase() === 'PRO' ? 'text-slate-400' : 'text-slate-500'}`}>
                                {displayUser.plan?.toUpperCase() === 'PRO' 
                                    ? t('profile.billingDetails.hero.premiumDesc') 
                                    : t('profile.billingDetails.hero.upgradeDesc')}
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-brand-primary/20 text-brand-primary flex items-center justify-center shrink-0">
                                        <Check size={14} strokeWidth={3} />
                                    </div>
                                    <span className="text-xs font-black uppercase tracking-tight">{t('profile.billingDetails.usage.resumes')}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-brand-primary/20 text-brand-primary flex items-center justify-center shrink-0">
                                        <Check size={14} strokeWidth={3} />
                                    </div>
                                    <span className="text-xs font-black uppercase tracking-tight">{t('profile.billingDetails.usage.ai')}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-6 min-w-[240px]">
                            {displayUser.plan?.toUpperCase() === 'PRO' ? (
                                <div className="text-center space-y-2">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('profile.billingDetails.hero.remainingPeriod')}</p>
                                    <p className="text-5xl font-black text-brand-primary">{displayUser.days_premium || 0}{t('subscription.daysSuffix')}</p>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{t('profile.billingDetails.hero.accessSuffix')}</p>
                                </div>
                            ) : (
                                <Zap className="text-slate-100 dark:text-white/5" size={120} />
                            )}
                            
                            <button 
                                onClick={() => router.get(route('subscription'))}
                                className={`w-full px-10 py-5 rounded-[24px] font-black text-sm uppercase tracking-widest transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-3 ${
                                    displayUser.plan?.toUpperCase() === 'PRO'
                                    ? 'bg-brand-primary text-white hover:brightness-110 shadow-brand-primary/20'
                                    : 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:bg-brand-primary transition-colors'
                                }`}
                            >
                                <Zap size={18} fill="currentColor" />
                                {displayUser.plan?.toUpperCase() === 'PRO' ? t('profile.billingDetails.hero.manageBtn') : t('profile.billingDetails.hero.viewDetailsBtn')}
                            </button>
                        </div>
                    </div>
                </div>

                {/* ——— Subscription & Settings ——— */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Left Stats Column - Stats are now Integrated! No Sidebar Needed */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 rounded-[40px] space-y-6 shadow-sm">
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{t('profile.appearance')}</p>
                            
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-2xl border border-transparent hover:border-slate-100 dark:hover:border-white/10 transition-all">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-slate-400">
                                            {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
                                        </div>
                                        <span className="text-xs font-black uppercase tracking-tight text-slate-900 dark:text-white">{t('profile.personal.theme.title')}</span>
                                    </div>
                                    <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                                        <button 
                                            onClick={() => setTheme('light')}
                                            className={`p-2 rounded-lg transition-all ${theme === 'light' ? 'bg-white text-brand-primary shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
                                        >
                                            <Sun size={14} />
                                        </button>
                                        <button 
                                            onClick={() => setTheme('dark')}
                                            className={`p-2 rounded-lg transition-all ${theme === 'dark' ? 'bg-brand-primary text-white shadow-md' : 'text-slate-400 hover:text-slate-300'}`}
                                        >
                                            <Moon size={14} />
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-2xl border border-transparent hover:border-slate-100 dark:hover:border-white/10 transition-all">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-slate-400">
                                            <Globe size={18} />
                                        </div>
                                        <span className="text-xs font-black uppercase tracking-tight text-slate-900 dark:text-white">{t('profile.language')}</span>
                                    </div>
                                    <button 
                                        onClick={() => i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar')}
                                        className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-brand-primary rounded-xl transition-all"
                                    >
                                        {i18n.language === 'ar' ? 'EN' : 'AR'}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 bg-brand-primary/5 border border-brand-primary/10 rounded-[40px] space-y-4">
                            <div className="flex items-center gap-3 text-brand-primary">
                                <Info size={18} />
                                <h4 className="text-[10px] font-black uppercase tracking-widest">{t('profile.publicProfile')}</h4>
                            </div>
                            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-relaxed">
                                {t('profile.publicProfileDesc')}
                            </p>
                            <button 
                                onClick={handleShare}
                                className="w-full py-3 bg-white dark:bg-slate-800 border border-brand-primary/20 text-brand-primary text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-brand-primary hover:text-white transition-all shadow-sm"
                            >
                                {copied ? t('profile.linkCopied') : t('profile.shareProfile')}
                            </button>
                        </div>
                    </div>

                    {/* Main Settings List */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="space-y-4">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">{t('profile.personalSettings')}</p>
                            <SettingsSection 
                                icon={User} 
                                title={t('profile.personalDetails')} 
                                desc={t('profile.personalDetailsDesc')} 
                                onClick={() => setActiveModal('personal')}
                            />
                            <SettingsSection 
                                icon={Bell} 
                                title={t('profile.notifications')} 
                                desc={t('profile.notificationsDesc')} 
                                onClick={() => setActiveModal('notifications')}
                            />
                            <SettingsSection 
                                icon={Shield} 
                                title={t('profile.privacy')} 
                                desc={t('profile.privacyDesc')} 
                                onClick={() => setActiveModal('security')}
                            />
                            <SettingsSection 
                                icon={CreditCard} 
                                title={t('profile.billing')} 
                                desc={t('profile.billingDesc')} 
                                onClick={() => setActiveModal('billing')}
                            />
                        </div>

                        <div className="space-y-4 pt-6">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">{t('profile.criticalActions')}</p>
                            <SettingsSection 
                                icon={LogOut} 
                                title={t('profile.signOut')} 
                                desc={t('profile.signOutDesc')} 
                                onClick={handleLogout}
                            />
                            <SettingsSection 
                                icon={Trash2} 
                                title={t('profile.deleteAccount')} 
                                desc={t('profile.deleteAccountDesc')} 
                                danger={true}
                                onClick={confirmDelete}
                            />
                        </div>
                    </div>
                </div>

            </div>

            {/* ——————————————————————————————————————————————————————————————————————
                MODALS
            —————————————————————————————————————————————————————————————————————— */}

            {/* Personal Details Modal */}
            <Modal 
                isOpen={activeModal === 'personal'} 
                onClose={() => setActiveModal(null)}
                title={t('profile.personal.identity')}
            >
                <form onSubmit={handleSavePersonal} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">{t('profile.personal.fullName')}</label>
                            <div className="relative">
                                <User className="absolute left-4 rtl:right-4 rtl:left-auto top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    value={personalForm.name}
                                    onChange={e => setPersonalForm({...personalForm, name: e.target.value})}
                                    className="w-full pl-12 pr-4 rtl:pr-12 rtl:pl-4 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl outline-none focus:border-brand-primary transition-all font-bold text-slate-900 dark:text-white"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">{t('profile.personal.appearance')}</label>
                            <div className="relative">
                                <Sparkles className="absolute left-4 rtl:right-4 rtl:left-auto top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    value={personalForm.role}
                                    onChange={e => setPersonalForm({...personalForm, role: e.target.value})}
                                    className="w-full pl-12 pr-4 rtl:pr-12 rtl:pl-4 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl outline-none focus:border-brand-primary transition-all font-bold text-slate-900 dark:text-white"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">{t('profile.personal.email')}</label>
                            <div className="relative">
                                <Mail className="absolute left-4 rtl:right-4 rtl:left-auto top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    value={personalForm.email}
                                    onChange={e => setPersonalForm({...personalForm, email: e.target.value})}
                                    className="w-full pl-12 pr-4 rtl:pr-12 rtl:pl-4 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl outline-none focus:border-brand-primary transition-all font-bold text-slate-900 dark:text-white"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">{t('profile.personal.phone')}</label>
                            <div className="relative">
                                <Smartphone className="absolute left-4 rtl:right-4 rtl:left-auto top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    value={personalForm.phone}
                                    onChange={e => setPersonalForm({...personalForm, phone: e.target.value})}
                                    className="w-full pl-12 pr-4 rtl:pr-12 rtl:pl-4 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl outline-none focus:border-brand-primary transition-all font-bold text-slate-900 dark:text-white"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">{t('profile.personal.identityDesc')}</label>
                        <textarea 
                            value={personalForm.bio}
                            onChange={e => setPersonalForm({...personalForm, bio: e.target.value})}
                            rows={4}
                            className="w-full p-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl outline-none focus:border-brand-primary transition-all font-medium text-slate-600 dark:text-slate-300 resize-none"
                        />
                    </div>
                    <button 
                        type="submit"
                        className="w-full py-5 bg-brand-primary text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-brand-primary/20 flex items-center justify-center gap-3 active:scale-95 hover:brightness-110 transition-all"
                    >
                        <Save size={18} />
                        {t('profile.personal.update')}
                    </button>
                </form>
            </Modal>

            {/* Notifications Modal */}
            <Modal
                isOpen={activeModal === 'notifications'}
                onClose={() => setActiveModal(null)}
                title={t('profile.tabs.notifications')}
            >
                <div className="space-y-8">
                    <div className="p-6 bg-slate-50 dark:bg-white/5 rounded-3xl border border-slate-100 dark:border-white/5 flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center shrink-0">
                            <Info size={24} />
                        </div>
                        <div>
                            <p className="text-sm font-black text-slate-900 dark:text-white uppercase leading-tight mb-1">{t('profile.personal.appearance')}</p>
                            <p className="text-xs text-slate-500 font-medium">{t('profile.personal.appearanceDesc')}</p>
                        </div>
                    </div>
                </div>
            </Modal>

            {/* Security Modal */}
            <Modal
                isOpen={activeModal === 'security'}
                onClose={() => setActiveModal(null)}
                title={t('profile.tabs.security')}
            >
                <div className="space-y-8">
                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">{t('profile.security.title')}</label>
                        <div className="space-y-3">
                            <div className="relative">
                                <Key className="absolute left-4 rtl:right-4 rtl:left-auto top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    type="password"
                                    placeholder={t('profile.security.title')}
                                    className="w-full pl-12 pr-4 rtl:pr-12 rtl:pl-4 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl outline-none focus:border-brand-primary transition-all font-bold"
                                />
                            </div>
                            <button className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-brand-primary dark:hover:bg-brand-primary hover:text-white transition-all">
                                {t('profile.personal.update')}
                            </button>
                        </div>
                    </div>
                </div>
            </Modal>

            {/* Billing Modal */}
            <Modal
                isOpen={activeModal === 'billing'}
                onClose={() => setActiveModal(null)}
                title={t('profile.tabs.billing')}
            >
                <div className="space-y-6">
                    <div className="flex items-center justify-between p-8 bg-slate-50 dark:bg-white/5 border-2 border-brand-primary/20 rounded-[40px] shadow-sm">
                        <div className="flex items-center gap-5">
                            <div className="w-14 h-14 rounded-2xl bg-brand-primary text-white flex items-center justify-center shadow-lg shadow-brand-primary/20">
                                <Zap size={28} />
                            </div>
                            <div>
                                <h4 className="text-base font-black text-slate-900 dark:text-white uppercase tracking-tight">
                                    {displayUser.plan?.toUpperCase() === 'PRO' ? t('profile.billingDetails.membershipPro') : t('profile.billingDetails.membershipFree')}
                                </h4>
                                <p className="text-xs text-slate-500 font-bold">
                                    {displayUser.plan?.toUpperCase() === 'PRO' 
                                        ? t('profile.billingDetails.remainingDays', { days: displayUser.days_premium })
                                        : t('profile.billingDetails.upgradePrompt')}
                                </p>
                            </div>
                        </div>
                        <button 
                            onClick={() => router.get(route('subscription'))}
                            className="px-6 py-3 bg-brand-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:brightness-110 shadow-lg shadow-brand-primary/20 transition-all"
                        >
                            {displayUser.plan?.toUpperCase() === 'PRO' ? 'Renew Plan' : 'View Plans'}
                        </button>
                    </div>
                </div>
            </Modal>

            {/* Avatar Selection Modal */}
            <Modal
                isOpen={activeModal === 'avatar'}
                onClose={() => setActiveModal(null)}
                title={t('profile.personal.avatars.title')}
            >
                <div className="space-y-6">
                    <p className="text-sm font-medium text-slate-500 text-center mb-6">{t('profile.personal.avatars.upload')}</p>
                    
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                        {AVATAR_OPTIONS.map((url, index) => (
                            <motion.button
                                key={index}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleSelectAvatar(url)}
                                className={`relative w-full aspect-square rounded-3xl overflow-hidden border-4 transition-all ${displayUser.avatar === url ? 'border-brand-primary shadow-lg shadow-brand-primary/30' : 'border-transparent hover:border-slate-200 dark:hover:border-white/10 bg-slate-50 dark:bg-white/5'}`}
                            >
                                <img src={url} alt={`Avatar option ${index + 1}`} className="w-full h-full object-cover" />
                                {displayUser.avatar === url && (
                                    <div className="absolute inset-0 bg-brand-primary/10 flex items-center justify-center">
                                        <div className="w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center shadow-lg">
                                            <Check size={16} strokeWidth={3} />
                                        </div>
                                    </div>
                                )}
                            </motion.button>
                        ))}
                    </div>

                    <div className="pt-6 mt-6 border-t border-slate-100 dark:border-white/5 flex justify-center">
                        <button 
                            onClick={() => handleSelectAvatar(displayUser.name?.charAt(0)?.toUpperCase() || '?')}
                            className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-brand-primary transition-colors flex items-center gap-2"
                        >
                            <Trash2 size={14} />
                            {t('profile.personal.avatars.remove')}
                        </button>
                    </div>
                </div>
            </Modal>
        </MainLayout>
    );
};

export default Profile;
