import React from 'react';
import { Mail, Phone, MapPin, Globe, Star, Zap, Target, Award, CheckCircle2, Circle } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';
import { useResumeStore } from '@/Store/useResumeStore';

export const InfographicTemplate = ({ resume }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#f97316'; // Orange-500 default for infographic

    return (
        <div
            id="resume-preview-container"
            className="bg-white shadow-2xl mx-auto origin-top print:shadow-none print:m-0"
            style={{ 
                width: '210mm', 
                minHeight: '297mm', 
                padding: d?.page_margins || '40px',
                fontFamily: d?.font_family || 'Inter',
                fontSize: `${parseFloat(d?.font_size || '14px')}px`,
                color: '#1e293b',
                lineHeight: d?.line_height || 1.5,
                letterSpacing: d?.letter_spacing || '0px'
            }}
        >
            {/* ——— Visual Header ——— */}
            <EditableSection sectionId="personal">
                <header className="grid grid-cols-12 gap-8 mb-12 items-center">
                    <div className="col-span-8">
                        <h1 className="text-[3.5em] font-black tracking-tighter text-slate-900 leading-[0.9] mb-4">
                            <InlineEditable 
                                value={fullname} 
                                onSave={(val) => updatePersonal({ fullname: val })} 
                                placeholder="Your Name"
                            />
                        </h1>
                        <div className="flex items-center gap-4">
                            <span className="px-4 py-1.5 bg-slate-900 text-white text-[0.9em] font-black uppercase tracking-[0.2em] skew-x-[-12deg]">
                                <InlineEditable 
                                    value={job_title} 
                                    onSave={(val) => updatePersonal({ job_title: val })} 
                                    placeholder="Job Title"
                                />
                            </span>
                        </div>
                        
                        <div className="mt-8 grid grid-cols-2 gap-4 text-[0.75em] font-bold text-slate-400">
                            {resume.email && <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg"><Mail size={14} style={{ color: accent }} /> {resume.email}</div>}
                            {resume.phone && <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg"><Phone size={14} style={{ color: accent }} /> {resume.phone}</div>}
                        </div>
                    </div>
                    {resume.profile_photo && (
                        <div className="col-span-4 justify-self-end">
                            <div className="relative group">
                                <div className="absolute inset-0 bg-slate-100 rounded-full scale-110 group-hover:scale-125 transition-transform" />
                                <img 
                                    src={resume.profile_photo} 
                                    alt={resume.fullname} 
                                    className="relative z-10 w-44 h-44 object-cover rounded-full border-4 border-white shadow-xl"
                                />
                                <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transform rotate-12">
                                    <Star size={24} fill={accent} color={accent} />
                                </div>
                            </div>
                        </div>
                    )}
                </header>
            </EditableSection>

            <div className="grid grid-cols-12 gap-12">
                {/* Main Content */}
                <div className="col-span-7 space-y-12">
                    {resume.section_order?.filter(id => ['summary', 'experience', 'projects', 'awards', 'volunteer', 'references'].includes(id)).map(sectionId => {
                        if (resume.hidden_sections?.includes(sectionId)) return null;

                        if (sectionId === 'summary' && resume.summary) return (
                            <EditableSection key={sectionId} sectionId="summary">
                                <section>
                                    <InfographicTitle title="The Mission" icon={Target} accent={accent} />
                                    <p className="text-[0.9em] font-medium text-slate-600 leading-relaxed text-justify bg-slate-50 p-6 rounded-2xl border-l-4" style={{ borderColor: accent }}>
                                        <InlineEditable 
                                            value={resume.summary} 
                                            onSave={(val) => updatePersonal({ summary: val })} 
                                            placeholder="The Mission"
                                            multiline
                                            className="block w-full"
                                        />
                                    </p>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'experience' && resume.experiences?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="experience">
                                <section>
                                    <InfographicTitle title="Core Experience" icon={Zap} accent={accent} />
                                    <div className="space-y-10 relative pl-8">
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-100 rounded-full" />
                                        {resume.experiences.map((exp, i) => (
                                            <div key={exp.id} className="relative">
                                                <div className="absolute -left-[35px] top-1 w-4 h-4 rounded-full border-2 border-white shadow-md" style={{ backgroundColor: accent }} />
                                                <div className="mb-2">
                                                    <h3 className="text-[1.1em] font-black text-slate-900">{exp.jobtitle}</h3>
                                                    <div className="flex justify-between items-center text-[0.8em] font-bold">
                                                        <span style={{ color: accent }}>{exp.company}</span>
                                                        <span className="text-slate-300 tabular-nums">{exp.start_date}—{exp.current ? 'NOW' : exp.end_date}</span>
                                                    </div>
                                                </div>
                                                <p className="text-[0.85em] text-slate-500 leading-relaxed whitespace-pre-line">{exp.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'projects' && resume.projects?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="projects">
                                <section>
                                    <InfographicTitle title="Project Nodes" icon={Target} accent={accent} />
                                    <div className="space-y-6">
                                        {resume.projects.map(proj => (
                                            <div key={proj.id} className="bg-slate-50 p-5 rounded-2xl">
                                                <div className="flex justify-between items-baseline mb-2">
                                                    <h3 className="text-[1em] font-black text-slate-900">{proj.title}</h3>
                                                    <span className="text-[0.7em] font-bold text-slate-400 tabular-nums">{proj.date}</span>
                                                </div>
                                                <p className="text-[0.85em] text-slate-500 leading-relaxed">{proj.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        return null;
                    })}
                </div>

                {/* Visual Stats Column */}
                <div className="col-span-5 space-y-12">
                    {resume.section_order?.filter(id => ['skills', 'education', 'languages', 'certifications'].includes(id)).map(sectionId => {
                        if (resume.hidden_sections?.includes(sectionId)) return null;

                        if (sectionId === 'skills' && resume.skills?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="skills">
                                <section className="bg-slate-900 text-white p-8 rounded-[32px] shadow-2xl">
                                    <InfographicTitle title="Arsenal Stats" icon={Award} accent={accent} dark />
                                    <div className="space-y-6">
                                        {resume.skills.map(skill => (
                                            <div key={skill.id}>
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-[0.75em] font-black uppercase tracking-widest">{skill.name}</span>
                                                    <span className="text-[0.6em] font-bold opacity-60 uppercase">{skill.level}</span>
                                                </div>
                                                <div className="h-2 bg-white/10 rounded-full overflow-hidden flex">
                                                    {Array.from({ length: 5 }).map((_, i) => (
                                                        <div 
                                                            key={i}
                                                            className={`flex-1 border-r border-slate-900/50 ${
                                                                i < (skill.level === 'Expert' ? 5 : skill.level === 'Advanced' ? 4 : skill.level === 'Professional' ? 3 : 2) 
                                                                ? 'opacity-100' : 'opacity-0'
                                                            }`}
                                                            style={{ backgroundColor: accent }}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'education' && resume.education?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="education">
                                <section>
                                    <InfographicTitle title="Academic Node" icon={Circle} accent={accent} />
                                    <div className="space-y-6">
                                        {resume.education.map(edu => (
                                            <div key={edu.id} className="flex gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center flex-shrink-0">
                                                    <CheckCircle2 size={16} style={{ color: accent }} />
                                                </div>
                                                <div>
                                                    <h3 className="text-[0.9em] font-black text-slate-900 leading-tight mb-1">{edu.degree}</h3>
                                                    <p className="text-[0.75em] font-bold text-slate-400">{edu.institution}</p>
                                                    <p className="text-[0.65em] font-black mt-1 tabular-nums" style={{ color: accent }}>{edu.end_date}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        return null;
                    })}
                </div>
            </div>
        </div>
    );
};

const InfographicTitle = ({ title, icon: Icon, accent, dark }) => (
    <div className="flex items-center gap-3 mb-8">
        <Icon size={20} style={{ color: accent }} />
        <h2 className={`text-[0.8em] font-black uppercase tracking-[0.3em] ${dark ? 'text-white' : 'text-slate-900'}`}>
            {title}
        </h2>
        <div className={`flex-1 h-[2px] rounded-full ${dark ? 'bg-white/10' : 'bg-slate-100'}`} />
    </div>
);
