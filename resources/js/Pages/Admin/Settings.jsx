import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import { 
    Settings as SettingsIcon, 
    ArrowLeft, 
    Save, 
    CreditCard, 
    Mail, 
    Globe,
    ShieldCheck,
    Lock
} from 'lucide-react';
import { motion } from 'framer-motion';

const SettingInput = ({ label, name, value, onChange, type = "text", placeholder }) => (
    <div className="space-y-2">
        <label className="text-[10px] font-black uppercase text-white/40 tracking-widest px-2">{label}</label>
        <div className="relative group">
            <input 
                type={type}
                value={value || ''}
                onChange={e => onChange(name, e.target.value)}
                placeholder={placeholder}
                className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-xs font-bold text-white focus:border-brand-primary outline-none transition-all"
            />
            {type === "password" && <Lock className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20" size={14} />}
        </div>
    </div>
);

const Settings = ({ settings }) => {
    // Flatten settings for useForm
    const initialSettings = {};
    Object.values(settings).flat().forEach(s => {
        initialSettings[s.key] = s.value;
    });

    const { data, setData, post, processing, recentlySuccessful } = useForm({
        settings: initialSettings
    });

    const handleSettingChange = (key, value) => {
        setData('settings', {
            ...data.settings,
            [key]: value
        });
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.settings.update'), { preserveScroll: true });
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans">
            <Head title="Terminal — System Parameters" />
            
            <header className="px-8 py-6 border-b border-white/5 bg-slate-950/50 backdrop-blur-xl flex justify-between items-center sticky top-0 z-50">
                <div className="flex items-center gap-6">
                    <Link href={route('admin.dashboard')} className="text-white/40 hover:text-white"><ArrowLeft size={20} /></Link>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary">
                            <SettingsIcon size={24} />
                        </div>
                        <div>
                            <h1 className="text-xl font-black uppercase italic tracking-tighter leading-none">System Parameters</h1>
                            <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.4em] mt-1">Infrastructure Configuration Hub</p>
                        </div>
                    </div>
                </div>
                
                <button 
                    onClick={submit}
                    disabled={processing}
                    className="px-8 py-3 bg-white text-slate-950 text-[10px] font-black uppercase tracking-[0.3em] rounded-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
                >
                    {processing ? 'SYNCING...' : recentlySuccessful ? 'PARAMETERS VERIFIED' : (
                        <><Save size={16} /> Update Infrastructure</>
                    )}
                </button>
            </header>

            <main className="p-8 max-w-[1200px] mx-auto space-y-16 pb-32">
                {/* Stripe Configuration */}
                <section className="space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                            <CreditCard size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-black uppercase italic tracking-tighter leading-none">Payment Gateway</h2>
                            <p className="text-[9px] font-black text-white/20 uppercase tracking-widest mt-1">Stripe API Integration Layer</p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <SettingInput 
                            label="Public Key"
                            name="stripe_public_key"
                            value={data.settings.stripe_public_key}
                            onChange={handleSettingChange}
                            placeholder="pk_test_..."
                        />
                        <SettingInput 
                            label="Secret Key"
                            name="stripe_secret_key"
                            value={data.settings.stripe_secret_key}
                            onChange={handleSettingChange}
                            type="password"
                            placeholder="sk_test_..."
                        />
                        <SettingInput 
                            label="Webhook Secret"
                            name="stripe_webhook_secret"
                            value={data.settings.stripe_webhook_secret}
                            onChange={handleSettingChange}
                            type="password"
                            placeholder="whsec_..."
                        />
                    </div>
                </section>

                <div className="h-px bg-white/5 w-full" />

                {/* Mail Configuration */}
                <section className="space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-500 border border-blue-500/20">
                            <Mail size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-black uppercase italic tracking-tighter leading-none">Mail Engine</h2>
                            <p className="text-[9px] font-black text-white/20 uppercase tracking-widest mt-1">Transactional Communication SMTP</p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-2">
                            <SettingInput 
                                label="SMTP Host"
                                name="mail_host"
                                value={data.settings.mail_host}
                                onChange={handleSettingChange}
                                placeholder="smtp.mailtrap.io"
                            />
                        </div>
                        <SettingInput 
                            label="Port"
                            name="mail_port"
                            value={data.settings.mail_port}
                            onChange={handleSettingChange}
                            placeholder="587"
                        />
                        <SettingInput 
                            label="Username"
                            name="mail_username"
                            value={data.settings.mail_username}
                            onChange={handleSettingChange}
                        />
                        <SettingInput 
                            label="Password"
                            name="mail_password"
                            value={data.settings.mail_password}
                            onChange={handleSettingChange}
                            type="password"
                        />
                        <SettingInput 
                            label="Encryption"
                            name="mail_encryption"
                            value={data.settings.mail_encryption}
                            onChange={handleSettingChange}
                            placeholder="tls"
                        />
                         <div className="md:col-span-3 grid grid-cols-2 gap-8 pt-4">
                            <SettingInput 
                                label="From Address"
                                name="mail_from_address"
                                value={data.settings.mail_from_address}
                                onChange={handleSettingChange}
                                placeholder="hello@civio.ai"
                            />
                            <SettingInput 
                                label="From Name"
                                name="mail_from_name"
                                value={data.settings.mail_from_name}
                                onChange={handleSettingChange}
                                placeholder="Civio Concierge"
                            />
                        </div>
                    </div>
                </section>

                <div className="h-px bg-white/5 w-full" />

                {/* General/Global */}
                <section className="space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-orange-500/10 text-orange-500 border border-orange-500/20">
                            <Globe size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-black uppercase italic tracking-tighter leading-none">Global Awareness</h2>
                            <p className="text-[9px] font-black text-white/20 uppercase tracking-widest mt-1">App Environment & Metadata</p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <SettingInput 
                            label="Application URL"
                            name="app_url"
                            value={data.settings.app_url}
                            onChange={handleSettingChange}
                            placeholder="https://civio.ai"
                        />
                         <SettingInput 
                            label="Maintenance Mode Message"
                            name="maintenance_msg"
                            value={data.settings.maintenance_msg}
                            onChange={handleSettingChange}
                        />
                    </div>
                </section>
                
                <div className="p-8 rounded-[2rem] bg-amber-500/5 border border-amber-500/20 flex gap-6 items-start">
                    <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500">
                        <ShieldCheck size={24} />
                    </div>
                    <div className="space-y-2">
                        <h4 className="text-sm font-black uppercase tracking-widest text-amber-500">Infrastructure Safety Notice</h4>
                        <p className="text-xs font-bold text-white/60 leading-relaxed max-w-3xl">
                            Updating these parameters will affect live production systems immediately. Ensure that API keys and SMTP credentials are valid before synchronization. Failures in payment gateways or mail engines can lead to loss of revenue or broken user flows.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Settings;
