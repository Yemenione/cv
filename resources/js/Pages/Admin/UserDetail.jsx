import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { 
    Users, 
    ArrowLeft, 
    Zap, 
    FileText, 
    Clock, 
    Activity, 
    Shield, 
    Mail, 
    Save,
    Trash2,
    AlertTriangle,
    CheckCircle2,
    User as UserIcon,
    RefreshCcw,
    X
} from 'lucide-react';

const UserDetail = ({ user }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const { data, setData, post, delete: destroy, processing, recentlySuccessful, errors } = useForm({
        name: user.name,
        email: user.email,
        role: user.role || 'user',
        plan: user.plan || 'free',
        profile_strength: user.profile_strength || 0
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.users.update', user.id), {
            onSuccess: () => setIsEditing(false)
        });
    };

    const handleDelete = () => {
        destroy(route('admin.users.delete', user.id));
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans">
            <Head title={`Dossier — ${user.name}`} />
            
            {/* Header */}
            <header className="px-8 py-6 border-b border-white/5 bg-slate-950/50 backdrop-blur-xl flex justify-between items-center sticky top-0 z-50">
                <div className="flex items-center gap-6">
                    <Link href={route('admin.users')} className="text-white/40 hover:text-white transition-colors"><ArrowLeft size={20} /></Link>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-brand-primary text-slate-950 flex items-center justify-center text-sm font-black">
                            {user.name.charAt(0)}
                        </div>
                        <div>
                            <h1 className="text-xl font-black uppercase italic tracking-tighter leading-none">{user.name}</h1>
                            <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mt-1.5 flex items-center gap-2">
                                <span className={`w-1.5 h-1.5 rounded-full ${user.plan === 'premium' ? 'bg-emerald-500' : 'bg-white/20'}`} /> {user.role === 'admin' ? 'System Administrator' : 'Standard User'}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button 
                        onClick={() => setIsEditing(!isEditing)}
                        className={`px-6 py-2.5 border rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${isEditing ? 'bg-white/10 border-white/20 text-white' : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'}`}
                    >
                        {isEditing ? <><X size={14} /> Cancel</> : <><Save size={14} /> Modulate Identity</>}
                    </button>
                    <button 
                        onClick={() => setShowDeleteConfirm(true)}
                        className="px-6 py-2.5 bg-red-500/10 border border-red-500/20 rounded-xl text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-500/20 transition-all flex items-center gap-2"
                    >
                        <Trash2 size={14} /> Purge Entity
                    </button>
                </div>
            </header>

            <main className="p-8 max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Management & Metadata */}
                <div className="lg:col-span-4 space-y-8">
                    {/* Management Form */}
                    {isEditing ? (
                        <div className="p-8 rounded-[2.5rem] bg-white/5 border border-brand-primary/20 space-y-6">
                            <div className="flex items-center gap-3 mb-4">
                                <Shield className="text-brand-primary" size={20} />
                                <h3 className="text-[10px] font-black uppercase text-brand-primary tracking-[.3em]">Identity Modulation</h3>
                            </div>
                            <form onSubmit={submit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[8px] font-black uppercase text-white/20 tracking-widest ml-2">Name Vector</label>
                                    <input 
                                        type="text" 
                                        value={data.name} 
                                        onChange={e => setData('name', e.target.value)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-2xl px-4 py-3 text-xs font-bold focus:border-brand-primary outline-none"
                                    />
                                    {errors.name && <p className="text-red-500 text-[8px] font-black uppercase tracking-widest">{errors.name}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[8px] font-black uppercase text-white/20 tracking-widest ml-2">Email Hash</label>
                                    <input 
                                        type="email" 
                                        value={data.email} 
                                        onChange={e => setData('email', e.target.value)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-2xl px-4 py-3 text-xs font-bold focus:border-brand-primary outline-none"
                                    />
                                    {errors.email && <p className="text-red-500 text-[8px] font-black uppercase tracking-widest">{errors.email}</p>}
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[8px] font-black uppercase text-white/20 tracking-widest ml-2">Protocol Role</label>
                                        <select 
                                            value={data.role} 
                                            onChange={e => setData('role', e.target.value)}
                                            className="w-full bg-slate-900 border border-white/10 rounded-2xl px-4 py-3 text-xs font-bold focus:border-brand-primary outline-none appearance-none"
                                        >
                                            <option value="user">USER</option>
                                            <option value="admin">ADMIN</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[8px] font-black uppercase text-white/20 tracking-widest ml-2">Service Tier</label>
                                        <select 
                                            value={data.plan} 
                                            onChange={e => setData('plan', e.target.value)}
                                            className="w-full bg-slate-900 border border-white/10 rounded-2xl px-4 py-3 text-xs font-bold focus:border-brand-primary outline-none appearance-none"
                                        >
                                            <option value="free">FREE</option>
                                            <option value="premium">PREMIUM</option>
                                        </select>
                                    </div>
                                </div>
                                <button 
                                    disabled={processing}
                                    type="submit" 
                                    className="w-full py-4 bg-brand-primary text-slate-950 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:brightness-110 transition-all flex items-center justify-center gap-2"
                                >
                                    {processing ? <RefreshCcw size={14} className="animate-spin" /> : <><Save size={14} /> Sync Changes</>}
                                </button>
                            </form>
                        </div>
                    ) : (
                        <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/5 space-y-8">
                            <div>
                                <h3 className="text-[10px] font-black uppercase text-white/20 tracking-[.3em] mb-4">Account Metadata</h3>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Protocol Tier</span>
                                        <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border ${user.plan === 'premium' ? 'border-emerald-500/20 text-emerald-500' : 'border-white/10 text-white/40'}`}>
                                            {user.plan || 'Free'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Neural Strength</span>
                                        <span className="text-[10px] font-black italic tracking-tighter text-brand-primary">{user.profile_strength}%</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Access Role</span>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-white/80">{user.role || 'USER'}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-8 border-t border-white/5">
                                <h3 className="text-[10px] font-black uppercase text-white/20 tracking-[.3em] mb-4">Global Reach</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
                                        <p className="text-2xl font-black italic text-white tracking-tighter">{user.profile_views || 0}</p>
                                        <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mt-1">Profile Views</p>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
                                        <p className="text-2xl font-black italic text-brand-primary tracking-tighter">{user.resumes.length}</p>
                                        <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mt-1">Assets Minted</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Stats */}
                    <div className="p-8 rounded-[2.5rem] bg-brand-primary text-slate-950 space-y-4 relative overflow-hidden group">
                        <Shield className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform" size={120} />
                        <h3 className="text-sm font-black uppercase italic tracking-tighter leading-tight">Executive Override</h3>
                        <p className="text-[10px] font-bold uppercase tracking-wide leading-relaxed opacity-80">You are currently modulating a level-1 entity. All changes are recorded in the system audit logs.</p>
                        <Link href={route('admin.users')} className="w-full inline-block text-center py-3 bg-slate-950 text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] mt-4 hover:translate-y-[-2px] transition-all">Audit Global Directory</Link>
                    </div>
                </div>

                {/* Activity & Assets (Right) */}
                <div className="lg:col-span-8 space-y-12">
                     {/* Behavioral Timeline */}
                     <section>
                        <div className="flex justify-between items-end mb-8 px-2">
                            <div>
                                <h2 className="text-sm font-black uppercase tracking-[.3em] italic">Engagement Telemetry</h2>
                                <p className="text-[10px] font-bold text-white/20 uppercase tracking-[.2em] mt-1">Direct system interaction logs</p>
                            </div>
                            <Activity className="text-brand-primary" size={18} />
                        </div>
                        <div className="space-y-4">
                            {user.activity_logs?.map((log) => (
                                <div key={log.id} className="p-5 rounded-3xl bg-white/5 border border-white/5 flex items-start gap-4 hover:border-white/20 transition-all">
                                    <div className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-white/20"><Clock size={16} /></div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-white/80">{log.type.replace(/_/g, ' ')}</p>
                                            <span className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em]">{new Date(log.created_at).toLocaleString()}</span>
                                        </div>
                                        <p className="text-xs text-white/40 mt-1 font-bold leading-relaxed">{log.description || 'System event recorded.'}</p>
                                    </div>
                                </div>
                            ))}
                            {(!user.activity_logs || user.activity_logs.length === 0) && (
                                <div className="p-20 text-center rounded-[2.5rem] border border-dashed border-white/10 text-white/20 uppercase tracking-widest font-black text-[10px]">No interactions detected</div>
                            )}
                        </div>
                    </section>

                    {/* Intellectual Assets */}
                    <section>
                         <div className="flex justify-between items-end mb-8 px-2 pt-4 border-t border-white/5">
                            <div>
                                <h2 className="text-sm font-black uppercase tracking-[.3em] italic">Digital Inventory</h2>
                                <p className="text-[10px] font-bold text-white/20 uppercase tracking-[.2em] mt-1">Generated CVs and assets</p>
                            </div>
                            <FileText className="text-brand-primary" size={18} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {user.resumes.map(resume => (
                                <div key={resume.id} className="p-6 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/[0.08] transition-all group">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-500"><FileText size={18} /></div>
                                        <button 
                                            onClick={() => {
                                                if(confirm('Purge asset?')) {
                                                    import('@inertiajs/react').then(({ router }) => {
                                                        router.delete(route('admin.resumes.delete', resume.id));
                                                    });
                                                }
                                            }}
                                            className="p-2 text-white/20 hover:text-red-500 transition-colors"
                                        ><Trash2 size={16} /></button>
                                    </div>
                                    <h4 className="text-xs font-black uppercase tracking-widest leading-none">{resume.name || 'Untitled document'}</h4>
                                    <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest mt-2">ID: {resume.id.split('-')[0]}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>

            {/* Delete Confirmation Overlay */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-[100] flex items-center justify-center p-6">
                    <div className="max-w-md w-full bg-slate-900 border border-white/10 rounded-[3rem] p-10 text-center space-y-6">
                        <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto text-red-500">
                            <AlertTriangle size={40} />
                        </div>
                        <div>
                            <h3 className="text-xl font-black uppercase italic tracking-tighter">Purge Protocol</h3>
                            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-2 leading-relaxed">
                                You are about to permanently decommission entity: <span className="text-white">{user.name}</span>. This action is irreversible and will purge all associated assets.
                            </p>
                        </div>
                        <div className="flex flex-col gap-3">
                            <button 
                                onClick={handleDelete}
                                disabled={processing}
                                className="w-full py-4 bg-red-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all"
                            >
                                {processing ? 'Purging...' : 'Confirm Destruction'}
                            </button>
                            <button 
                                onClick={() => setShowDeleteConfirm(false)}
                                className="w-full py-4 bg-white/5 border border-white/10 text-white/40 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                            >
                                Abort Mission
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserDetail;
