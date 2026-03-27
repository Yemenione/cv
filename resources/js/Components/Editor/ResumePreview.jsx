import React from 'react';
import { useResumeStore } from '@/Store/useResumeStore';
import { useAuthStore } from '@/Store/useAuthStore';
import { Mail, Phone, MapPin, Globe, ExternalLink, Award, GraduationCap, Briefcase, Sparkles, BookOpen, Code, Heart, Users, Trophy } from 'lucide-react';
import { ModernTemplate } from '@/Components/Editor/templates/ModernTemplate';
import { MinimalTemplate } from '@/Components/Editor/templates/MinimalTemplate';
import { ExecutiveTemplate } from '@/Components/Editor/templates/ExecutiveTemplate';
import { ArabicProTemplate } from '@/Components/Editor/templates/ArabicProTemplate';
import { CreativeTemplate } from '@/Components/Editor/templates/CreativeTemplate';
import { AcademicTemplate } from '@/Components/Editor/templates/AcademicTemplate';
import { ClassicTemplate } from '@/Components/Editor/templates/ClassicTemplate';
import { ProfessionalTemplate } from '@/Components/Editor/templates/ProfessionalTemplate';
import { TechTemplate } from '@/Components/Editor/templates/TechTemplate';
import { ElegantTemplate } from '@/Components/Editor/templates/ElegantTemplate';
import { BoldTemplate } from '@/Components/Editor/templates/BoldTemplate';
import { CompactTemplate } from '@/Components/Editor/templates/CompactTemplate';
import { SidebarLightTemplate } from '@/Components/Editor/templates/SidebarLightTemplate';
import { InfographicTemplate } from '@/Components/Editor/templates/InfographicTemplate';
import { ParisTemplate } from '@/Components/Editor/templates/ParisTemplate';
import { MarrakechTemplate } from '@/Components/Editor/templates/MarrakechTemplate';
import { DubaiTemplate } from '@/Components/Editor/templates/DubaiTemplate';
import { RiyadhTemplate } from '@/Components/Editor/templates/RiyadhTemplate';
import { SwissTemplate } from '@/Components/Editor/templates/SwissTemplate';

const SectionHeader = ({ icon: Icon, title, accentColor }) => (
    <div className="flex items-center gap-2 mb-3 border-b-2 pb-1.5" style={{ borderColor: `${accentColor}33` }}>
        <Icon size={18} style={{ color: accentColor }} />
        <h2 className="text-sm font-black uppercase tracking-widest" style={{ color: accentColor }}>
            {title}
        </h2>
    </div>
);

// ——— Template Router ———
export const ResumePreview = () => {
    const { resume } = useResumeStore();
    const { user } = useAuthStore();
    const template = resume.design_options?.template || 'classic';
    
    // Global User Avatar fallback if resume photo is missing
    const userAvatar = user?.avatar?.includes('http') ? user.avatar : null;

    const props = { resume, userAvatar };

    if (template === 'modern')       return <ModernTemplate {...props} />;
    if (template === 'minimal')      return <MinimalTemplate {...props} />;
    if (template === 'executive')    return <ExecutiveTemplate {...props} />;
    if (template === 'arabic-pro')   return <ArabicProTemplate {...props} />;
    if (template === 'creative')     return <CreativeTemplate {...props} />;
    if (template === 'academic')     return <AcademicTemplate {...props} />;
    if (template === 'professional') return <ProfessionalTemplate {...props} />;
    if (template === 'tech')         return <TechTemplate {...props} />;
    if (template === 'elegant')      return <ElegantTemplate {...props} />;
    if (template === 'bold')         return <BoldTemplate {...props} />;
    if (template === 'compact')      return <CompactTemplate {...props} />;
    if (template === 'sidebar-light') return <SidebarLightTemplate {...props} />;
    if (template === 'infographic')  return <InfographicTemplate {...props} />;
    if (template === 'paris')        return <ParisTemplate {...props} />;
    if (template === 'marrakech')    return <MarrakechTemplate {...props} />;
    if (template === 'dubai')        return <DubaiTemplate {...props} />;
    if (template === 'riyadh')       return <RiyadhTemplate {...props} />;
    if (template === 'swiss')        return <SwissTemplate {...props} />;
    return <ClassicTemplate {...props} />;  // default
};

