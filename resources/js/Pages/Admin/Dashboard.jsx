import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { 
    Users, 
    FileText, 
    Zap, 
    TrendingUp, 
    ArrowUpRight, 
    Shield, 
    Activity,
    CreditCard,
    Brain,
    Settings,
    Globe,
    Layout
} from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, color, detail }) => (
    <motion.div 
        whileHover={{ y: -4 }}
        className="p-6 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-3xl"
    >
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-2xl bg-${color}/10 border border-${color}/20 text-${color}`}>
                <Icon size={20} />
            </div>
            <div className="text-[10px] font-black uppercase tracking-widest text-white/20 flex items-center gap-1">
                Real-time <Activity size={10} />
            </div>
        </div>
        <div className="space-y-1">
            <h3 className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em]">{title}</h3>
            <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-white italic tracking-tighter">{value}</span>
                {detail && <span className="text-[10px] font-black text-brand-primary">{detail}</span>}
            </div>
        </div>
    </motion.div>
);

const AdminDashboard = ({ stats }) => {
    return (
        <div className="min-h-screen bg-slate-950 text-white selection:bg-brand-primary selection:text-white font-sans">
            <Head title="Civio Terminal — SuperAdmin" />
            
            {/* Admin Header */}
            <header className="px-8 py-6 border-b border-white/5 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50 flex justify-between items-center">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center text-slate-950">
                            <Shield size={18} />
                        </div>
                        <span className="text-sm font-black uppercase tracking-[0.4em] italic">Civio <span className="text-brand-primary">Terminal</span></span>
                    </div>
                    <div className="h-4 w-px bg-white/10" />
                    <nav className="flex gap-8">
                        {['Dashboard', 'Users', 'Resumes', 'AI', 'Billing', 'Translations', 'Templates', 'Settings'].map(tab => (
                            <Link 
                                key={tab}
                                href={route(`admin.${tab.toLowerCase() === 'dashboard' ? 'dashboard' : tab.toLowerCase() === 'ai' ? 'ai' : tab.toLowerCase()}`)}
                                className={`text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:text-brand-primary ${window.location.pathname.includes(tab.toLowerCase()) || (tab === 'Dashboard' && window.location.pathname === '/admin/dashboard') ? 'text-brand-primary' : 'text-white/40'}`}
                            >
                                {tab}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <p className="text-[10px] font-black uppercase text-white tracking-widest leading-none">Admin Mode</p>
                        <p className="text-[8px] font-bold text-emerald-500 uppercase tracking-widest">System Online</p>
                    </div>
                </div>
            </header>

            <main className="p-8 max-w-[1600px] mx-auto space-y-8">
                {/* Hero Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard 
                        title="Global Users" 
                        value={stats.total_users} 
                        icon={Users} 
                        color="blue-500" 
                        detail={`+${stats.growth.length} today`}
                    />
                    <StatCard 
                        title="Resume Logic Generated" 
                        value={stats.total_resumes} 
                        icon={FileText} 
                        color="brand-primary" 
                    />
                    <StatCard 
                        title="AI Neural Tokens" 
                        value={`${(stats.total_tokens / 1000).toFixed(1)}k`} 
                        icon={Zap} 
                        color="purple-500" 
                    />
                    <StatCard 
                        title="Active Subscriptions" 
                        value={stats.revenue.premium_users} 
                        icon={CreditCard} 
                        color="emerald-500" 
                        detail={`${((stats.revenue.premium_users / (stats.total_users || 1)) * 100).toFixed(1)}% Conv.`}
                    />
                </div>

                {/* Navigation Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                    <Link href={route('admin.users')} className="p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:border-brand-primary/50 transition-all group overflow-hidden">
                        <Users className="text-blue-500 mb-4" size={24} />
                        <h3 className="text-xs font-black uppercase italic tracking-tighter text-white/80 group-hover:text-white">Personnel</h3>
                    </Link>

                    <Link href={route('admin.resumes')} className="p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:border-brand-primary/50 transition-all group overflow-hidden">
                        <FileText className="text-brand-primary mb-4" size={24} />
                        <h3 className="text-xs font-black uppercase italic tracking-tighter text-white/80 group-hover:text-white">Forensics</h3>
                    </Link>

                    <Link href={route('admin.templates')} className="p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:border-brand-primary/50 transition-all group overflow-hidden">
                        <Layout className="text-brand-primary mb-4" size={24} />
                        <h3 className="text-xs font-black uppercase italic tracking-tighter text-white/80 group-hover:text-white">Templates</h3>
                    </Link>

                    <Link href={route('admin.ai')} className="p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:border-brand-primary/50 transition-all group overflow-hidden">
                        <Brain className="text-purple-500 mb-4" size={24} />
                        <h3 className="text-xs font-black uppercase italic tracking-tighter text-white/80 group-hover:text-white">Neural</h3>
                    </Link>

                    <Link href={route('admin.billing')} className="p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:border-brand-primary/50 transition-all group overflow-hidden">
                        <CreditCard className="text-emerald-500 mb-4" size={24} />
                        <h3 className="text-xs font-black uppercase italic tracking-tighter text-white/80 group-hover:text-white">Revenue</h3>
                    </Link>

                    <Link href={route('admin.translations')} className="p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:border-brand-primary/50 transition-all group overflow-hidden">
                        <Globe className="text-orange-500 mb-4" size={24} />
                        <h3 className="text-xs font-black uppercase italic tracking-tighter text-white/80 group-hover:text-white">Lexicon</h3>
                    </Link>
                </div>

                {/* Main Dashboard Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Growth Chart */}
                    <div className="lg:col-span-2 p-8 rounded-[2.5rem] bg-white/5 border border-white/5 flex flex-col justify-between aspect-video lg:aspect-auto h-[400px]">
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h2 className="text-xl font-black italic uppercase tracking-tighter">System Growth</h2>
                                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mt-1">Daily user acquisition trajectory</p>
                            </div>
                        </div>
                        
                        <div className="flex-1 flex items-end gap-2 px-4 pb-4">
                            {stats.growth.map((d, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                                    <div 
                                        className="w-full bg-brand-primary/20 hover:bg-brand-primary transition-all rounded-t-lg relative border-t border-brand-primary/40"
                                        style={{ height: `${(d.count / Math.max(...stats.growth.map(x => x.count))) * 100}%` }}
                                    ></div>
                                    <span className="text-[8px] font-black text-white/20 uppercase tracking-widest">{(d.date || '').split('-').slice(1).join('/') || '—'}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Users */}
                    <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/5 flex flex-col">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-xl font-black italic uppercase tracking-tighter">Active Onboarding</h2>
                            <Link href={route('admin.users')} className="text-brand-primary"><ArrowUpRight size={20} /></Link>
                        </div>
                        <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                            {stats.recent_users.map((user, i) => (
                                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center text-[10px] font-black">
                                            {user.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-xs font-black uppercase tracking-widest leading-none">{user.name}</p>
                                            <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em] mt-1">{user.plan}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* System Status Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { label: 'PDF Engine', status: 'Operational', latency: '1.2s' },
                        { label: 'AI Neural Gateway', status: 'Active', latency: '840ms' },
                        { label: 'Cloud Database', status: 'Optimal', latency: '40ms' }
                     ].map(sys => (
                        <div key={sys.label} className="p-6 rounded-3xl bg-white/5 border border-white/5 flex justify-between items-center">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">{sys.label}</p>
                                <p className="text-xs font-black uppercase tracking-widest">{sys.status}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest leading-none">Online</p>
                                <p className="text-[9px] font-bold text-white/20 uppercase mt-1">LAT: {sys.latency}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
