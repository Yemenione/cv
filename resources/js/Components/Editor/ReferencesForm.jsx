import React from 'react';
import { useTranslation } from 'react-i18next';
import { useResumeStore } from '@/Store/useResumeStore';
import { Plus, Trash2, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const InputField = ({ label, value, onChange, placeholder, type = "text" }) => (
  <div className="space-y-1.5 flex-1">
    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">{label}</label>
    <input 
      type={type}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
    />
  </div>
);

export const ReferencesForm = () => {
    const { t } = useTranslation();
    const { resume, addItem, removeItem, updateItem } = useResumeStore();

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
            <div className="space-y-4">
                {(resume.references || []).map((ref, index) => (
                    <motion.div 
                        key={ref.id} 
                        layout 
                        className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 shadow-sm relative group"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <span className="px-3 py-1 bg-indigo-500/10 text-indigo-500 text-[10px] font-black uppercase tracking-widest rounded-full">{t('editor.education.record')} #{index + 1}</span>
                            <button 
                                onClick={() => removeItem('references', ref.id)}
                                className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>

                        <InputField 
                            label={t('editor.references.fields.name')} 
                            value={ref.name} 
                            onChange={(val) => updateItem('references', ref.id, { name: val })}
                            placeholder="e.g. John Doe"
                        />
                        
                        <InputField 
                            label={t('editor.references.fields.role')} 
                            value={ref.role} 
                            onChange={(val) => updateItem('references', ref.id, { role: val })}
                            placeholder="e.g. Former Manager"
                        />

                        <InputField 
                            label={t('editor.references.fields.company')} 
                            value={ref.company} 
                            onChange={(val) => updateItem('references', ref.id, { company: val })}
                            placeholder="e.g. Tech Corp"
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <InputField 
                                label={t('editor.references.fields.phone')} 
                                value={ref.phone} 
                                onChange={(val) => updateItem('references', ref.id, { phone: val })}
                                placeholder="+1..."
                            />
                            <InputField 
                                label={t('editor.references.fields.email')} 
                                value={ref.email} 
                                onChange={(val) => updateItem('references', ref.id, { email: val })}
                                placeholder="john@company.com"
                            />
                        </div>
                    </motion.div>
                ))}
            </div>

            <button 
                onClick={() => addItem('references', { name: '', role: '', company: '', phone: '', email: '' })}
                className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl text-slate-400 hover:border-brand-primary hover:text-brand-primary hover:bg-brand-primary/5 transition-all flex items-center justify-center gap-2 font-black text-xs uppercase tracking-widest"
            >
                <Plus size={18} />
                <span>{t('editor.references.add')}</span>
            </button>
        </div>
    );
};
