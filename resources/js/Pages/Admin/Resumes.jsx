import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { 
    FileText, 
    ArrowLeft, 
    Search, 
    Filter, 
    Eye,
    Trash2,
    CheckCircle2,
    Clock,
    User,
    Download
} from 'lucide-react';

const AdminResumes = ({ resumes }) => {
    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans">
            <Head title="Terminal — Intelligence Monitoring" />
            
            <header className="px-8 py-6 border-b border-white/5 bg-slate-950/50 backdrop-blur-xl flex justify-between items-center">
                <div className="flex items-center gap-6">
                    <Link href={route('admin.dashboard')} className="text-white/40 hover:text-white"><ArrowLeft size={20} /></Link>
                    <div className="flex items-center gap-3">
                        <FileText className="text-brand-primary" size={24} />
                        <h1 className="text-xl font-black uppercase italic tracking-tighter">Content Forensics</h1>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                        <input 
                            type="text" 
                            placeholder="Identify resume ID..." 
                            className="bg-white/5 border border-white/10 rounded-full pl-10 pr-6 py-2 text-[10px] font-black uppercase tracking-widest focus:border-brand-primary outline-none transition-all w-64"
                        />
                    </div>
                </div>
            </header>

            <main className="p-8 max-w-[1600px] mx-auto">
                <div className="rounded-[2.5rem] bg-white/5 border border-white/5 overflow-hidden">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.02]">
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Resume Asset</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Origin / Author</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Protocol / Template</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Status</th>
                                <th className="px-8 py-6"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {resumes.data.map((resume) => (
                                <tr key={resume.id} className="hover:bg-white/[0.01] transition-all group">
                                    <td className="px-8 py-6">
                                        <div>
                                            <p className="text-sm font-black uppercase tracking-tighter leading-none">{resume.name || 'Untitled Document'}</p>
                                            <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mt-2">ID: {resume.id.split('-')[0]}...</p>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/20">
                                                <User size={14} />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest leading-none">{resume.user?.name}</p>
                                                <p className="text-[9px] font-bold text-brand-primary uppercase mt-1">PRO-TIER</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-3 h-3 rounded-sm ${
                                                resume.template === 'neural' ? 'bg-purple-500' : 
                                                resume.template === 'architect' ? 'bg-brand-primary' : 'bg-white/20'
                                            }`} />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-white/60">{resume.template || 'Default'}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2">
                                            {resume.status === 'published' ? (
                                                <CheckCircle2 size={12} className="text-emerald-500" />
                                            ) : (
                                                <Clock size={12} className="text-white/20" />
                                            )}
                                            <span className="text-[10px] font-black uppercase tracking-widest leading-none">
                                                {resume.status || 'Draft'}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 hover:bg-white/10 rounded-xl transition-all text-white/40 hover:text-white">
                                                <Eye size={16} />
                                            </button>
                                            <button className="p-2 hover:bg-white/10 rounded-xl transition-all text-white/40 hover:text-white">
                                                <Download size={16} />
                                            </button>
                                            <button 
                                                onClick={() => {
                                                    if(confirm('Purge this asset?')) {
                                                        import('@inertiajs/react').then(({ router }) => {
                                                            router.delete(route('admin.resumes.delete', resume.id));
                                                        });
                                                    }
                                                }}
                                                className="p-2 hover:bg-red-500/10 rounded-xl transition-all text-white/40 hover:text-red-500"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="mt-8 flex justify-between items-center px-4">
                    <p className="text-[10px] font-black uppercase text-white/20 tracking-widest">
                        Tracking {resumes.from}-{resumes.to} of {resumes.total} assets
                    </p>
                    <div className="flex gap-2">
                        {resumes.links.map((link, i) => (
                            link.url ? (
                                <Link 
                                    key={i}
                                    href={link.url}
                                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                        link.active 
                                        ? 'bg-brand-primary text-slate-950' 
                                        : 'bg-white/5 border border-white/5 text-white/40 hover:bg-white/10'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ) : (
                                <span 
                                    key={i}
                                    className="px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest bg-white/5 border border-white/5 text-white/10 opacity-40 cursor-not-allowed"
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            )
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminResumes;
