import React from 'react';
import { useTranslation } from 'react-i18next';
import { useResumeStore } from '@/Store/useResumeStore';
import { Plus, Trash2, Languages } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const LanguagesForm = () => {
  const { t } = useTranslation();
  const { resume, addItem, removeItem, updateItem } = useResumeStore();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <AnimatePresence>
        {(resume.languages || []).map((lang, index) => (
          <motion.div 
            key={lang.id}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center gap-4 shadow-sm group hover:border-brand-primary/30 transition-all"
          >
            <div className="w-10 h-10 bg-rose-500/10 rounded-xl flex items-center justify-center text-rose-500 shrink-0">
              <Languages size={20} />
            </div>
            
            <div className="flex-1 grid grid-cols-2 gap-3">
              <input 
                type="text"
                value={lang.name}
                onChange={(e) => updateItem('languages', lang.id, { name: e.target.value })}
                placeholder={t('editor.languages.placeholder')}
                className="bg-transparent border-none p-0 text-sm font-bold text-slate-700 dark:text-slate-200 focus:ring-0 w-full"
              />
              <select 
                value={lang.proficiency || ''}
                onChange={(e) => updateItem('languages', lang.id, { proficiency: e.target.value })}
                className="bg-transparent border-none p-0 text-[10px] font-black uppercase tracking-widest text-brand-primary focus:ring-0 cursor-pointer"
              >
                <option value="">{t('editor.languages.levels.select')}</option>
                <option value="Native">{t('editor.languages.levels.native')}</option>
                <option value="Fluent">{t('editor.languages.levels.fluent')}</option>
                <option value="Advanced">{t('editor.languages.levels.advanced')}</option>
                <option value="Intermediate">{t('editor.languages.levels.intermediate')}</option>
                <option value="Basic">{t('editor.languages.levels.basic')}</option>
              </select>
            </div>

            <button 
              onClick={() => removeItem('languages', lang.id)}
              className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all"
            >
              <Trash2 size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>

      <button 
        onClick={() => addItem('languages', { name: '', proficiency: '' })}
        className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl text-slate-400 hover:border-brand-primary hover:text-brand-primary hover:bg-brand-primary/5 transition-all flex items-center justify-center gap-2 font-black text-xs uppercase tracking-widest"
      >
        <Plus size={18} />
        <span>{t('editor.languages.add')}</span>
      </button>
    </div>
  );
};
