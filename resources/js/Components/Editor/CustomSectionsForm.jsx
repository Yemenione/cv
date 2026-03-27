import React from 'react';
import { useTranslation } from 'react-i18next';
import { useResumeStore } from '@/Store/useResumeStore';
import { Plus, Trash2, GripVertical, Layout, Type } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CustomItem = ({ sectionId, item, onRemove, onUpdate }) => {
  const { t } = useTranslation();
  return (
    <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800 group/item">
      <GripVertical size={14} className="text-slate-300 pointer-events-none" />
      <textarea 
        value={item.text || ''}
        onChange={(e) => onUpdate(sectionId, item.id, { text: e.target.value })}
        placeholder={t('editor.custom.fields.description')}
        className="flex-1 bg-transparent border-none text-sm focus:ring-0 outline-none p-0 resize-none no-scrollbar h-auto min-h-[20px]"
        rows={1}
      />
      <button 
        onClick={() => onRemove(sectionId, item.id)}
        className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-all opacity-0 group-hover/item:opacity-100"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
};

export const CustomSectionsForm = () => {
  const { t } = useTranslation();
  const { 
    resume, 
    addCustomSection, 
    removeCustomSection, 
    updateCustomSection,
    addCustomSectionItem,
    removeCustomSectionItem,
    updateCustomSectionItem
  } = useResumeStore();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-20">
      
      <AnimatePresence mode="popLayout">
        {(resume.custom_sections || []).map((section) => (
          <motion.div 
            key={section.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[32px] space-y-6 shadow-sm relative group"
          >
            {/* Section Header (Rename/Delete) */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-8 h-8 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <Type size={16} />
                </div>
                <input 
                  type="text"
                  value={section.title}
                  onChange={(e) => updateCustomSection(section.id, { title: e.target.value })}
                  className="bg-transparent border-none text-sm font-black uppercase tracking-tight focus:ring-0 outline-none p-0 flex-1"
                  placeholder={t('editor.custom.fields.name')}
                />
              </div>
              <button 
                onClick={() => removeCustomSection(section.id)}
                className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all"
              >
                <Trash2 size={18} />
              </button>
            </div>

            {/* Section Items */}
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {(section.items || []).map((item) => (
                  <motion.div key={item.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                    <CustomItem 
                      sectionId={section.id} 
                      item={item} 
                      onRemove={removeCustomSectionItem}
                      onUpdate={updateCustomSectionItem}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
              
              <button 
                onClick={() => addCustomSectionItem(section.id)}
                className="w-full py-2.5 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-slate-400 hover:border-brand-primary hover:text-brand-primary hover:bg-brand-primary/5 transition-all flex items-center justify-center gap-2 font-bold text-[10px] uppercase tracking-widest"
              >
                <Plus size={14} />
                <span>{t('editor.custom.fields.addItem')}</span>
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {(resume.custom_sections || []).length === 0 && (
        <div className="text-center py-10 px-6 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-[40px] space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-400 mx-auto">
            <Layout size={24} />
          </div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">{t('editor.custom.empty.title')}</h4>
          <p className="text-xs text-slate-400 leading-relaxed">{t('editor.custom.empty.description')}</p>
        </div>
      )}

      <button 
        onClick={() => addCustomSection(t('editor.custom.fields.name'))}
        className="w-full py-5 bg-brand-primary text-white rounded-[32px] shadow-lg shadow-brand-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 font-black text-xs uppercase tracking-widest"
      >
        <Plus size={20} />
        <span>{t('editor.custom.add')}</span>
      </button>
    </div>
  );
};
