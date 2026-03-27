import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  LayoutDashboard, FileText, CreditCard, User, 
  LogOut, Plus, Search, Bell, Sparkles, Zap, Moon, Sun, X as CloseX, Info, CheckCircle, Mail, Menu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useConfigStore } from '@/Store/useConfigStore';
import { useResumeStore } from '@/Store/useResumeStore';
import { Link, usePage, router } from '@inertiajs/react';

const getSidebarItems = (t) => [
  { id: 'dashboard', label: t('layout.dashboard'), icon: LayoutDashboard, path: '/dashboard' },
  { id: 'templates', label: t('layout.templates'), icon: FileText, path: '/templates' },
  { id: 'cover-letters', label: t('layout.coverLetters'), icon: Mail, path: '/cover-letters' },
  { id: 'subscription', label: t('layout.subscription'), icon: CreditCard, path: '/subscription' },
  { id: 'profile', label: t('layout.settings'), icon: User, path: '/profile' },
];

const MainLayout = ({ children, title }) => {
  const { t } = useTranslation();
  const { auth } = usePage().props;
  const url = usePage().url;
  
  const user = auth.user;
  const { theme, toggleTheme } = useConfigStore();
  const { searchQuery, setSearchQuery } = useResumeStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const sidebarItems = getSidebarItems(t);

  const notifications = [
    { id: 1, title: t('layout.notif1Title'), desc: t('layout.notif1Desc'), icon: Sparkles, color: 'text-indigo-500', time: '2h ago' },
    { id: 2, title: t('layout.notif2Title'), desc: t('layout.notif2Desc'), icon: Info, color: 'text-blue-500', time: '5h ago' },
    { id: 3, title: t('layout.notif3Title'), desc: t('layout.notif3Desc'), icon: CheckCircle, color: 'text-emerald-500', time: t('layout.yesterday') },
  ];

  const logout = () => router.post(route('logout'));

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 font-sans overflow-hidden transition-colors duration-500">
      {/* Mobile Sidebar Toggle Backdrop */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* App Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 w-72 h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-white/5 flex flex-col z-50 transition-all duration-300 transform no-print ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-8 pb-10 flex items-center justify-between group">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => router.visit('/')}>
              <div className="w-11 h-11 bg-gradient-to-br from-brand-primary via-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-brand-primary/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 border border-white/20">
                  <Sparkles size={22} fill="currentColor" className="animate-pulse" />
              </div>
              <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-brand-primary to-indigo-600 dark:from-white dark:via-brand-primary dark:to-indigo-400 uppercase tracking-tighter drop-shadow-sm">CIVIO</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white">
                <CloseX size={20} />
            </button>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = url.startsWith(item.path);
            return (
              <Link
                key={item.id}
                href={item.path}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
                  isActive 
                    ? 'bg-brand-primary/10 text-brand-primary font-black shadow-sm' 
                    : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className={`p-1.5 rounded-lg transition-colors ${isActive ? 'bg-brand-primary/10' : 'group-hover:bg-slate-100 dark:group-hover:bg-white/5'}`}>
                    <Icon size={18} className={isActive ? 'text-brand-primary' : 'group-hover:scale-110 transition-transform'} />
                </div>
                <span className="text-sm tracking-tight">{item.label}</span>
                {isActive && (
                    <motion.div layoutId="active-nav" className="ml-auto w-1 h-4 bg-brand-primary rounded-full shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-6 border-t border-slate-100 dark:border-white/5 space-y-4">
            <div className="p-5 bg-gradient-to-br from-indigo-500/5 to-violet-500/10 dark:from-indigo-500/10 dark:to-violet-500/20 rounded-[28px] border border-indigo-100 dark:border-indigo-500/20 shadow-sm px-5">
                <div className="flex items-center gap-2 mb-2">
                    <Zap size={14} className="text-indigo-500" fill="currentColor" />
                    <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500">{t('layout.memberStatus')}</p>
                </div>
                <p className="text-sm font-black text-slate-900 dark:text-white mb-3">{t('layout.tier', { plan: user?.plan?.toUpperCase() || 'FREE' })}</p>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mb-3">
                    <div className={`h-full bg-brand-primary shadow-[0_0_8px_rgba(99,102,241,0.4)] transition-all`} style={{ width: user?.plan?.toUpperCase() === 'PRO' ? '100%' : '33%' }} />
                </div>
                <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                    {user?.plan?.toUpperCase() === 'PRO' ? t('layout.unlimited') : t('layout.resumesUsed', { count: 3, total: 10 })}
                </p>
            </div>
            
            <button 
                onClick={logout}
                className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/5 rounded-2xl transition-all text-sm font-bold group"
            >
                <LogOut size={18} className="group-hover:scale-110 transition-transform" />
                {t('layout.logout')}
            </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-full flex flex-col overflow-hidden bg-slate-50/50 dark:bg-slate-950 transition-colors duration-500 relative">
        {/* Header */}
        <header className="h-20 bg-white/70 dark:bg-slate-900/70 backdrop-blur-2xl border-b border-slate-200 dark:border-white/5 flex items-center justify-between px-6 lg:px-10 z-30 sticky top-0 transition-colors duration-500 no-print">
            <div className="flex items-center gap-4">
                <button 
                    onClick={() => setIsSidebarOpen(true)}
                    className="lg:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl transition-all"
                >
                    <Menu size={24} />
                </button>
                <h1 className="text-lg lg:text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter truncate">{title}</h1>
            </div>
            
            <div className="flex items-center gap-6">
                <div className="relative group hidden lg:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
                    <input 
                        type="text" 
                        placeholder={t('layout.search')} 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-72 pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-brand-primary/20 rounded-2xl text-xs outline-none focus:ring-4 focus:ring-brand-primary/5 transition-all font-medium whitespace-nowrap text-slate-900 dark:text-white"
                    />
                    {searchQuery && (
                        <button 
                            onClick={() => setSearchQuery('')}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                        >
                            <CloseX size={14} />
                        </button>
                    )}
                </div>

                <div className="flex items-center gap-4 border-l border-slate-200 dark:border-white/10 pl-6 ml-2">
                    <button 
                        onClick={() => setShowNotifications(!showNotifications)}
                        className={`p-2 rounded-xl transition-all relative group ${showNotifications ? 'bg-brand-primary text-white shadow-lg' : 'text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'}`}
                    >
                        <Bell size={18} />
                        {!showNotifications && <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-slate-900 animate-pulse" />}
                    </button>

                    <button 
                        onClick={toggleTheme}
                        className="p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all group"
                    >
                        <Moon size={18} className="hidden dark:block group-hover:-rotate-12 transition-transform" />
                        <Sun size={18} className="block dark:hidden group-hover:rotate-45 transition-transform" />
                    </button>

                    <div className="flex items-center gap-4 pl-3 group cursor-pointer" onClick={() => router.visit('/profile')}>
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-black text-slate-900 dark:text-white truncate max-w-[120px]">{user?.name || 'User'}</p>
                            <div className="flex items-center justify-end gap-1.5">
                                <Zap size={10} className="text-brand-primary" fill="currentColor" />
                                <p className="text-[10px] font-black uppercase text-brand-primary tracking-widest">{t('layout.member', { plan: user?.plan || 'FREE' })}</p>
                            </div>
                        </div>
                        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-primary to-violet-600 p-[2px] shadow-2xl shadow-brand-primary/20 group-hover:shadow-brand-primary/40 group-hover:scale-110 transition-all duration-500">
                            <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 flex items-center justify-center font-black text-brand-primary text-[16px] overflow-hidden border border-white/50">
                                <span className="group-hover:scale-125 transition-transform">
                                  {user?.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : user?.name?.charAt(0)?.toUpperCase() || '?'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>

        {/* Notification Drawer Overlay */}
        <AnimatePresence>
            {showNotifications && (
                <>
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowNotifications(false)}
                        className="absolute inset-x-0 bottom-0 top-20 bg-slate-950/20 backdrop-blur-sm z-20"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        className="absolute top-24 right-10 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 rounded-[32px] shadow-2xl z-40 overflow-hidden flex flex-col max-h-[500px]"
                    >
                        <div className="p-6 border-b border-slate-100 dark:border-white/5 flex items-center justify-between bg-slate-50/50 dark:bg-white/5">
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">{t('layout.notifications')}</h3>
                            <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"><CloseX size={14} /></button>
                        </div>
                        <div className="flex-1 overflow-y-auto no-scrollbar">
                            {notifications.length > 0 ? (
                                <div className="divide-y divide-slate-100 dark:divide-white/5">
                                    {notifications.map((n) => (
                                        <div key={n.id} className="p-5 hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer group">
                                            <div className="flex gap-4">
                                                <div className={`w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 ${n.color} group-hover:scale-110 transition-transform`}>
                                                    <n.icon size={18} />
                                                </div>
                                                <div>
                                                    <div className="flex items-center justify-between mb-0.5">
                                                        <p className="text-xs font-black text-slate-900 dark:text-white uppercase leading-none">{n.title}</p>
                                                        <span className="text-[8px] font-bold text-slate-400 uppercase">{n.time}</span>
                                                    </div>
                                                    <p className="text-[10px] text-slate-500 font-medium leading-relaxed">{n.desc}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-10 text-center">
                                    <Bell size={32} className="mx-auto text-slate-200 dark:text-slate-800 mb-2" />
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('layout.allCaughtUp')}</p>
                                </div>
                            )}
                        </div>
                        <div className="p-4 bg-slate-50 dark:bg-white/5 text-center">
                            <button className="text-[10px] font-black uppercase tracking-widest text-brand-primary hover:underline">{t('layout.markAsRead')}</button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 no-scrollbar">
            {children}
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
