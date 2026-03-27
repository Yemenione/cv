import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useResumeStore } from '@/Store/useResumeStore';
import { Plus, Trash2, Sparkles, Brain } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SkillsForm = () => {
  const { t } = useTranslation();
  const { resume, addItem, removeItem, updateItem } = useResumeStore();
  const [newSkill, setNewSkill] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    addItem('skills', { name: newSkill, level: 'Intermediate' });
    setNewSkill('');
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      {/* Quick Add Input */}
      <form onSubmit={handleAdd} className="relative group">
        <Brain className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
        <input 
          type="text"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          placeholder={t('editor.skills.placeholder')}
          className="w-full pl-12 pr-24 py-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all shadow-sm"
        />
        <button 
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-brand-primary text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-brand-primary/90 transition-all active:scale-95 shadow-lg shadow-brand-primary/20"
        >
          {t('editor.skills.add')}
        </button>
      </form>

      {/* Skills List */}
      <div className="grid grid-cols-1 gap-3">
        <AnimatePresence>
          {(resume.skills || []).map((skill) => (
            <motion.div 
              key={skill.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="group p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center justify-between shadow-sm hover:border-brand-primary/30 transition-all"
            >
              <div className="flex-1 flex items-center gap-4">
                <div className="w-8 h-8 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-500">
                  <Sparkles size={16} />
                </div>
                <div className="flex-1">
                  <input 
                    type="text"
                    value={skill.name}
                    onChange={(e) => updateItem('skills', skill.id, { name: e.target.value })}
                    className="bg-transparent border-none p-0 text-sm font-bold text-slate-700 dark:text-slate-200 focus:ring-0 w-full"
                  />
                  <div className="flex gap-2 mt-1">
                    {[
                      { key: 'basic', label: t('editor.skills.levels.basic') },
                      { key: 'intermediate', label: t('editor.skills.levels.intermediate') },
                      { key: 'advanced', label: t('editor.skills.levels.advanced') },
                      { key: 'expert', label: t('editor.skills.levels.expert') }
                    ].map((lvl) => (
                      <button
                        key={lvl.key}
                        onClick={() => updateItem('skills', skill.id, { level: lvl.key.charAt(0).toUpperCase() + lvl.key.slice(1) })}
                        className={`text-[8px] font-black uppercase tracking-tighter px-2 py-0.5 rounded-full transition-all ${
                          skill.level?.toLowerCase() === lvl.key 
                            ? 'bg-brand-primary text-white shadow-glow' 
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        {lvl.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <button 
                onClick={() => removeItem('skills', skill.id)}
                className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all"
              >
                <Trash2 size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {(resume.skills || []).length === 0 && (
        <div className="text-center py-12 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-3xl">
          <Brain size={32} className="mx-auto text-slate-200 mb-3" />
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{t('editor.skills.noSkills')}</p>
        </div>
      )}
    </div>
  );
};
