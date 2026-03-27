import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, Head, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import Modal from '@/Components/Common/Modal';
import { 
    Plus, FileText, Clock, ChevronRight, 
    MoreVertical, Trash2, Copy, Download,
    Search, Filter, Loader2, Sparkles,
    Mail, Send, FileEdit
} from 'lucide-react';
import { useCoverLetterStore } from '@/Store/useCoverLetterStore';
import { motion, AnimatePresence } from 'framer-motion';

const CoverLetters = ({ letters: initialLetters }) => {
    const { t } = useTranslation();
    const { 
        letters, 
        fetchLetters,
        deleteLetter,
        isLoading
    } = useCoverLetterStore();
    
    const [searchQuery, setSearchQuery] = useState('');
    const [isDeleting, setIsDeleting] = useState(null);

    // Sync Inertia props with Zustand store
    useEffect(() => {
        if (initialLetters) {
            useCoverLetterStore.setState({ letters: initialLetters });
        } else {
            fetchLetters();
        }
    }, [initialLetters, fetchLetters]);

    const filteredLetters = (letters || []).filter(letter => 
        letter.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        letter.company_name?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDelete = async (id) => {
        if (window.confirm(t('common.confirmDelete'))) {
            setIsDeleting(id);
            await deleteLetter(id);
            setIsDeleting(null);
        }
    };

    const handleCreateNew = async () => {
        // We go to a temporary 'create' page or just trigger the store and redirect
        // Since we have a store, we can just visit the edit page with a special 'new' ID
        router.visit(route('letters.edit', 'new'));
    };

    return (
        <MainLayout title={t('coverLetters.title')}>
            <Head title={t('coverLetters.title')} />
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-[10px] font-black uppercase tracking-widest rounded-full border border-brand-primary/20">
                                {t('coverLetters.professional')}
                            </span>
                        </div>
                        <h1 className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-2">
                            {t('coverLetters.title')}
                        </h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-bold">
                            {t('coverLetters.subtitle')}
                        </p>
                    </div>
                    
                    <button
                        onClick={handleCreateNew}
                        className="flex items-center justify-center gap-2 px-8 py-4 bg-brand-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-glow"
                    >
                        <Plus size={16} />
                        {t('coverLetters.createNew')}
                    </button>
                </div>

                {/* Main Content */}
                <div className="bg-white dark:bg-slate-900 rounded-[40px] border border-slate-100 dark:border-white/5 overflow-hidden shadow-sm min-h-[500px]">
                    {/* Toolbar */}
                    <div className="p-8 border-b border-slate-50 dark:border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-500">
                                <Mail size={20} />
                            </div>
                            <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
                                {t('coverLetters.myLetters')}
                            </h2>
                        </div>
                        
                        <div className="relative group w-full md:w-64">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-primary transition-colors" size={16} />
                            <input 
                                type="text"
                                placeholder={t('coverLetters.searchPlaceholder')}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-white/5 border border-transparent focus:border-brand-primary rounded-2xl text-xs font-bold outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div className="p-8">
                        {filteredLetters.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredLetters.map((letter, idx) => (
                                    <motion.div
                                        initial={{ opacity: 0, shadow: "0 0 0 0 rgba(0,0,0,0)" }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: idx * 0.1 }}
                                        key={letter.id}
                                        className="group relative"
                                    >
                                        {/* Paper Stack Effect */}
                                        <div className="absolute inset-0 bg-white dark:bg-slate-800 rounded-[2.5rem] translate-x-2 translate-y-2 border border-slate-100 dark:border-white/5 opacity-50" />
                                        
                                        <div className="relative bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-white/10 transition-all duration-500 hover:-translate-y-2 hover:-translate-x-1 shadow-sm hover:shadow-2xl overflow-hidden">
                                            {/* Folder Tab Accessory */}
                                            <div className="absolute top-0 right-12 w-16 h-3 bg-brand-primary/10 dark:bg-brand-primary/20 rounded-b-xl border-x border-b border-brand-primary/20 transition-all group-hover:h-5 group-hover:bg-brand-primary group-hover:border-white/20" />

                                            <div className="flex items-start justify-between mb-10">
                                                <div className="p-4 bg-slate-50 dark:bg-white/5 rounded-2xl shadow-inner group-hover:bg-brand-primary/10 transition-colors">
                                                    <Mail size={24} className="text-brand-primary" />
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <button 
                                                        onClick={() => handleDelete(letter.id)}
                                                        disabled={isDeleting === letter.id}
                                                        className="p-3 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl text-slate-300 hover:text-red-500 transition-all"
                                                    >
                                                        {isDeleting === letter.id ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="space-y-4 mb-10">
                                                <div className="space-y-1">
                                                    <p className="text-[10px] font-black uppercase text-brand-primary tracking-[0.2em]">
                                                        {letter.company_name || "DRAFT PROPOSAL"}
                                                    </p>
                                                    <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight truncate">
                                                        {letter.title || t('coverLetters.untitledLetter')}
                                                    </h3>
                                                </div>
                                                
                                                <div className="flex items-center gap-3 text-slate-400">
                                                    <Clock size={12} strokeWidth={3} />
                                                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                                                        {new Date(letter.updated_at).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>

                                            <Link
                                                href={route('letters.edit', letter.id)}
                                                className="w-full py-4.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl group-hover:shadow-brand-primary/20"
                                            >
                                                {t('coverLetters.editLetter')}
                                                <ChevronRight size={14} strokeWidth={3} />
                                            </Link>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <div className="w-24 h-24 bg-slate-50 dark:bg-white/5 rounded-full flex items-center justify-center text-slate-300 dark:text-slate-700 mb-6 shadow-inner">
                                    <Send size={40} />
                                </div>
                                <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-2">
                                    {searchQuery ? t('coverLetters.noResults') : t('coverLetters.noLettersTitle')}
                                </h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-bold max-w-xs mb-8">
                                    {searchQuery ? t('coverLetters.tryDifferentSearch') : t('coverLetters.noLettersSubtitle')}
                                </p>
                                {!searchQuery && (
                                    <button
                                        onClick={handleCreateNew}
                                        className="flex items-center gap-2 px-8 py-4 bg-brand-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-glow"
                                    >
                                        <Plus size={16} />
                                        {t('coverLetters.getStarted')}
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default CoverLetters;
