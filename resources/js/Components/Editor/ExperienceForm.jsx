import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useResumeStore } from '@/Store/useResumeStore';
import { Plus, Trash2, GripVertical, Briefcase, Sparkles, Loader2 } from 'lucide-react';
import { aiService } from '@/Utils/ai';
import { motion } from 'framer-motion';
import { 
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const SortableExperienceItem = ({ exp, index, removeItem, updateItem }) => {
  const { t } = useTranslation();
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  const handleAIBullets = async () => {
    if (!exp.jobtitle) {
      alert(t('editor.experience.ai.alertEnterJobTitle'));
      return;
    }
    setIsAiGenerating(true);
    try {
      const suggested = await aiService.suggestBulletPoints(exp.jobtitle, exp.description);
      updateItem('experiences', exp.id, { description: suggested });
    } catch (error) {
      console.error("AI Generation failed:", error);
      alert(t('editor.experience.ai.alertFailed'));
    } finally {
      setIsAiGenerating(false);
    }
  };

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: exp.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 'auto',
    opacity: isDragging ? 0.6 : 1,
  };

  return (
    <motion.div 
      ref={setNodeRef}
      style={style}
      layout
      className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 shadow-sm relative group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <button 
            {...attributes} 
            {...listeners}
            className="p-1 text-slate-300 hover:text-slate-500 cursor-grab active:cursor-grabbing transition-colors"
          >
            <GripVertical size={16} />
          </button>
          <span className="px-3 py-1 bg-violet-500/10 text-violet-500 text-[10px] font-black uppercase tracking-widest rounded-full">{t('editor.experience.title')} #{index + 1}</span>
        </div>
        <button 
            onClick={() => removeItem('experiences', exp.id)}
            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all"
        >
            <Trash2 size={16} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
            <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-400">{t('editor.experience.sections.role')}</h4>
            <InputField 
                label={t('editor.experience.fields.jobTitle')} 
                value={exp.jobtitle} 
                onChange={(val) => updateItem('experiences', exp.id, { jobtitle: val })}
                placeholder={t('editor.experience.placeholders.jobTitle')}
            />
            <InputField 
                label={t('editor.experience.fields.company')} 
                value={exp.company} 
                onChange={(val) => updateItem('experiences', exp.id, { company: val })}
                placeholder={t('editor.experience.placeholders.company')}
            />
          </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
            <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-400">{t('editor.experience.sections.location')}</h4>
            <div className="grid grid-cols-2 gap-4">
              <InputField 
                  label={t('editor.experience.fields.location')} 
                  value={exp.location} 
                  onChange={(val) => updateItem('experiences', exp.id, { location: val })}
                  placeholder={t('editor.experience.placeholders.location')}
              />
              <div className="space-y-1.5 flex-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">{t('editor.experience.fields.workType')}</label>
                <select 
                  value={exp.employment_type || ''}
                  onChange={(e) => updateItem('experiences', exp.id, { employment_type: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all cursor-pointer"
                >
                  <option value="">{t('editor.experience.types.select')}</option>
                  <option value="Full-time">{t('editor.experience.types.fulltime')}</option>
                  <option value="Part-time">{t('editor.experience.types.parttime')}</option>
                  <option value="Contract">{t('editor.experience.types.contract')}</option>
                  <option value="Freelance">{t('editor.experience.types.freelance')}</option>
                  <option value="Internship">{t('editor.experience.types.internship')}</option>
                </select>
              </div>
            </div>
          </div>
      </div>
      
      <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
          <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-400">{t('editor.experience.sections.time')}</h4>
          <div className="flex items-center gap-2 mb-2">
            <input 
                type="checkbox"
                id={`current-${exp.id}`}
                checked={exp.current}
                onChange={(e) => updateItem('experiences', exp.id, { current: e.target.checked })}
                className="w-4 h-4 rounded border-slate-300 text-brand-primary focus:ring-brand-primary/20"
            />
            <label htmlFor={`current-${exp.id}`} className="text-[10px] font-black uppercase tracking-widest text-slate-500 cursor-pointer">{t('editor.experience.current')}</label>
          </div>

          <div className="grid grid-cols-2 gap-4">
              <InputField 
                  label={t('editor.experience.fields.startDate')} 
                  value={exp.start_date} 
                  onChange={(val) => updateItem('experiences', exp.id, { start_date: val })}
                  placeholder={t('editor.experience.placeholders.startDate')}
              />
              {!exp.current && (
                <InputField 
                    label={t('editor.experience.fields.endDate')} 
                    value={exp.end_date} 
                    onChange={(val) => updateItem('experiences', exp.id, { end_date: val })}
                    placeholder={t('editor.experience.placeholders.endDate')}
                />
              )}
          </div>
      </div>

      <div className="space-y-1.5">
          <div className="flex items-center justify-between ml-1">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('editor.experience.fields.description')}</label>
            <button
               onClick={handleAIBullets}
               disabled={isAiGenerating}
               className="flex items-center gap-1.5 px-2 py-1 bg-violet-500/10 text-violet-500 hover:bg-violet-500/20 rounded-full text-[9px] font-black uppercase tracking-tighter transition-all disabled:opacity-50"
            >
              {isAiGenerating ? <Loader2 size={10} className="animate-spin" /> : <Sparkles size={10} />}
              {isAiGenerating ? t('editor.experience.ai.generating') : t('editor.experience.ai.button')}
            </button>
          </div>
          <textarea 
              value={exp.description} 
              onChange={(e) => updateItem('experiences', exp.id, { description: e.target.value })}
              rows={4}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all resize-none"
              placeholder={t('editor.experience.placeholders.description')}
          />
      </div>
    </motion.div>
  );
};

const InputField = ({ label, value, onChange, placeholder, type = "text" }) => (
  <div className="space-y-1.5 flex-1">
    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">{label}</label>
    <input 
      type={type}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
    />
  </div>
);

export const ExperienceForm = () => {
  const { t } = useTranslation();
  const { resume, addItem, removeItem, updateItem, reorderItems } = useResumeStore();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const experiences = resume.experiences || [];
      const oldIndex = experiences.findIndex((item) => item.id === active.id);
      const newIndex = experiences.findIndex((item) => item.id === over.id);
      if (oldIndex !== -1 && newIndex !== -1) {
        reorderItems('experiences', arrayMove(experiences, oldIndex, newIndex));
      }
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <DndContext 
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext 
          items={(resume.experiences || []).map(e => e.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-4">
            {(resume.experiences || []).map((exp, index) => (
              <SortableExperienceItem 
                key={exp.id} 
                exp={exp} 
                index={index} 
                removeItem={removeItem}
                updateItem={updateItem}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <button 
        onClick={() => addItem('experiences', { jobtitle: '', company: '', location: '', start_date: '', end_date: '', current: false, description: '' })}
        className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl text-slate-400 hover:border-brand-primary hover:text-brand-primary hover:bg-brand-primary/5 transition-all flex items-center justify-center gap-2 font-black text-xs uppercase tracking-widest"
      >
        <Plus size={18} />
        <span>{t('editor.experience.add')}</span>
      </button>
    </div>
  );
};
