import React from 'react';
import { useResumeStore } from '@/Store/useResumeStore';

/**
 * Wrapper for template sections that allows the user to click 
 * and jump to the corresponding edit form in the sidebar.
 */
export const EditableSection = ({ children, sectionId, className = "" }) => {
    const { resume, setActiveTab, reorderSections } = useResumeStore();
    
    const moveSection = (direction) => {
        const order = [...(resume.section_order || [])];
        const index = order.indexOf(sectionId);
        if (index === -1) return;
        
        const newIndex = direction === 'up' ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= order.length) return;
        
        const temp = order[index];
        order[index] = order[newIndex];
        order[newIndex] = temp;
        reorderSections(order);
    };

    return (
        <div 
            onClick={(e) => {
                e.stopPropagation();
                setActiveTab(sectionId);
            }}
            className={`cursor-pointer hover:ring-2 hover:ring-brand-primary/30 hover:bg-brand-primary/[0.02] rounded-xl transition-all p-2 -m-2 group/editable relative ${className}`}
        >
            {/* Premium Floating Controls (Left Side) */}
            <div className="absolute -left-4 top-2 flex flex-col items-center gap-2 opacity-0 group-hover/editable:opacity-100 transition-all duration-300 z-50 pointer-events-auto translate-x-2 group-hover/editable:translate-x-0">
                {/* Vertical Reorder Handle (Glassmorphism) */}
                <div className="flex flex-col bg-white/80 backdrop-blur-md shadow-2xl rounded-lg border border-white/50 overflow-hidden ring-1 ring-black/5">
                    <button 
                        onClick={(e) => { e.stopPropagation(); moveSection('up'); }}
                        className="p-1.5 hover:bg-brand-primary/10 text-slate-400 hover:text-brand-primary transition-colors border-b border-slate-100 disabled:opacity-30"
                        title="Move Up"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
                    </button>
                    <button 
                        onClick={(e) => { e.stopPropagation(); moveSection('down'); }}
                        className="p-1.5 hover:bg-brand-primary/10 text-slate-400 hover:text-brand-primary transition-colors disabled:opacity-30"
                        title="Move Down"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </button>
                </div>

                {/* Vertical Label */}
                <div className="bg-brand-primary/90 backdrop-blur-sm text-white text-[7px] font-black uppercase px-1.5 py-3 rounded-md shadow-xl whitespace-nowrap select-none pointer-events-none [writing-mode:vertical-lr] rotate-180">
                    {sectionId}
                </div>
            </div>
            {children}
        </div>
    );
};

/**
 * Wrapper for individual text fields that allows direct inline editing.
 * Syncs changes back to the store on blur.
 */
export const InlineEditable = ({ value, onSave, placeholder = "Click to edit...", className = "", multiline = false }) => {
    const handleBlur = (e) => {
        const newValue = e.target.innerText.trim();
        if (newValue !== value) {
            onSave(newValue);
        }
    };

    const handleKeyDown = (e) => {
        if (!multiline && e.key === 'Enter') {
            e.preventDefault();
            e.target.blur();
        }
    };

    return (
        <span
            contentEditable
            suppressContentEditableWarning
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className={`
                inline-block min-w-[20px] outline-none transition-all
                hover:bg-brand-primary/[0.05] focus:bg-brand-primary/[0.08] 
                focus:ring-2 focus:ring-brand-primary/20 rounded-md px-1 -mx-1
                empty:before:content-[attr(data-placeholder)] empty:before:text-slate-300
                ${className}
            `}
            data-placeholder={placeholder}
        >
            {value}
        </span>
    );
};
