import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { 
    Users, 
    Shield, 
    MoreVertical, 
    Search, 
    Filter,
    ArrowLeft,
    Mail,
    Calendar,
    Zap
} from 'lucide-react';

const AdminUsers = ({ users }) => {
    const [activeDropdown, setActiveDropdown] = React.useState(null);

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans" onClick={() => setActiveDropdown(null)}>
            <Head title="Terminal — User Management" />
            
            <header className="px-8 py-6 border-b border-white/5 bg-slate-950/50 backdrop-blur-xl flex justify-between items-center sticky top-0 z-50">
                <div className="flex items-center gap-6">
                    <Link href={route('admin.dashboard')} className="text-white/40 hover:text-white"><ArrowLeft size={20} /></Link>
                    <div className="flex items-center gap-3">
                        <Users className="text-brand-primary" size={24} />
                        <h1 className="text-xl font-black uppercase italic tracking-tighter">Personnel Directory</h1>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                        <input 
                            type="text" 
                            placeholder="Search globally..." 
                            className="bg-white/5 border border-white/10 rounded-full pl-10 pr-6 py-2 text-[10px] font-black uppercase tracking-widest focus:border-brand-primary outline-none transition-all w-64"
                        />
                    </div>
                    <button className="p-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all">
                        <Filter size={18} className="text-white/40" />
                    </button>
                </div>
            </header>

            <main className="p-8 max-w-[1600px] mx-auto">
                <div className="rounded-[2.5rem] bg-white/5 border border-white/5 overflow-hidden">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.02]">
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Identity</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Status</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Engagement</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Onboarded</th>
                                <th className="px-8 py-6"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {users.data.map((user) => (
                                <tr key={user.id} className="hover:bg-white/[0.01] transition-all group">
                                    <td className="px-8 py-6">
                                        <Link href={route('admin.users.show', user.id)} className="flex items-center gap-4 hover:opacity-80 transition-opacity">
                                            <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center text-xs font-black">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-black uppercase tracking-tighter leading-none group-hover:text-brand-primary transition-colors">{user.name}</p>
                                                <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mt-1.5 flex items-center gap-2">
                                                    <Mail size={10} /> {user.email}
                                                </p>
                                            </div>
                                        </Link>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border ${
                                            user.plan === 'premium' 
                                            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.1)]' 
                                            : 'bg-white/5 border-white/10 text-white/40'
                                        }`}>
                                            {user.plan || 'Free Tier'}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="text-right">
                                                <p className="text-xs font-black italic tabular-nums leading-none">{(user.profile_strength || 0)}%</p>
                                                <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mt-1">Strength</p>
                                            </div>
                                            <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden">
                                                <div className="h-full bg-brand-primary" style={{ width: `${user.profile_strength}%` }} />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2 text-white/40">
                                            <Calendar size={12} />
                                            <span className="text-[10px] font-black uppercase tracking-widest">{new Date(user.created_at).toLocaleDateString()}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-right relative">
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setActiveDropdown(activeDropdown === user.id ? null : user.id);
                                            }}
                                            className={`p-2 rounded-xl transition-all ${activeDropdown === user.id ? 'bg-brand-primary text-slate-950' : 'text-white/40 hover:bg-white/10 hover:text-white'}`}
                                        >
                                            <MoreVertical size={18} />
                                        </button>
                                        
                                        {activeDropdown === user.id && (
                                            <div className="absolute right-8 top-16 w-48 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl z-[60] overflow-hidden py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                                                <Link 
                                                    href={route('admin.users.show', user.id)}
                                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-[10px] font-black uppercase tracking-widest text-white/60 hover:text-brand-primary hover:bg-white/5 transition-all text-left"
                                                >
                                                    <Shield size={14} /> View Dossier
                                                </Link>
                                                <div className="h-px bg-white/5 my-1" />
                                                <Link 
                                                    href={route('admin.users.delete', user.id)}
                                                    method="delete"
                                                    as="button"
                                                    onBefore={() => confirm('Purge this entity from the local cluster?')}
                                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-[10px] font-black uppercase tracking-widest text-red-500/60 hover:text-red-500 hover:bg-red-500/5 transition-all text-left"
                                                >
                                                    <Zap size={14} /> Purge Entity
                                                </Link>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Simple Pagination */}
                <div className="mt-8 flex justify-between items-center px-4">
                    <p className="text-[10px] font-black uppercase text-white/20 tracking-widest">
                        Showing {users.from}-{users.to} of {users.total} entries
                    </p>
                    <div className="flex gap-2">
                        {users.links.map((link, i) => (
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

export default AdminUsers;
