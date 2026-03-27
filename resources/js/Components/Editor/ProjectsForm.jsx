import React from 'react';
import { useTranslation } from 'react-i18next';
import { useResumeStore } from '@/Store/useResumeStore';
import { Plus, Trash2, Layout, Link as LinkIcon, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const InputField = ({ label, value, onChange, placeholder, icon: Icon }) => (
  <div className="space-y-1.5 flex-1">
    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">{label}</label>
    <div className="relative group">
      {Icon && <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 group-focus-within:text-brand-primary transition-colors" />}
      <input 
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full ${Icon ? 'pl-10' : 'px-4'} py-2.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all`}
      />
    </div>
  </div>
);

export const ProjectsForm = () => {
  const { t } = useTranslation();
  const { resume, addItem, removeItem, updateItem } = useResumeStore();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <AnimatePresence>
        {(resume.projects || []).map((project, index) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 shadow-sm relative group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="px-3 py-1 bg-indigo-500/10 text-indigo-500 text-[10px] font-black uppercase tracking-widest rounded-full">{t('editor.projects.title')} #{index + 1}</span>
              <button 
                  onClick={() => removeItem('projects', project.id)}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all"
              >
                  <Trash2 size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
                <InputField 
                    label={t('editor.projects.fields.title')} 
                    value={project.title} 
                    onChange={(val) => updateItem('projects', project.id, { title: val })}
                    placeholder={t('editor.projects.placeholders.title')}
                    icon={Layout}
                />
                <InputField 
                    label={t('editor.projects.fields.link')} 
                    value={project.link} 
                    onChange={(val) => updateItem('projects', project.id, { link: val })}
                    placeholder={t('editor.projects.placeholders.link')}
                    icon={LinkIcon}
                />
            </div>

            <div className="space-y-1.5">
                <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">{t('editor.projects.fields.description')}</label>
                <textarea 
                    value={project.description} 
                    onChange={(e) => updateItem('projects', project.id, { description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all resize-none"
                    placeholder={t('editor.projects.placeholders.description')}
                />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      <button 
        onClick={() => addItem('projects', { title: '', link: '', description: '' })}
        className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl text-slate-400 hover:border-brand-primary hover:text-brand-primary hover:bg-brand-primary/5 transition-all flex items-center justify-center gap-2 font-black text-xs uppercase tracking-widest"
      >
        <Plus size={18} />
        <span>{t('editor.projects.add')}</span>
      </button>
    </div>
  );
};
