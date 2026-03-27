import React from 'react';
import { useResumeStore } from '@/Store/useResumeStore';
import { GripVertical, Eye, EyeOff, LayoutTemplate } from 'lucide-react';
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

const SortableSectionItem = ({ id, active, onToggle }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 'auto',
    opacity: isDragging ? 0.6 : 1,
  };

  const label = id.charAt(0).toUpperCase() + id.slice(1);

  return (
    <div 
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm group transition-all ${isDragging ? 'scale-105 shadow-xl ring-2 ring-brand-primary/20' : ''}`}
    >
      <div className="flex items-center gap-3">
        <button 
          {...attributes} 
          {...listeners}
          className="p-1 text-slate-300 hover:text-slate-500 cursor-grab active:cursor-grabbing"
        >
          <GripVertical size={16} />
        </button>
        <span className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">{label}</span>
      </div>
      
      <button 
        onClick={() => onToggle(id)}
        className={`p-2 rounded-xl transition-all ${active ? 'text-brand-primary bg-brand-primary/5' : 'text-slate-300 hover:text-slate-400'}`}
      >
        {active ? <Eye size={16} /> : <EyeOff size={16} />}
      </button>
    </div>
  );
};

export const SectionReorderPanel = () => {
  const { resume, reorderSections, updateResume } = useResumeStore();
  const section_order = resume?.section_order || [];
  const hidden_sections = resume?.hidden_sections || [];

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = section_order.indexOf(active.id);
      const newIndex = section_order.indexOf(over.id);
      reorderSections(arrayMove(section_order, oldIndex, newIndex));
    }
  };

  const toggleSection = (id) => {
    const isHidden = hidden_sections.includes(id);
    const newHidden = isHidden 
      ? hidden_sections.filter(s => s !== id)
      : [...hidden_sections, id];
    updateResume(resume.id, { hidden_sections: newHidden });
  };

  return (
    <div className="space-y-6" id="section-reorder-panel">
      <div className="flex items-center justify-between mb-4">
          <LayoutTemplate size={16} className="text-brand-primary" />
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Section Hierarchy</h3>
      </div>
      
      <DndContext 
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext 
          items={section_order}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {section_order.filter(id => id !== 'personal').map((id) => (
              <SortableSectionItem 
                key={id} 
                id={id} 
                active={!hidden_sections.includes(id)}
                onToggle={toggleSection}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <p className="text-[10px] text-slate-400 italic text-center px-4">
        Drag and drop to rearrange sections. Use the eye icon to hide/show sections on your CV.
      </p>
    </div>
  );
};
