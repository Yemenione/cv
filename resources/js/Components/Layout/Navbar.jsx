import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useResumeStore } from '@/Store/useResumeStore';
import { Link, router, usePage } from '@inertiajs/react';
import { 
  Download, Eye, 
  Menu, Bell, 
  Share2, Zap, Loader2,
  ChevronLeft, Sparkles, Layout, User, Save, Check,
  PanelLeftClose, PanelLeftOpen, LogOut, CreditCard
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { generatePdfFromHtml } from '@/Utils/pdfExport';
import { generateResumeDocx } from '@/Utils/docxExport';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...args) => twMerge(clsx(args));

export const PremiumNavbar = ({ isMobile, onTogglePreview, showPreview, showSidebar, onToggleSidebar }) => {
  const { t } = useTranslation();
  const { auth } = usePage().props;
  const user = auth.user;
  const { resume, saveResume, isLoading } = useResumeStore();
  const [saveStatus, setSaveStatus] = useState('idle'); // 'idle' | 'saving' | 'saved'
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    // Auto-download listener for clicks from Dashboard
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('action') === 'download' && resume && saveStatus === 'idle') {
      const timer = setTimeout(() => {
        handleDownloadPDF();
        // Remove parameter to prevent re-triggering
        const newUrl = window.location.pathname;
        window.history.replaceState({}, '', newUrl);
      }, 1500); // Give small bridge for resume data to fully settle in DOM
      return () => {
        clearTimeout(timer);
        document.removeEventListener('mousedown', handleClickOutside);
      }
    }

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [resume, saveStatus]);

  const handleSave = async () => {
    setSaveStatus('saving');
    try {
      await saveResume();
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (err) {
      setSaveStatus('idle');
      console.error('Manual save failed:', err);
    }
  };

  const handleDownloadPDF = async () => {
    try {
      setSaveStatus('saving');
      // Ensure we save before exporting
      await saveResume();
      await generatePdfFromHtml('resume-preview-container', `${resume?.fullname || user?.name || 'My'}_Professional_CV.pdf`);
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (err) {
      console.error('PDF generation failed:', err);
      setSaveStatus('idle');
    }
  };

  const handleDownloadDOCX = async () => {
    try {
      setSaveStatus('saving');
      // Ensure we save before exporting
      await saveResume();
      await generateResumeDocx(resume);
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (err) {
      console.error('DOCX generation failed:', err);
      setSaveStatus('idle');
    }
  };

  const handleLogout = () => {
    router.post(route('logout'));
  };

  return (
    <nav className="h-16 lg:h-20 bg-white/80 dark:bg-slate-950/80 backdrop-blur-2xl border-b border-slate-200 dark:border-white/5 flex items-center justify-between px-4 lg:px-8 z-40 shadow-sm sticky top-0 no-print">
      
      {/* Brand & Navigation */}
      <div className="flex items-center gap-6">
        <Link 
            href={route('dashboard')}
            className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl text-slate-400 hover:text-brand-primary transition-all group"
            title={t('editor.navbar.backToDashboard')}
        >
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        </Link>

        {!isMobile && (
            <button 
                onClick={onToggleSidebar}
                className={cn(
                    "p-2 rounded-xl transition-all group",
                    showSidebar ? "text-brand-primary bg-brand-primary/10" : "text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5"
                )}
                title={showSidebar ? t('editor.navbar.collapseSidebar') : t('editor.navbar.expandSidebar')}
            >
                {showSidebar ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
            </button>
        )}
        
        <div className="h-8 w-px bg-slate-200 dark:bg-white/10 hidden sm:block" />

        <Link href={route('dashboard')} className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-brand-primary via-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-brand-primary/20 group-hover:scale-110 transition-transform border border-white/20">
                <Sparkles size={20} className="text-white" />
            </div>
            <div className="hidden lg:block leading-none">
                <p className="text-[9px] font-black tracking-[0.2em] text-slate-400 uppercase mb-1">{t('editor.navbar.editorAlpha')}</p>
                <h2 className="text-md font-black text-slate-900 dark:text-white uppercase tracking-tighter drop-shadow-sm">{t('editor.navbar.draftingResume')}</h2>
            </div>
        </Link>
      </div>

      {/* Editor Status & Quick Controls */}
      <div className="hidden lg:flex items-center gap-4">
        <button 
            onClick={() => {
                const { setActiveTab } = useResumeStore.getState();
                setActiveTab('design');
                // Scroll to the reorder panel if possible
                setTimeout(() => {
                    const el = document.getElementById('section-reorder-panel');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-xl hover:bg-indigo-100 transition-all font-black uppercase text-[10px] tracking-widest shadow-sm"
            title="Manage Section Order"
        >
            <Layout size={14} />
            <span>{t('editor.navbar.reorderSections')}</span>
        </button>

        <div className="flex items-center gap-3 px-5 py-2.5 bg-slate-50 dark:bg-white/5 rounded-2xl border border-black/5 dark:border-white/5 shadow-inner">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse" />
            <span className="text-[10px] uppercase font-black tracking-widest text-slate-600 dark:text-slate-400">{t('editor.navbar.liveSync')}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 lg:gap-4">
        {isMobile && (
            <button 
                onClick={onTogglePreview}
                className={cn(
                    "p-2.5 rounded-xl transition-all",
                    showPreview ? "bg-brand-primary text-white" : "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-400"
                )}
            >
                <Eye className="w-5 h-5" />
            </button>
        )}

        <div className="hidden sm:flex items-center gap-2">
            <button 
                onClick={handleSave}
                disabled={saveStatus === 'saving'}
                className={cn(
                    "flex items-center gap-2 px-5 py-3 rounded-2xl transition-all font-black uppercase text-[10px] tracking-widest border",
                    saveStatus === 'saved' 
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-500" 
                        : "text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-white/10 border-transparent hover:border-slate-200 dark:hover:border-white/10"
                )}
            >
                {saveStatus === 'saving' ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : saveStatus === 'saved' ? (
                    <Check className="w-3.5 h-3.5" />
                ) : (
                    <Save className="w-3.5 h-3.5" />
                )}
                <span>{saveStatus === 'saving' ? t('editor.navbar.saving') : saveStatus === 'saved' ? t('editor.navbar.saved') : t('editor.navbar.save')}</span>
            </button>
            <button className="flex items-center gap-2 px-5 py-3 rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-all font-black uppercase text-[10px] tracking-widest border border-transparent hover:border-slate-200 dark:hover:border-white/10">
                <Share2 className="w-3.5 h-3.5" />
                <span>{t('editor.navbar.share')}</span>
            </button>
        </div>

        <div className="flex items-center gap-2">
            {!isMobile ? (
              <>
                <motion.button 
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleDownloadDOCX}
                    className="flex items-center gap-2.5 px-5 lg:px-7 py-3.5 lg:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-[22px] font-black text-[10px] uppercase tracking-widest shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 transition-all border border-white/20"
                >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">{t('editor.navbar.exportDocx')}</span>
                </motion.button>
                <motion.button 
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleDownloadPDF}
                    className="flex items-center gap-2.5 px-5 lg:px-7 py-3.5 lg:py-4 bg-gradient-to-r from-indigo-600 via-violet-600 to-brand-primary text-white rounded-[22px] font-black text-[10px] uppercase tracking-widest shadow-2xl shadow-indigo-500/40 hover:shadow-indigo-500/60 transition-all border border-white/20"
                >
                    <Download className="w-4 h-4 text-white" />
                    <span className="hidden sm:inline text-white">{t('editor.navbar.exportPdf')}</span>
                </motion.button>
              </>
            ) : (
                <button 
                  onClick={handleDownloadPDF}
                  className="p-3 bg-brand-primary text-white rounded-xl shadow-lg border border-white/20"
                  title={t('editor.navbar.exportPdf')}
                >
                  <Download className="w-5 h-5 text-white" />
                </button>
            )}
        </div>
        
        <div className="h-8 w-px bg-slate-200 dark:bg-white/10 mx-1 lg:mx-2 hidden sm:block" />
        
        <div className="relative" ref={profileMenuRef}>
            <motion.button 
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="relative group p-[2px] rounded-full overflow-hidden shadow-lg shadow-indigo-500/10 hover:shadow-brand-primary/30 transition-all"
            >
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary via-violet-500 to-indigo-400 animate-gradient-xy opacity-40 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative w-10 h-10 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center overflow-hidden border border-white/50 dark:border-white/10">
                    {user?.avatar ? (
                        <img src={user.avatar} alt="Profile" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    ) : (
                        <div className="flex flex-col items-center justify-center pt-0.5">
                            <span className="text-[15px] font-black text-transparent bg-clip-text bg-gradient-to-br from-brand-primary to-indigo-600 transition-all group-hover:scale-110">
                                {(user?.name || 'User').charAt(0).toUpperCase()}
                            </span>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 opacity-50 pointer-events-none" />
                </div>

                <div className="absolute top-[1px] right-[1px] w-[11px] h-[11px] bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full shadow-sm z-10" />
            </motion.button>

            <AnimatePresence>
                {showProfileMenu && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-3 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-[28px] shadow-2xl z-50 overflow-hidden"
                    >
                        <div className="p-5 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/5">
                            <h3 className="text-sm font-black text-slate-900 dark:text-white truncate">
                                {user?.name || 'User'}
                            </h3>
                            <p className="text-[10px] text-slate-500 truncate mb-3">{user?.email}</p>
                            
                            <div className="bg-brand-primary/10 border border-brand-primary/20 rounded-xl p-3 flex items-center justify-between">
                                <div className="flex items-center gap-1.5">
                                    <Zap size={14} className="text-brand-primary" fill="currentColor" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-brand-primary">Plan</span>
                                </div>
                                <span className="text-[10px] font-bold text-slate-900 dark:text-white uppercase">
                                    {user?.plan || 'Free Tier'}
                                </span>
                            </div>
                        </div>

                        <div className="p-2">
                            <Link
                                href={route('profile')}
                                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-brand-primary hover:bg-brand-primary/5 rounded-2xl transition-all"
                                onClick={() => setShowProfileMenu(false)}
                            >
                                <User size={16} />
                                {t('editor.navbar.profileDetails')}
                            </Link>
                            <Link
                                href={route('subscription')}
                                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-brand-primary hover:bg-brand-primary/5 rounded-2xl transition-all"
                                onClick={() => setShowProfileMenu(false)}
                            >
                                <CreditCard size={16} />
                                {t('editor.navbar.billingPlan')}
                            </Link>
                            
                            <div className="h-px bg-slate-100 dark:bg-white/5 my-2 mx-2" />
                            
                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-2xl transition-all"
                            >
                                <LogOut size={16} />
                                {t('editor.navbar.signOut')}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};
