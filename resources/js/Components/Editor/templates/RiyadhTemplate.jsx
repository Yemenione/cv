import React from 'react';
import { Mail, Phone, MapPin, Globe, Award, GraduationCap, Briefcase, Sparkles, Code, Heart, Users, Trophy } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';
import { useResumeStore } from '@/Store/useResumeStore';

/* ————————————————————————————————————
   RIYADH TEMPLATE
   Premium, Corporate, Highly Structured RTL.
   Clean hierarchy with strong section delineations.
———————————————————————————————————— */
export const RiyadhTemplate = ({ resume, userAvatar }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#1e293b'; 
    
    // Choose the photo to display
    const photoToDisplay = resume.profile_photo || userAvatar;

    return (
        <div
            id="resume-preview-container"
            dir="rtl"
            className="bg-white shadow-2xl mx-auto origin-top print:shadow-none print:m-0 flex flex-col"
            style={{ 
                width: '210mm', 
                minHeight: '297mm', 
                fontFamily: d?.font_family || '"Cairo", sans-serif', 
                color: '#1e293b', 
                lineHeight: d?.line_height || 1.4,
                letterSpacing: d?.letter_spacing || '0px',
                paddingTop: '0px', // Header will take full width
                paddingBottom: d?.page_margins || '40px',
                fontSize: `${parseFloat(d?.font_size || '14px')}px`
            }}
        >
            {/* ——— Corporate Header ——— */}
            <EditableSection sectionId="personal">
                <header className="bg-slate-900 py-16 px-12 text-white text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24 blur-2xl" />
                    
                    <div className="relative z-10 flex flex-col items-center gap-6">
                        {photoToDisplay && (
                            <div className="w-32 h-32 rounded-2xl border-2 border-white/20 overflow-hidden shadow-2xl rotate-3">
                                <img src={photoToDisplay} alt={fullname} className="w-full h-full object-cover -rotate-3 hover:rotate-0 transition-transform duration-500 scale-110" />
                            </div>
                        )}
                        <div>
                            <h1 className="text-[3.2em] font-black tracking-tight leading-none mb-2">
                                <InlineEditable 
                                    value={fullname} 
                                    onSave={(val) => updatePersonal({ fullname: val })} 
                                    placeholder="اسمك هنا"
                                />
                            </h1>
                            <p className="text-xl font-medium tracking-[0.3em] opacity-80" style={{ color: accent !== '#1e293b' ? accent : '#94a3b8' }}>
                                <InlineEditable 
                                    value={job_title} 
                                    onSave={(val) => updatePersonal({ job_title: val })} 
                                    placeholder="المسمى الوظيفي"
                                />
                            </p>
                        </div>
                    </div>
                </header>
            </EditableSection>

            {/* ——— Quick Contact Bar ——— */}
            <div className="bg-slate-100/50 py-4 px-12 flex flex-wrap justify-center gap-8 border-b border-slate-200">
                {[
                    { icon: Mail, value: resume.email },
                    { icon: Phone, value: resume.phone },
                    { icon: MapPin, value: resume.address },
                    { icon: Globe, value: resume.linkedin },
                ].filter(i => i.value).map((item, idx) => (
                   <div key={idx} className="flex items-center gap-2 text-xs font-bold text-slate-600">
                       <item.icon size={14} style={{ color: accent }} />
                       <span>{item.value}</span>
                   </div>
                ))}
            </div>

            <div className="px-12 py-10 space-y-12">
                {/* Summary */}
                {summary && (
                    <EditableSection sectionId="personal">
                        <p className="text-lg font-medium text-slate-700 leading-relaxed border-r-4 pr-6" style={{ borderColor: accent }}>
                            <InlineEditable 
                                value={summary} 
                                onSave={(val) => updatePersonal({ summary: val })} 
                                placeholder="نبذة مهنية موجزة..."
                                textarea
                            />
                        </p>
                    </EditableSection>
                )}

                {/* Two Column Layout for Body */}
                <div className="grid grid-cols-12 gap-12">
                    {/* Left Column (Main) */}
                    <div className="col-span-8 space-y-12">
                        {/* Experience */}
                        <EditableSection sectionId="experience">
                            <div className="space-y-8">
                                <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                                    <span className="w-8 h-1" style={{ backgroundColor: accent }} />
                                    الخبرات المهنية
                                </h3>
                                <div className="space-y-10">
                                    {resume.experiences?.map((exp, idx) => (
                                        <div key={exp.id || idx} className="group">
                                            <div className="flex justify-between items-baseline mb-2">
                                                <h4 className="text-lg font-black text-slate-900 group-hover:text-brand-primary transition-colors">{exp.jobtitle}</h4>
                                                <span className="text-xs font-black text-slate-400 whitespace-nowrap">{exp.start_date} — {exp.current ? 'الآن' : exp.end_date}</span>
                                            </div>
                                            <p className="font-bold mb-3" style={{ color: accent }}>{exp.company}</p>
                                            <p className="text-sm text-slate-600 leading-relaxed text-justify whitespace-pre-line">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </EditableSection>

                        {/* Projects */}
                        {resume.projects?.length > 0 && (
                            <EditableSection sectionId="projects">
                                <div className="space-y-8">
                                    <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                                        <span className="w-8 h-1" style={{ backgroundColor: accent }} />
                                        المشاريع المميزة
                                    </h3>
                                    <div className="grid grid-cols-1 gap-6">
                                        {resume.projects.map((proj, idx) => (
                                            <div key={proj.id || idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                                <h4 className="font-bold text-slate-900 mb-1">{proj.title}</h4>
                                                <p className="text-xs text-slate-500 mb-2">{proj.url}</p>
                                                <p className="text-sm text-slate-600 leading-relaxed">{proj.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </EditableSection>
                        )}
                    </div>

                    {/* Right Column (Meta) */}
                    <div className="col-span-4 space-y-12">
                        {/* Skills */}
                        <EditableSection sectionId="skills">
                            <div className="space-y-6">
                                <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">المهارات والخبرات</h3>
                                <div className="flex flex-col gap-3">
                                    {resume.skills?.map((skill, idx) => (
                                        <div key={skill.id || idx} className="flex flex-col gap-1.5">
                                            <span className="text-xs font-bold text-slate-700">{skill.name}</span>
                                            <div className="h-0.5 w-full bg-slate-100">
                                                <div className="h-full" style={{ width: '85%', backgroundColor: accent }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </EditableSection>

                        {/* Education */}
                        <EditableSection sectionId="education">
                            <div className="space-y-6">
                                <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">المؤهلات العلمية</h3>
                                <div className="space-y-6">
                                    {resume.education?.map((edu, idx) => (
                                        <div key={edu.id || idx} className="space-y-1">
                                            <h4 className="text-sm font-bold text-slate-900">{edu.degree}</h4>
                                            <p className="text-xs font-medium text-slate-500">{edu.institution}</p>
                                            <p className="text-[10px] font-bold text-slate-400">{edu.start_date} — {edu.end_date}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </EditableSection>

                        {/* Languages */}
                        <EditableSection sectionId="languages">
                            <div className="space-y-6">
                                <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">اللغات</h3>
                                <div className="space-y-3">
                                    {resume.languages?.map((lang, idx) => (
                                        <div key={lang.id || idx} className="flex justify-between items-center text-xs">
                                            <span className="font-bold text-slate-700">{lang.name}</span>
                                            <span className="px-2 py-0.5 rounded bg-slate-50 text-slate-400 text-[10px]">{lang.level}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </EditableSection>

                        {/* Awards/Honors */}
                        {resume.awards?.length > 0 && (
                            <EditableSection sectionId="awards">
                                <div className="space-y-6">
                                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">الجوائز والتكريم</h3>
                                    <div className="space-y-4">
                                        {resume.awards.map((award, idx) => (
                                            <div key={idx} className="flex items-start gap-3 group">
                                                <Trophy size={14} className="mt-1 flex-shrink-0" style={{ color: accent }} />
                                                <div>
                                                    <p className="text-xs font-bold text-slate-800">{award.title}</p>
                                                    <p className="text-[10px] text-slate-400">{award.issuer} • {award.date}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </EditableSection>
                        )}
                </div>
            </div>
        </div>
    </div>
);
};
