import React from 'react';
import { useTranslation } from 'react-i18next';
import { useResumeStore } from '@/Store/useResumeStore';
import { Plus, Trash2, Trophy, GripVertical } from 'lucide-react';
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

const SortableAwardItem = ({ award, index, removeAward, updateAward }) => {
  const { t } = useTranslation();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: award.id });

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
      className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 shadow-sm relative group transition-all"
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
          <span className="px-3 py-1 bg-amber-500/10 text-amber-500 text-[10px] font-black uppercase tracking-widest rounded-full">{t('editor.education.record')} #{index + 1}</span>
        </div>
        <button 
          onClick={() => removeAward(award.id)}
          className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <InputField 
        label={t('editor.awards.fields.title')} 
        value={award.title} 
        onChange={(val) => updateAward(award.id, { title: val })}
        placeholder="e.g. Employee of the Year"
      />

      <div className="grid grid-cols-2 gap-4">
        <InputField 
          label={t('editor.awards.fields.issuer')} 
          value={award.issuer} 
          onChange={(val) => updateAward(award.id, { issuer: val })}
          placeholder="e.g. Google"
        />
        <InputField 
          label={t('editor.awards.fields.date')} 
          value={award.date} 
          onChange={(val) => updateAward(award.id, { date: val })}
          placeholder="e.g. 2023"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">{t('editor.awards.fields.description')}</label>
        <textarea 
          value={award.description} 
          onChange={(e) => updateAward(award.id, { description: e.target.value })}
          rows={2}
          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all resize-none"
          placeholder="Short context..."
        />
      </div>
    </motion.div>
  );
};

export const AwardsForm = () => {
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
      const awards = resume.awards || [];
      const oldIndex = awards.findIndex((item) => item.id === active.id);
      const newIndex = awards.findIndex((item) => item.id === over.id);
      if (oldIndex !== -1 && newIndex !== -1) {
        reorderItems('awards', arrayMove(awards, oldIndex, newIndex));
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
          items={(resume.awards || []).map(a => a.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-4">
            {(resume.awards || []).map((award, index) => (
              <SortableAwardItem 
                key={award.id} 
                award={award} 
                index={index} 
                removeAward={removeItem}
                updateAward={(id, data) => updateItem('awards', id, data)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <button 
        onClick={() => addItem('awards', { title: '', issuer: '', date: '', description: '' })}
        className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl text-slate-400 hover:border-brand-primary hover:text-brand-primary hover:bg-brand-primary/5 transition-all flex items-center justify-center gap-2 font-black text-xs uppercase tracking-widest"
      >
        <Plus size={18} />
        <span>{t('editor.awards.add')}</span>
      </button>
    </div>
  );
};
