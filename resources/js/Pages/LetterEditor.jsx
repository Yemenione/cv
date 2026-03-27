import React, { useState, useEffect } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Save, Download, Sparkles, 
    ChevronLeft, Type, Eye,
    Building2, Mail, Calendar, Loader2
} from 'lucide-react';
import { useCoverLetterStore } from '@/Store/useCoverLetterStore';
import ErrorBoundary from '@/Components/Common/ErrorBoundary';
import { generatePdfFromHtml } from '@/Utils/pdfExport';
import { generateCoverLetterDocx } from '@/Utils/coverLetterDocxExport';
import { aiService } from '@/Utils/ai';

const LetterEditor = ({ letter: initialLetter }) => {
    const { t } = useTranslation();
    const { auth } = usePage().props;
    const user = auth.user;
    
    const { 
        activeLetter, 
        setActiveLetter, 
        updateActiveLetter,
        saveLetter,
        isLoading
    } = useCoverLetterStore();
    
    const [isSaving, setIsSaving] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    // Sync Inertia prop with Zustand store
    useEffect(() => {
        if (initialLetter) {
            updateActiveLetter(initialLetter);
            setActiveLetter(initialLetter.id);
        } else {
            setActiveLetter('new');
        }
    }, [initialLetter, setActiveLetter]);

    const handleSave = async () => {
        setIsSaving(true);
        await saveLetter();
        setIsSaving(false);
    };

    const handleChange = (field, value) => {
        updateActiveLetter({ [field]: value });
    };

    const handleAIGenerate = async () => {
        if (!activeLetter.company_name || !activeLetter.job_title) {
            alert(t('letterEditor.alertEnterDetails') || "Please enter Company Name and Job Title first!");
            return;
        }

        setIsGenerating(true);
        try {
            const content = await aiService.generateCoverLetter({
                companyName: activeLetter.company_name,
                recipientName: activeLetter.recipient_name || 'Hiring Manager',
                jobTitle: activeLetter.job_title,
                userName: user.name
            });
            handleChange('body', content);
        } catch (error) {
            console.error('AI Generation failed:', error);
            alert(t('personal.summary.alertAiFailed'));
        } finally {
            setIsGenerating(false);
        }
    };

    const handleDownloadPDF = async () => {
        try {
            setIsSaving(true);
            await generatePdfFromHtml('letter-preview-container', `${activeLetter?.title || 'Cover_Letter'}.pdf`);
            setIsSaving(false);
        } catch (err) {
            console.error('PDF generation failed:', err);
            setIsSaving(false);
        }
    };

    const handleDownloadDOCX = async () => {
        try {
            setIsSaving(true);
            await generateCoverLetterDocx(activeLetter, user);
            setIsSaving(false);
        } catch (err) {
            console.error('DOCX generation failed:', err);
            setIsSaving(false);
        }
    };

    if (!activeLetter) return (
        <div className="h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-950">
            <Loader2 className="w-12 h-12 text-brand-primary animate-spin" />
        </div>
    );

    return (
        <div className="flex flex-col h-screen overflow-hidden bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100">
            <Head title={activeLetter.title || 'Cover Letter Editor'} />
            
            {/* Editor Navbar */}
            <header className="h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-black/5 dark:border-white/5 px-8 flex items-center justify-between z-30">
                <div className="flex items-center gap-6">
                    <button 
                        onClick={() => router.visit(route('cover-letters'))}
                        className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white transition-all group"
                    >
                        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <div>
                        <input 
                            type="text" 
                            value={activeLetter.title || ''}
                            onChange={(e) => handleChange('title', e.target.value)}
                            className="bg-transparent border-none text-sm font-black text-slate-900 dark:text-white focus:ring-0 p-0 w-64 md:w-96 uppercase tracking-widest"
                            placeholder={t('coverLetters.untitledLetter')}
                        />
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{activeLetter.language === 'ar' ? 'العربية' : 'English'}</span>
                            <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{t('coverLetters.lastEdited')}</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button 
                        onClick={handleSave}
                        disabled={isSaving || isLoading}
                        className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest hover:shadow-xl transition-all flex items-center gap-2 min-w-32 justify-center"
                    >
                        {isSaving || isLoading ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                        <span>{isSaving || isLoading ? t('letterEditor.saving') : t('letterEditor.saveDraft')}</span>
                    </button>
                    <button 
                        onClick={handleDownloadDOCX}
                        disabled={isSaving || isLoading}
                        className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:shadow-xl shadow-blue-500/20 transition-all flex items-center gap-2"
                    >
                        <Download size={14} />
                        <span>{t('editor.navbar.exportDocx') || 'Word'}</span>
                    </button>
                    <button 
                        onClick={handleDownloadPDF}
                        disabled={isSaving || isLoading}
                        className="px-4 py-2.5 bg-brand-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:shadow-xl shadow-brand-primary/20 transition-all flex items-center gap-2"
                    >
                        <Download size={14} />
                        <span>{t('editor.navbar.exportPdf') || 'PDF'}</span>
                    </button>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                {/* Scrollable Form Area */}
                <main className="flex-1 overflow-y-auto p-8 lg:p-12 no-scrollbar bg-white dark:bg-slate-900/50">
                    <div className="max-w-3xl mx-auto space-y-12">
                        {/* Recipient Details */}
                        <section className="space-y-6">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-indigo-500/10 text-indigo-500 rounded-lg">
                                    <Building2 size={18} />
                                </div>
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">{t('letterEditor.recipientInfo') || 'Recipient Details'}</h3>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">{t('letterEditor.companyLabel') || 'Company Name'}</label>
                                    <input 
                                        type="text" 
                                        value={activeLetter.company_name || ''}
                                        onChange={(e) => handleChange('company_name', e.target.value)}
                                        placeholder={t('letterEditor.companyPlaceholder') || 'e.g. Google'}
                                        className="w-full bg-slate-50 dark:bg-white/5 border border-black/5 dark:border-white/5 rounded-2xl px-5 py-4 text-sm font-medium focus:ring-2 focus:ring-indigo-500/20 transition-all dark:text-white"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">{t('letterEditor.contactLabel') || 'Contact Person'}</label>
                                    <input 
                                        type="text" 
                                        value={activeLetter.recipient_name || ''}
                                        onChange={(e) => handleChange('recipient_name', e.target.value)}
                                        placeholder={t('letterEditor.contactPlaceholder') || 'e.g. John Doe'}
                                        className="w-full bg-slate-50 dark:bg-white/5 border border-black/5 dark:border-white/5 rounded-2xl px-5 py-4 text-sm font-medium focus:ring-2 focus:ring-indigo-500/20 transition-all dark:text-white"
                                    />
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">{t('letterEditor.jobLabel') || 'Job Position'}</label>
                                    <input 
                                        type="text" 
                                        value={activeLetter.job_title || ''}
                                        onChange={(e) => handleChange('job_title', e.target.value)}
                                        placeholder={t('letterEditor.jobPlaceholder') || 'e.g. Senior Frontend Developer'}
                                        className="w-full bg-slate-50 dark:bg-white/5 border border-black/5 dark:border-white/5 rounded-2xl px-5 py-4 text-sm font-medium focus:ring-2 focus:ring-indigo-500/20 transition-all dark:text-white"
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Content Area */}
                        <section className="space-y-6">
                            <div className="flex items-center justify-between gap-3 mb-2">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-rose-500/10 text-rose-500 rounded-lg">
                                        <Type size={18} />
                                    </div>
                                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">{t('letterEditor.contentTitle') || 'Letter Content'}</h3>
                                </div>
                                <button 
                                    onClick={handleAIGenerate}
                                    disabled={isGenerating}
                                    className="flex items-center gap-2 px-3 py-1.5 bg-rose-500/10 text-rose-500 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all disabled:opacity-50"
                                >
                                    {isGenerating ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                                    {isGenerating ? t('letterEditor.generating') || 'Generating...' : t('letterEditor.aiAssist') || 'AI Assist'}
                                </button>
                            </div>
                            
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-slate-400 ml-1">{t('letterEditor.bodyLabel') || 'Main Content'}</label>
                                <textarea 
                                    value={activeLetter.body || ''}
                                    onChange={(e) => handleChange('body', e.target.value)}
                                    placeholder={t('letterEditor.bodyPlaceholder') || 'Start typing your letter...'}
                                    rows={15}
                                    className="w-full bg-slate-50 dark:bg-white/5 border border-black/5 dark:border-white/5 rounded-3xl px-6 py-6 text-sm font-medium leading-relaxed focus:ring-2 focus:ring-rose-500/20 transition-all resize-none no-scrollbar dark:text-white"
                                />
                                <p className="text-[9px] text-slate-400 text-right font-bold italic">{t('letterEditor.proTip') || 'Pro Tip: Mention specific achievements from the job description!'}</p>
                            </div>
                        </section>
                    </div>
                </main>

                {/* Live Preview Panel */}
                <aside className="hidden lg:block w-[500px] xl:w-[650px] bg-slate-100 dark:bg-slate-900/80 p-12 overflow-y-auto no-scrollbar border-l border-black/5 dark:border-white/5">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2">
                            <Eye size={18} className="text-slate-400" />
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">{t('letterEditor.livePreview') || 'Live Preview'}</h3>
                        </div>
                        <div className="flex gap-2 bg-white/50 dark:bg-white/5 p-1 rounded-xl font-black text-[10px] uppercase tracking-widest text-slate-600">
                            <span className="px-3 py-1 bg-white dark:bg-slate-800 shadow-sm rounded-lg">A4</span>
                        </div>
                    </div>

                    {/* Virtual Sheet */}
                    <div 
                        id="letter-preview-container"
                        className="bg-white shadow-2xl mx-auto p-16 min-h-[842px] text-[#1e293b] flex flex-col"
                        style={{ width: '100%', maxWidth: '210mm' }}
                    >
                        {/* Header */}
                        <div className="mb-12 border-b-2 border-slate-100 pb-8">
                            <h2 className="text-3xl font-black uppercase tracking-tighter text-slate-900 mb-2">
                                {user?.name || 'Your Name'}
                            </h2>
                            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                <span className="flex items-center gap-2"><Mail size={12} className="text-brand-primary" /> {user?.email || 'email@example.com'}</span>
                                <span className="flex items-center gap-2"><Calendar size={12} className="text-brand-primary" /> {new Date().toLocaleDateString()}</span>
                            </div>
                        </div>

                        {/* Recipient */}
                        <div className="mb-12">
                            <p className="text-[10px] font-black uppercase text-brand-primary tracking-[0.2em] mb-4">{t('letterEditor.to') || 'TO'}:</p>
                            <div className="space-y-1">
                                <p className="text-base font-black text-slate-900 uppercase tracking-tight">{activeLetter.recipient_name || '[Recipient Name]'}</p>
                                <p className="text-sm font-bold text-slate-500 uppercase">{activeLetter.company_name || '[Company Name]'}</p>
                            </div>
                        </div>

                        {/* Subject */}
                        <div className="mb-10 p-4 bg-slate-50 border-l-4 border-brand-primary">
                            <p className="text-sm font-black uppercase tracking-tight text-slate-900">
                                {t('letterEditor.re') || 'RE'}: {activeLetter.job_title || '[Job Position]'}
                            </p>
                        </div>

                        {/* Body */}
                        <div className="text-sm leading-relaxed text-slate-700 whitespace-pre-line text-justify font-medium flex-1">
                            {activeLetter.body || 'Your persuasive cover letter will appear here...'}
                        </div>

                        {/* Sign off */}
                        <div className="mt-16 pt-8 border-t border-slate-100 pb-10">
                            <p className="text-sm font-bold text-slate-900 mb-8">{t('letterEditor.sincerely') || 'Sincerely,'}</p>
                            <div className="space-y-1">
                                <p className="text-base font-black uppercase tracking-tight text-slate-900">{user?.name || 'Your Name'}</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{t('letterEditor.senderTitle') || 'Applicant'}</p>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default LetterEditor;
