import React from 'react';
import { useResumeStore } from '@/Store/useResumeStore';
import { 
    Palette, Type, Layout, Check, 
    AlignLeft, Maximize, Scissors, 
    Layers, MousePointer2, Move,
    Type as TypeIcon, Minus, Plus
} from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionReorderPanel } from './SectionReorderPanel';

const templates = [
    { id: 'modern', name: 'Modern Pro', preview: 'bg-indigo-500' },
    { id: 'arabic-pro', name: 'Arabic Pro', preview: 'bg-emerald-600' },
    { id: 'dubai', name: 'Dubai (Modern AR)', preview: 'bg-gold-500' },
    { id: 'riyadh', name: 'Riyadh (Premium AR)', preview: 'bg-slate-800' },
    { id: 'executive', name: 'Executive', preview: 'bg-slate-900' },
    { id: 'professional', name: 'Professional', preview: 'bg-slate-700' },
    { id: 'tech', name: 'Tech / Dev', preview: 'bg-cyan-500' },
    { id: 'elegant', name: 'Elegant', preview: 'bg-purple-400' },
    { id: 'bold', name: 'Bold Impact', preview: 'bg-red-500' },
    { id: 'compact', name: 'Compact', preview: 'bg-slate-400' },
    { id: 'sidebar-light', name: 'Sidebar Light', preview: 'bg-blue-100' },
    { id: 'infographic', name: 'Infographic', preview: 'bg-orange-500' },
    { id: 'minimal', name: 'Minimalist', preview: 'bg-slate-200' },
    { id: 'creative', name: 'Creative', preview: 'bg-pink-500' },
    { id: 'academic', name: 'Academic', preview: 'bg-blue-800' },
    { id: 'paris', name: 'Paris (French)', preview: 'bg-blue-600' },
    { id: 'marrakech', name: 'Marrakech (Arabic)', preview: 'bg-amber-600' },
    { id: 'swiss', name: 'Swiss Minimal', preview: 'bg-slate-100' },
    { id: 'classic', name: 'Classic', preview: 'bg-slate-400' },
];

const fonts = [
    { name: 'Inter', value: '"Inter", sans-serif' },
    { name: 'Cairo (Arabic)', value: '"Cairo", sans-serif' },
    { name: 'Almarai (Modern)', value: '"Almarai", sans-serif' },
    { name: 'Tajawal (Clean)', value: '"Tajawal", sans-serif' },
    { name: 'Amiri (Classic)', value: '"Amiri", serif' },
    { name: 'Outfit', value: '"Outfit", sans-serif' },
    { name: 'Playfair Display', value: '"Playfair Display", serif' },
    { name: 'Merriweather', value: '"Merriweather", serif' },
    { name: 'Roboto', value: '"Roboto", sans-serif' },
];

const accentColors = [
    '#6366f1', // Indigo
    '#10b981', // Emerald
    '#f43f5e', // Rose
    '#3b82f6', // Blue
    '#f59e0b', // Amber
    '#8b5cf6', // Violet
    '#1e293b', // Slate 900
    '#0f172a', // Slate 950
    '#7c3aed', // Purple
];

const ControlSlider = ({ label, icon: Icon, value, min, max, step = 1, unit = "px", onChange }) => (
    <div className="space-y-3">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Icon size={14} className="text-slate-400" />
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{label}</span>
            </div>
            <span className="text-[10px] font-black text-brand-primary">{value}{unit}</span>
        </div>
        <div className="flex items-center gap-4">
            <button onClick={() => onChange(Math.max(min, parseFloat(value) - step))} className="p-1 text-slate-400 hover:text-brand-primary"><Minus size={14} /></button>
            <input 
                type="range" 
                min={min} 
                max={max} 
                step={step} 
                value={parseFloat(value)} 
                onChange={(e) => onChange(e.target.value)}
                className="flex-1 accent-brand-primary h-1 bg-slate-100 dark:bg-white/5 rounded-full appearance-none cursor-pointer"
            />
            <button onClick={() => onChange(Math.min(max, parseFloat(value) + step))} className="p-1 text-slate-400 hover:text-brand-primary"><Plus size={14} /></button>
        </div>
    </div>
);

