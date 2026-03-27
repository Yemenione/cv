import React from 'react';
import { useTranslation } from 'react-i18next';
import { useResumeStore } from '@/Store/useResumeStore';
import { Plus, Trash2, Heart } from 'lucide-react';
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

export const VolunteerForm = () => {
    const { t } = useTranslation();
    const { resume, addItem, removeItem, updateItem } = useResumeStore();

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
            <div className="space-y-4">
                {(resume.volunteer || []).map((vol, index) => (
                    <motion.div 
                        key={vol.id} 
                        layout 
                        className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 shadow-sm relative group"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <span className="px-3 py-1 bg-red-500/10 text-red-500 text-[10px] font-black uppercase tracking-widest rounded-full">{t('editor.education.record')} #{index + 1}</span>
                            <button 
                                onClick={() => removeItem('volunteer', vol.id)}
                                className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>

                        <InputField 
                            label={t('editor.volunteer.fields.role')} 
                            value={vol.role} 
                            onChange={(val) => updateItem('volunteer', vol.id, { role: val })}
                            placeholder="e.g. Volunteer Teacher"
                        />
                        
                        <InputField 
                            label={t('editor.volunteer.fields.organization')} 
                            value={vol.organization} 
                            onChange={(val) => updateItem('volunteer', vol.id, { organization: val })}
                            placeholder="e.g. Red Cross"
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <InputField 
                                label={t('editor.volunteer.fields.startDate')} 
                                value={vol.startDate} 
                                onChange={(val) => updateItem('volunteer', vol.id, { startDate: val })}
                                placeholder="e.g. 2022"
                            />
                            <InputField 
                                label={t('editor.volunteer.fields.endDate')} 
                                value={vol.endDate} 
                                onChange={(val) => updateItem('volunteer', vol.id, { endDate: val })}
                                placeholder="e.g. 2023"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">{t('editor.volunteer.fields.description')}</label>
                            <textarea 
                                value={vol.description} 
                                onChange={(e) => updateItem('volunteer', vol.id, { description: e.target.value })}
                                rows={2}
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all resize-none"
                                placeholder="..."
                            />
                        </div>
                    </motion.div>
                ))}
            </div>

            <button 
                onClick={() => addItem('volunteer', { role: '', organization: '', startDate: '', endDate: '', description: '' })}
                className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl text-slate-400 hover:border-brand-primary hover:text-brand-primary hover:bg-brand-primary/5 transition-all flex items-center justify-center gap-2 font-black text-xs uppercase tracking-widest"
            >
                <Plus size={18} />
                <span>{t('editor.volunteer.add')}</span>
            </button>
        </div>
    );
};
