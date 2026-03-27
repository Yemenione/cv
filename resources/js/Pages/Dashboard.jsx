import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, Head, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import Modal from '@/Components/Common/Modal';
import { 
    Plus, FileText, Clock, ChevronRight, 
    MoreVertical, Trash2, Copy, Download,
    LayoutDashboard, History, Star, Zap,
    AlertCircle, Search, Filter, Loader2
} from 'lucide-react';
import { useResumeStore } from '@/Store/useResumeStore';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = ({ resumes: initialResumes }) => {
    const { t } = useTranslation();
    const { 
        resumes, 
        deleteResume, 
        duplicateResume, 
        isLoading,
        setResumes 
    } = useResumeStore();
    
    const [searchQuery, setSearchQuery] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');
    const [isDeleting, setIsDeleting] = useState(null);

    // Sync Inertia props with Zustand store
    useEffect(() => {
        if (initialResumes) {
            setResumes(initialResumes);
        }
    }, [initialResumes, setResumes]);

    const filteredResumes = (resumes || []).filter(resume => 
        resume.name?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const calculateProfileStrength = (resume) => {
        if (!resume || !resume.data) return 0;
        const data = resume.data;
        let score = 0;
        if (data.fullname) score += 20;
        if (data.email) score += 10;
        if (data.experiences?.length > 0) score += 30;
        if (data.skills?.length > 0) score += 20;
        if (data.education?.length > 0) score += 20;
        return score;
    };

    const avgStrength = resumes?.length > 0 
        ? Math.round(resumes.reduce((acc, r) => acc + calculateProfileStrength(r), 0) / resumes.length)
        : 0;

    const stats = [
        { label: t('dashboard.stats.totalResumes'), value: resumes?.length || 0, icon: FileText, color: 'text-blue-500' },
        { label: t('dashboard.stats.profileStrength'), value: `${avgStrength}%`, icon: Zap, color: 'text-brand-primary' },
        { label: t('dashboard.stats.completed'), value: resumes?.filter(r => r.is_completed).length || 0, icon: Star, color: 'text-amber-500' },
    ];

    const handleDelete = async (id) => {
        setIsDeleting(id);
        await deleteResume(id);
        setIsDeleting(null);
    };

    return (
        <MainLayout title={t('dashboard.title')}>
            <Head title={t('dashboard.title')} />
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-2">
                            {t('dashboard.welcome')}
                        </h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-bold">
                            {t('dashboard.subtitle')}
                        </p>
                    </div>
                    <Link
                        href={route('templates')}
                        className="flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-brand-primary via-indigo-600 to-violet-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:scale-[1.03] hover:shadow-brand-primary/40 active:scale-95 transition-all shadow-2xl shadow-brand-primary/30 border border-white/20"
                    >
                        <Plus size={18} />
                        {t('dashboard.createNew')}
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-[32px] border border-slate-100 dark:border-white/5 flex items-center gap-6 shadow-sm">
                            <div className={`p-4 rounded-2xl bg-slate-50 dark:bg-white/5 ${stat.color}`}>
                                <stat.icon size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white">{stat.value}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-[40px] border border-slate-100 dark:border-white/5 overflow-hidden shadow-sm min-h-[500px]">
                    <div className="p-8 border-b border-slate-50 dark:border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-brand-primary/10 rounded-xl text-brand-primary">
                                <LayoutDashboard size={20} />
                            </div>
                            <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{t('dashboard.myDocuments')}</h2>
                        </div>
                        
                        <div className="flex items-center gap-4">
                            <div className="relative group">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-primary transition-colors" size={16} />
                                <input 
                                    type="text"
                                    placeholder={t('dashboard.searchPlaceholder')}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-12 pr-4 py-3 bg-slate-50 dark:bg-white/5 border border-transparent focus:border-brand-primary rounded-2xl text-xs font-bold w-full md:w-64 outline-none transition-all"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="p-8">
                        {filteredResumes.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredResumes.map((resume, idx) => (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        key={resume.id}
                                        className="group relative bg-slate-50 dark:bg-white/5 rounded-[32px] p-6 hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-100 dark:hover:border-white/10 transition-all duration-300 shadow-sm hover:shadow-2xl"
                                    >
                                        <div className="flex items-start justify-between mb-8">
                                            <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl shadow-sm group-hover:bg-brand-primary group-hover:text-white transition-colors">
                                                <FileText size={24} />
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <button 
                                                    onClick={() => duplicateResume(resume.id)}
                                                    title={t('common.duplicate')}
                                                    className="p-2.5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-400 hover:text-brand-primary rounded-xl transition-all"
                                                >
                                                    <Copy size={16} />
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(resume.id)}
                                                    disabled={isDeleting === resume.id}
                                                    title={t('common.delete')}
                                                    className="p-2.5 hover:bg-red-50 dark:hover:bg-red-500/10 text-slate-400 hover:text-red-500 rounded-xl transition-all"
                                                >
                                                    {isDeleting === resume.id ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                                                </button>
                                            </div>
                                        </div>

                                        <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight mb-2 truncate">
                                            {resume.name || t('dashboard.untitledDocument')}
                                        </h3>
                                        
                                        <div className="flex items-center gap-3 text-slate-400 mb-8">
                                            <Clock size={12} />
                                            <span className="text-[10px] font-black uppercase tracking-widest">
                                                {new Date(resume.updated_at).toLocaleDateString()}
                                            </span>
                                        </div>

                                        <div className="flex gap-2">
                                            <Link
                                                href={route('resumes.edit', resume.id)}
                                                className="flex-1 py-4.5 bg-gradient-to-r from-brand-primary to-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-brand-primary/20 hover:shadow-brand-primary/40 hover:-translate-y-0.5 active:scale-[0.98] transition-all border border-white/10"
                                            >
                                                {t('dashboard.editDocument')}
                                                <ChevronRight size={14} />
                                            </Link>
                                            <button
                                                onClick={() => router.visit(route('resumes.edit', resume.id) + '?action=download')}
                                                className="p-4 bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 rounded-2xl hover:bg-brand-primary hover:text-white transition-all shadow-sm border border-transparent hover:border-white/20 group/down"
                                                title={t('common.download')}
                                            >
                                                <Download size={18} className="group-hover/down:scale-110 transition-transform" />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <div className="w-24 h-24 bg-slate-50 dark:bg-white/5 rounded-full flex items-center justify-center text-slate-300 dark:text-slate-700 mb-6">
                                    <FileText size={40} />
                                </div>
                                <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-2">
                                    {searchQuery ? t('dashboard.noResults') : t('dashboard.noResumesTitle')}
                                </h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-bold max-w-xs mb-8">
                                    {searchQuery ? t('dashboard.tryDifferentSearch') : t('dashboard.noResumesSubtitle')}
                                </p>
                                {!searchQuery && (
                                    <Link
                                        href={route('templates')}
                                        className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-primary via-indigo-600 to-violet-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-brand-primary/20 hover:shadow-brand-primary/40 border border-white/20"
                                    >
                                        <Plus size={16} />
                                        {t('dashboard.getStarted')}
                                    </Link>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default Dashboard;
