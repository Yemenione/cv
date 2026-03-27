import React from 'react';
import { useTranslation } from 'react-i18next';
import { useResumeStore } from '@/Store/useResumeStore';
import { Plus, Trash2, GripVertical } from 'lucide-react';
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

const SortableEducationItem = ({ edu, index, removeEdu, updateEdu }) => {
  const { t } = useTranslation();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: edu.id });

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
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest rounded-full">{t('editor.education.record')} #{index + 1}</span>
        </div>
        <button 
            onClick={() => removeEdu(edu.id)}
            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all"
        >
            <Trash2 size={16} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
            <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-400">{t('editor.education.sections.academic')}</h4>
            <InputField 
                label={t('editor.education.fields.institution')} 
                value={edu.institution} 
                onChange={(val) => updateEdu(edu.id, 'institution', val)}
                placeholder={t('editor.education.placeholders.institution')}
            />
            <InputField 
                label={t('editor.education.fields.degree')} 
                value={edu.degree} 
                onChange={(val) => updateEdu(edu.id, 'degree', val)}
                placeholder={t('editor.education.placeholders.degree')}
            />
          </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
            <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-400">{t('editor.education.sections.location')}</h4>
            <div className="grid grid-cols-2 gap-4">
              <InputField 
                  label={t('editor.education.fields.location')} 
                  value={edu.location} 
                  onChange={(val) => updateEdu(edu.id, 'location', val)}
                  placeholder={t('editor.education.placeholders.location')}
              />
              <InputField 
                  label={t('editor.education.fields.gpa')} 
                  value={edu.gpa} 
                  onChange={(val) => updateEdu(edu.id, 'gpa', val)}
                  placeholder={t('editor.education.placeholders.gpa')}
              />
            </div>
          </div>
      </div>

      <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
          <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-400">{t('editor.education.sections.timeline')}</h4>
          <div className="grid grid-cols-2 gap-4">
              <InputField 
                  label={t('editor.education.fields.startDate')} 
                  value={edu.start_date} 
                  onChange={(val) => updateEdu(edu.id, 'start_date', val)}
                  placeholder={t('editor.education.placeholders.startDate')}
              />
              <InputField 
                  label={t('editor.education.fields.endDate')} 
                  value={edu.end_date} 
                  onChange={(val) => updateEdu(edu.id, 'end_date', val)}
                  placeholder={t('editor.education.placeholders.endDate')}
              />
          </div>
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

export const EducationForm = () => {
  const { t } = useTranslation();
  const { resume, addItem, removeItem, updateItem, reorderItems } = useResumeStore();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const updateEdu = (id, field, value) => {
    updateItem('education', id, { [field]: value });
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const education = resume.education || [];
      const oldIndex = education.findIndex((item) => item.id === active.id);
      const newIndex = education.findIndex((item) => item.id === over.id);
      if (oldIndex !== -1 && newIndex !== -1) {
        reorderItems('education', arrayMove(education, oldIndex, newIndex));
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
          items={(resume.education || []).map(e => e.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-4">
            {(resume.education || []).map((edu, index) => (
              <SortableEducationItem 
                key={edu.id} 
                edu={edu} 
                index={index} 
                removeEdu={(id) => removeItem('education', id)}
                updateEdu={updateEdu}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <button 
        onClick={() => addItem('education', { degree: '', institution: '', start_date: '', end_date: '' })}
        className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl text-slate-400 hover:border-brand-primary hover:text-brand-primary hover:bg-brand-primary/5 transition-all flex items-center justify-center gap-2 font-black text-xs uppercase tracking-widest"
      >
        <Plus size={18} />
        <span>{t('editor.education.add')}</span>
      </button>
    </div>
  );
};
