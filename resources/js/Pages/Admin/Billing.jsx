import { Head, Link, useForm } from '@inertiajs/react';
import { 
    CreditCard, 
    ArrowLeft, 
    TrendingUp, 
    DollarSign, 
    Users, 
    PieChart, 
    ArrowUpRight, 
    ArrowDownRight,
    Zap,
    Download,
    Filter
} from 'lucide-react';

const MetricCard = ({ title, value, icon: Icon, trend, trendValue }) => (
    <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/5 space-y-4">
        <div className="flex justify-between items-start">
            <div className="p-3 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 text-brand-primary">
                <Icon size={20} />
            </div>
            {trend && (
                <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    {trendValue}%
                </div>
            )}
        </div>
        <div>
            <p className="text-[10px] font-black uppercase text-white/20 tracking-widest">{title}</p>
            <p className="text-3xl font-black italic tracking-tighter mt-1">{value}</p>
        </div>
    </div>
);

const BillingForensics = ({ metrics, distribution, recent_transactions, pricing }) => {
    const { data, setData, post, processing } = useForm({
        monthly: pricing?.monthly || 9.99,
        yearly: pricing?.yearly || 99.99
    });

    const submitPricing = (e) => {
        e.preventDefault();
        post(route('admin.billing.pricing'), {
            preserveScroll: true
        });
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans">
            <Head title="Terminal — Revenue Forensics" />
            
            <header className="px-8 py-6 border-b border-white/5 bg-slate-950/50 backdrop-blur-xl flex justify-between items-center sticky top-0 z-50">
                <div className="flex items-center gap-6">
                    <Link href={route('admin.dashboard')} className="text-white/40 hover:text-white"><ArrowLeft size={20} /></Link>
                    <div className="flex items-center gap-3">
                        <CreditCard className="text-brand-primary" size={24} />
                        <div>
                            <h1 className="text-xl font-black uppercase italic tracking-tighter leading-none">Revenue Forensics</h1>
                            <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.4em] mt-1">Stripe Node Protocol v2.4</p>
                        </div>
                    </div>
                </div>
                <div className="flex gap-4">
                    <button className="flex items-center gap-2 px-6 py-2.5 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                        <Download size={14} /> Export Report
                    </button>
                </div>
            </header>

            <main className="p-8 max-w-[1600px] mx-auto space-y-12">
                {/* Core Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <MetricCard title="Monthly Recurring Revenue" value={`$${metrics.mrr.toLocaleString()}`} icon={DollarSign} trend="up" trendValue={12.4} />
                    <MetricCard title="Avg Revenue Per Entity" value={`$${metrics.arpu.toFixed(2)}`} icon={Zap} trend="up" trendValue={5.2} />
                    <MetricCard title="Plan Conversion" value={`${metrics.conversion_rate.toFixed(1)}%`} icon={Users} trend="down" trendValue={1.1} />
                    <MetricCard title="Estimated Net Churn" value={`${metrics.churn_estimate}%`} icon={TrendingUp} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Revenue Concentration */}
                    <div className="lg:col-span-8 p-10 rounded-[3rem] bg-white/5 border border-white/5">
                        <div className="flex justify-between items-center mb-12">
                            <div>
                                <h2 className="text-sm font-black uppercase tracking-[.4em] italic">Flow Concentration</h2>
                                <p className="text-[10px] font-bold text-white/20 uppercase tracking-[.4em] mt-1">Tier-based revenue distribution</p>
                            </div>
                            <Filter className="text-white/20" size={18} />
                        </div>
                        
                        <div className="h-64 flex items-end gap-12 px-8">
                            <div className="flex-1 flex flex-col items-center gap-4 group">
                                <div className="w-full bg-brand-primary rounded-2xl relative transition-all group-hover:brightness-125" style={{ height: '100%' }}>
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-sm font-black italic tracking-tighter text-brand-primary">${pricing.monthly}</div>
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Premium Protocol</span>
                            </div>
                            <div className="flex-1 flex flex-col items-center gap-4 group">
                                <div className="w-full bg-white/10 rounded-2xl relative transition-all group-hover:bg-white/20" style={{ height: '15%' }}>
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-sm font-black italic tracking-tighter text-white/20">$0.00</div>
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Free Sandbox</span>
                            </div>
                        </div>
                    </div>

                    {/* Subscription Split */}
                    <div className="lg:col-span-4 p-8 rounded-[3rem] bg-slate-900 border border-white/10 flex flex-col justify-center text-center space-y-8">
                        <div className="flex justify-center">
                            <div className="relative w-48 h-48">
                                <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                                    <circle cx="18" cy="18" r="16" fill="none" stroke="#ffffff0a" strokeWidth="4" />
                                    <circle 
                                        cx="18" cy="18" r="16" fill="none" stroke="var(--brand-primary)" strokeWidth="4" 
                                        strokeDasharray={`${metrics.conversion_rate}, 100`}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <p className="text-3xl font-black italic tracking-tighter leading-none">{metrics.conversion_rate.toFixed(1)}%</p>
                                    <p className="text-[8px] font-black uppercase tracking-widest text-white/20 mt-1">Capture Rate</p>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center px-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-brand-primary" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Premium Entities</span>
                                </div>
                                <span className="text-xs font-black italic text-white">{distribution.premium}</span>
                            </div>
                            <div className="flex justify-between items-center px-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-white/10" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Free Entities</span>
                                </div>
                                <span className="text-xs font-black italic text-white">{distribution.free}</span>
                            </div>
                        </div>
                    </div>

                    {/* Pricing Modulation */}
                    <div className="lg:col-span-12 p-8 rounded-[3rem] bg-brand-primary/5 border border-brand-primary/10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Zap size={120} strokeWidth={0.5} />
                        </div>
                        
                        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
                            <div>
                                <h2 className="text-xl font-black uppercase italic tracking-tighter">Revenue Modulation</h2>
                                <p className="text-[10px] font-bold text-white/30 uppercase tracking-[.4em] mt-2">Adjust live subscription tiers</p>
                            </div>

                            <form onSubmit={submitPricing} className="flex flex-col md:flex-row items-center gap-6 bg-slate-900/50 p-6 rounded-[2rem] border border-white/5 backdrop-blur-xl">
                                <div className="space-y-2">
                                    <label className="text-[9px] font-black uppercase tracking-widest text-white/20 ml-4">Monthly ($)</label>
                                    <input 
                                        type="number" 
                                        value={data.monthly}
                                        onChange={e => setData('monthly', e.target.value)}
                                        className="bg-white/5 border border-white/10 rounded-2xl px-6 py-3 text-sm font-black italic outline-none focus:border-brand-primary transition-all w-24"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[9px] font-black uppercase tracking-widest text-white/20 ml-4">Yearly ($)</label>
                                    <input 
                                        type="number" 
                                        value={data.yearly}
                                        onChange={e => setData('yearly', e.target.value)}
                                        className="bg-white/5 border border-white/10 rounded-2xl px-6 py-3 text-sm font-black italic outline-none focus:border-brand-primary transition-all w-32"
                                    />
                                </div>
                                <button 
                                    disabled={processing}
                                    className="px-8 py-4 bg-brand-primary text-slate-950 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(var(--brand-primary-rgb),0.3)]"
                                >
                                    Sync Assets
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Audit Trail */}
                <section>
                    <div className="flex justify-between items-center mb-8 px-2">
                        <div>
                            <h2 className="text-sm font-black uppercase tracking-[.4em] italic">Real-time Ledger</h2>
                            <p className="text-[10px] font-bold text-white/20 uppercase tracking-[.4em] mt-1">Live subscription synchronization</p>
                        </div>
                    </div>

                    <div className="rounded-[2.5rem] bg-white/5 border border-white/5 overflow-hidden">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-white/5 bg-white/[0.02]">
                                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Entity Name</th>
                                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Transaction Event</th>
                                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Quantum</th>
                                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Timestamp</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {recent_transactions.map((user) => (
                                    <tr key={user.id} className="hover:bg-white/[0.01] transition-all">
                                        <td className="px-8 py-6">
                                            <p className="text-sm font-black uppercase tracking-tighter leading-none">{user.name}</p>
                                            <p className="text-[9px] font-bold text-white/20 uppercase mt-1.5">{user.email}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-full text-[8px] font-black uppercase tracking-widest">Premium Activation</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-xs font-black italic text-brand-primary">$9.99</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-white/40">{new Date(user.updated_at).toLocaleString()}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default BillingForensics;
