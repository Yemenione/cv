import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  User, Briefcase, GraduationCap, Trophy, 
  Languages, Layout, Settings, Search, 
  ChevronRight, Sparkles, Heart, Users, Palette, X as CloseX
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useResumeStore } from '@/Store/useResumeStore';
import { PersonalInfoForm } from '@/Components/Editor/PersonalInfoForm';
import { ExperienceForm } from '@/Components/Editor/ExperienceForm';
import { EducationForm } from '@/Components/Editor/EducationForm';
import { SkillsForm } from '@/Components/Editor/SkillsForm';
import { ProjectsForm } from '@/Components/Editor/ProjectsForm';
import { LanguagesForm } from '@/Components/Editor/LanguagesForm';
import { CertificationsForm } from '@/Components/Editor/CertificationsForm';
import { AwardsForm } from '@/Components/Editor/AwardsForm';
import { VolunteerForm } from '@/Components/Editor/VolunteerForm';
import { ReferencesForm } from '@/Components/Editor/ReferencesForm';
import { CustomSectionsForm } from '@/Components/Editor/CustomSectionsForm';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { DesignPanel } from '@/Components/Editor/DesignPanel';

const cn = (...args) => twMerge(clsx(args));

const getTabs = (t) => [
  { id: 'personal', label: t('editor.sidebar.personal'), icon: User, color: 'text-blue-500' },
  { id: 'design', label: t('editor.sidebar.design'), icon: Palette, color: 'text-indigo-500' },
  { id: 'experience', label: t('editor.sidebar.experience'), icon: Briefcase, color: 'text-violet-500' },
  { id: 'education', label: t('editor.sidebar.education'), icon: GraduationCap, color: 'text-emerald-500' },
  { id: 'skills', label: t('editor.sidebar.skills'), icon: Sparkles, color: 'text-amber-500' },
  { id: 'projects', label: t('editor.sidebar.projects'), icon: Layout, color: 'text-indigo-500' },
  { id: 'languages', label: t('editor.sidebar.languages'), icon: Languages, color: 'text-rose-500' },
  { id: 'certifications', label: t('editor.sidebar.certifications'), icon: Settings, color: 'text-slate-500' },
  { id: 'awards', label: t('editor.sidebar.awards'), icon: Trophy, color: 'text-cyan-500' },
  { id: 'volunteer', label: t('editor.sidebar.volunteer'), icon: Heart, color: 'text-red-500' },
  { id: 'references', label: t('editor.sidebar.references'), icon: Users, color: 'text-indigo-600' },
  { id: 'custom', label: t('editor.sidebar.custom'), icon: Sparkles, color: 'text-brand-primary' },
];

export const PremiumSidebar = ({ onCollapse }) => {
  const { t } = useTranslation();
  const { resume, activeTab, setActiveTab } = useResumeStore();
  const [searchQuery, setSearchQuery] = useState('');
  
  const tabs = getTabs(t);

  const renderForm = () => {
    switch(activeTab) {
      case 'personal': return <PersonalInfoForm />;
      case 'design': return <DesignPanel />;
      case 'experience': return <ExperienceForm />;
      case 'education': return <EducationForm />;
      case 'skills': return <SkillsForm />;
      case 'projects': return <ProjectsForm />;
      case 'languages': return <LanguagesForm />;
      case 'certifications': return <CertificationsForm />;
      case 'awards': return <AwardsForm />;
      case 'volunteer': return <VolunteerForm />;
      case 'references': return <ReferencesForm />;
      case 'custom': return <CustomSectionsForm />;
      default: return <div className="p-8 text-center text-slate-400 font-bold uppercase tracking-widest text-xs">{t('editor.sidebar.sectionInProgress')}</div>;
    }
  };

  return (
    <div className="w-full lg:w-[420px] h-full bg-white dark:bg-slate-950 flex shadow-premium z-10 border-r border-slate-200 dark:border-slate-800">
      {/* Mini Navigation (Icons Only) */}
      <div className="w-20 flex-shrink-0 flex flex-col items-center py-6 border-r border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/20 overflow-y-auto no-scrollbar">
        <div className="space-y-4 pb-20">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "p-3.5 rounded-2xl transition-all duration-300 relative group",
                  isActive 
                    ? "bg-brand-primary text-white shadow-glow" 
                    : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-white dark:hover:bg-white/5"
                )}
                title={tab.label}
              >
                <Icon size={20} />
                {isActive && (
                  <motion.div 
                    layoutId="active-dot"
                    className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-4 bg-brand-primary rounded-full"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-white dark:bg-slate-950">
        <div className="p-6 pb-2">
            <div className="flex items-start justify-between mb-1">
                <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
                    {tabs.find(t => t.id === activeTab)?.label}
                </h2>
                <button 
                  onClick={onCollapse}
                  className="p-2 -mr-2 bg-slate-50 dark:bg-white/5 text-slate-400 hover:text-brand-primary rounded-xl transition-all"
                  title="Collapse Editor"
                >
                  <CloseX size={18} />
                </button>
            </div>
            <p className="text-xs text-slate-500 font-medium mb-6">{t('editor.sidebar.completeDetails')}</p>
            
            <div className="relative group mb-6">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
                <input 
                    type="text" 
                    placeholder={t('editor.sidebar.quickFind')} 
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-brand-primary/10 transition-all outline-none"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-12 no-scrollbar">
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                >
                    {renderForm()}
                </motion.div>
            </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
