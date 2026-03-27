import React, { useState, useEffect } from 'react';
import { Head, usePage } from '@inertiajs/react';
import { PremiumSidebar } from '@/Components/Layout/Sidebar';
import { PremiumNavbar } from '@/Components/Layout/Navbar';
import { ResumePreview } from '@/Components/Editor/ResumePreview';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sliders, ChevronDown, X as CloseX, PanelLeftOpen } from 'lucide-react';
import ErrorBoundary from '@/Components/Common/ErrorBoundary';
import { useResumeStore } from '@/Store/useResumeStore';
import AIScorer from '@/Components/Editor/AIScorer';

const Editor = ({ resume: initialResume }) => {
    const { 
        resume, 
        setResume,
    } = useResumeStore();

    const [showPreviewOnMobile, setShowPreviewOnMobile] = useState(false);
    const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 1024 : false);
    const [scale, setScale] = useState(0.8);
    const [showMainSidebar, setShowMainSidebar] = useState(true);

    // Sync Inertia prop with Zustand store
    useEffect(() => {
        if (initialResume) {
            setResume(initialResume);
        }
    }, [initialResume, setResume]);

    const toggleMainSidebar = (val) => {
        setShowMainSidebar(val);
    };

    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth < 1024;
            setIsMobile(mobile);
            if (!mobile) setShowPreviewOnMobile(false);
            
            // Auto-scale logic
            const sidebarWidth = mobile ? 0 : (showMainSidebar ? 420 : 0);
            const availableWidth = mobile ? window.innerWidth - 32 : window.innerWidth - sidebarWidth - 64;
            const newScale = Math.min(availableWidth / (210 * 3.78), 1);
            setScale(newScale > 0.3 ? newScale : 0.3);
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial call
        return () => window.removeEventListener('resize', handleResize);
    }, [showMainSidebar]);

    return (
        <div className="flex flex-col h-screen overflow-hidden bg-slate-50 dark:bg-slate-950 font-sans">
            <Head title={resume?.name || 'CV Editor'} />
            
            <PremiumNavbar 
                isMobile={isMobile} 
                onTogglePreview={() => setShowPreviewOnMobile(!showPreviewOnMobile)} 
                showPreview={showPreviewOnMobile}
                showSidebar={showMainSidebar}
                onToggleSidebar={() => toggleMainSidebar(!showMainSidebar)}
            />

            <div className="flex flex-1 overflow-hidden relative">
                {/* Left Main Sidebar */}
                <AnimatePresence mode="wait">
                    {showMainSidebar && (!isMobile || !showPreviewOnMobile) && (
                        <motion.div 
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: isMobile ? '100%' : 420, opacity: 1 }}
                            exit={{ width: 0, opacity: 0 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="flex-shrink-0 z-10 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 no-print w-full lg:w-[420px]"
                        >
                            <ErrorBoundary>
                                <PremiumSidebar onCollapse={() => toggleMainSidebar(false)} />
                            </ErrorBoundary>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Main Content (Preview) */}
                <main className="flex-1 flex overflow-hidden bg-slate-100 dark:bg-slate-900/50 relative">
                    {/* Scrollable Preview Area */}
                    <div className="flex-1 overflow-auto p-4 lg:p-8 flex items-start justify-center no-scrollbar relative min-w-0">
                        <div 
                            className="transition-all duration-500 ease-out flex items-center justify-center p-4 lg:p-8 resume-print-wrapper"
                            style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}
                        >
                            <ErrorBoundary>
                                <ResumePreview />
                            </ErrorBoundary>
                        </div>

                        {/* Floating Scale Control */}
                        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-2 rounded-2xl border border-black/5 dark:border-white/5 shadow-2xl z-20 no-print transition-all">
                            <button 
                                onClick={() => setScale(s => Math.max(0.4, s - 0.1))} 
                                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300 font-black"
                            >—</button>
                            <span className="text-xs font-black tracking-widest text-slate-500 min-w-12 text-center">{Math.round(scale * 100)}%</span>
                            <button 
                                onClick={() => setScale(s => Math.min(1.2, s + 0.1))} 
                                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300 font-black"
                            >+</button>
                        </div>

                        {/* Left Toggle (Return to Editing/Left Sidebar) */}
                        {!showMainSidebar && (
                            <button
                                onClick={() => toggleMainSidebar(true)}
                                className="fixed left-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-white dark:bg-slate-900 text-brand-primary rounded-2xl shadow-premium z-50 flex items-center justify-center transition-all hover:scale-110 active:scale-95 border border-brand-primary/10"
                                title="Open Editor Panel"
                            >
                                <PanelLeftOpen size={24} />
                            </button>
                        )}
                    </div>
                </main>

                <AIScorer />
            </div>
        </div>
    );
};

export default Editor;
