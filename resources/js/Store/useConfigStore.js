import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useConfigStore = create(
  persist(
    (set, get) => ({
      theme: 'dark',
      user: {
        id: 'shihab-jules-real',
        name: 'Shihab Jules',
        email: 'shihab.jules@gmail.com',
        phone: '+1 (555) 123-4567',
        role: 'Senior Software Engineer & UI/UX Expert',
        bio: 'Expert developer specialized in high-performance web applications and AI-driven user experiences. Building the future of professional resume design.',
        plan: 'PRO',
        avatar: 'SJ',
        memberSince: 'March 2024'
      },
      stats: {
        totalResumes: '1',
        profileViews: '1,240',
        appDownloads: '48',
        daysPremium: '128',
      },
      settings: {
        notifications: { email: true, tips: true, security: true },
        privacy: 'public',
        language: 'en'
      },
      billing: [
        { id: 'INV-2024-001', date: '2024-03-15', amount: '$129.99', status: 'Paid', method: 'Visa •••• 4242' }
      ],

      setTheme: (theme) => {
        set({ theme });
        document.documentElement.classList.toggle('dark', theme === 'dark');
      },

      updateUser: (userData) => set((state) => ({ user: { ...state.user, ...userData } })),
      
      logout: () => {
        localStorage.removeItem('auth-storage');
        window.location.href = '/login';
      }
    }),
    { name: 'civio-config' }
  )
);