const DesignToggle = ({ label, icon: Icon, active, onChange }) => (
    <button 
        onClick={() => onChange(!active)}
        className={`flex items-center justify-between w-full p-4 rounded-2xl border transition-all ${
            active 
            ? 'border-brand-primary bg-brand-primary/5 text-brand-primary' 
            : 'border-black/5 dark:border-white/5 text-slate-500 hover:bg-slate-50 dark:hover:bg-white/5'
        }`}
    >
        <div className="flex items-center gap-3">
            <Icon size={16} className={active ? "text-brand-primary" : "text-slate-400"} />
            <span className="text-[11px] font-bold uppercase tracking-wider">{label}</span>
        </div>
        <div className={`w-10 h-5 rounded-full relative transition-colors border shadow-inner ${active ? 'bg-brand-primary border-brand-primary/20' : 'bg-slate-200 dark:bg-slate-800 border-black/5 dark:border-white/10'}`}>
            <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${active ? 'left-5.5' : 'left-0.5'}`} />
        </div>
    </button>
);

export const DesignPanel = () => {
    const { resume, updateDesign } = useResumeStore();
    const { design_options = {} } = resume;
    const d = design_options;

    // Provide default fallback for d to prevent crashes if it's empty
    const currentTemplate = d?.template || 'modern';
    const currentAccent = d?.accent_color || '#6366f1';
    const currentFont = d?.font_family || '"Inter", sans-serif';

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-20">
            {/* ——— Template Selection ——— */}
            <div className="space-y-5">
                <div className="flex items-center gap-2 ml-1">
                    <Layout size={16} className="text-brand-primary" />
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Chosen Template</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    {templates.map((tpl) => (
                        <button
                            key={tpl.id}
                            onClick={() => updateDesign({ template: tpl.id })}
                            className={`p-4 rounded-2xl border-2 transition-all text-left relative overflow-hidden group ${
                                d?.template === tpl.id 
                                ? 'border-brand-primary bg-brand-primary/5 shadow-premium' 
                                : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-200 dark:hover:border-slate-700'
                            }`}
                        >
                            <div className={`w-full h-1 absolute top-0 left-0 ${tpl.preview}`} />
                            <p className={`text-[10px] font-black uppercase tracking-tight ${d?.template === tpl.id ? 'text-brand-primary' : 'text-slate-600 dark:text-slate-300'}`}>
                                {tpl.name}
                            </p>
                            {d?.template === tpl.id && (
                                <div className="absolute bottom-2 right-2 text-brand-primary">
                                    <Check size={14} />
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* ——— Typography Settings ——— */}
            <div className="space-y-6">
                <div className="flex items-center gap-2 ml-1">
                    <Type size={16} className="text-brand-primary" />
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Typography & Scale</h3>
                </div>
                
                {/* Font Family */}
                <div className="grid grid-cols-1 gap-2">
                    {fonts.map((font) => (
                        <button
                            key={font.name}
                            onClick={() => updateDesign({ font_family: font.value })}
                            className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                                d?.font_family?.includes(font.name) 
                                ? 'border-brand-primary bg-brand-primary/5 text-brand-primary' 
                                : 'border-black/5 dark:border-white/5 text-slate-500 hover:bg-slate-50 dark:hover:bg-white/5'
                            }`}
                            style={{ fontFamily: font.value }}
                        >
                            <span className="text-xs font-bold">{font.name}</span>
                            {d?.font_family?.includes(font.name) && <Check size={14} />}
                        </button>
                    ))}
                </div>

                {/* Sizing Controls */}
                <div className="bg-slate-50 dark:bg-white/5 p-5 rounded-[32px] space-y-8">
                    <ControlSlider 
                        label="Base Font Size" 
                        icon={TypeIcon} 
                        value={d?.font_size || '14px'} 
                        min={10} 
                        max={20} 
                        onChange={(v) => updateDesign({ font_size: `${v}px` })} 
                    />
                    <ControlSlider 
                        label="Line Height" 
                        icon={AlignLeft} 
                        value={d?.line_height || 1.5} 
                        min={1} 
                        max={2} 
                        step={0.1}
                        unit=""
                        onChange={(v) => updateDesign({ line_height: v })} 
                    />
                    <ControlSlider 
                        label="Letter Spacing" 
                        icon={Maximize} 
                        value={d?.letter_spacing || '0px'} 
                        min={-1} 
                        max={5} 
                        step={0.5}
                        onChange={(v) => updateDesign({ letter_spacing: `${v}px` })} 
                    />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <DesignToggle 
                        label="Bold Headings" 
                        icon={TypeIcon} 
                        active={d?.heading_bold} 
                        onChange={(v) => updateDesign({ heading_bold: v })} 
                    />
                    <DesignToggle 
                        label="Caps Headings" 
                        icon={TypeIcon} 
                        active={d?.heading_uppercase} 
                        onChange={(v) => updateDesign({ heading_uppercase: v })} 
                    />
                </div>
            </div>

            {/* ——— Section Arrangement ——— */}
            <div className="bg-slate-50 dark:bg-white/5 p-6 rounded-[32px] border border-black/5 dark:border-white/5 shadow-inner">
                <SectionReorderPanel />
            </div>

            {/* ——— Layout Polish ——— */}
            <div className="space-y-6">
                <div className="flex items-center gap-2 ml-1">
                    <Layers size={16} className="text-brand-primary" />
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Layout Polish</h3>
                </div>
                
                <div className="bg-slate-50 dark:bg-white/5 p-5 rounded-[32px] space-y-8">
                    <ControlSlider 
                        label="Section Spacing" 
                        icon={Move} 
                        value={d?.section_spacing || '24px'} 
                        min={10} 
                        max={80} 
                        onChange={(v) => updateDesign({ section_spacing: `${v}px` })} 
                    />
                    <ControlSlider 
                        label="Page Margins" 
                        icon={Maximize} 
                        value={d?.page_margins || '40px'} 
                        min={0} 
                        max={100} 
                        onChange={(v) => updateDesign({ page_margins: `${v}px` })} 
                    />
                    <ControlSlider 
                        label="Component Roundness" 
                        icon={Scissors} 
                        value={d?.border_radius || '12px'} 
                        min={0} 
                        max={40} 
                        onChange={(v) => updateDesign({ border_radius: `${v}px` })} 
                    />
                </div>

                <DesignToggle 
                    label="Show Section Borders" 
                    icon={Minus} 
                    active={d?.show_section_borders} 
                    onChange={(v) => updateDesign({ show_section_borders: v })} 
                />
            </div>

            {/* ——— Global Branding ——— */}
            <div className="space-y-5">
                <div className="flex items-center gap-2 ml-1">
                    <Palette size={16} className="text-brand-primary" />
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Accent Branding</h3>
                </div>
                
                <div className="grid grid-cols-5 gap-3 mb-6">
                    {accentColors.map((color) => (
                        <button
                            key={color}
                            onClick={() => updateDesign({ accent_color: color })}
                            className={`aspect-square rounded-2xl transition-all flex items-center justify-center border-2 ${
                                d?.accent_color === color 
                                ? 'border-brand-primary ring-4 ring-brand-primary/10 shadow-lg' 
                                : 'border-transparent hover:scale-105 opacity-80 hover:opacity-100'
                            }`}
                            style={{ backgroundColor: color }}
                        >
                            {d?.accent_color === color && <Check size={16} className="text-white" />}
                        </button>
                    ))}
                </div>

                <div className="relative group">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
                        <span className="text-[10px] font-black">#</span>
                    </div>
                    <input 
                        type="text" 
                        value={d?.accent_color?.replace('#', '') || '6366f1'}
                        onChange={(e) => updateDesign({ accent_color: `#${e.target.value.replace(/[^0-9A-Fa-f]/g, '').slice(0, 6)}` })}
                        placeholder="Custom Hex Code"
                        className="w-full bg-slate-50 dark:bg-white/5 border border-black/5 dark:border-white/5 rounded-2xl py-4 pl-8 pr-4 text-xs font-bold uppercase tracking-widest focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
                    />
                    <div className="absolute inset-y-2 right-2 w-8 h-8 rounded-lg shadow-sm border border-white/10" style={{ backgroundColor: d?.accent_color || '#6366f1' }} />
                </div>
            </div>
        </div>
    );
};


