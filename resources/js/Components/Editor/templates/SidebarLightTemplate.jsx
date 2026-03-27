import React from 'react';
import { Mail, Phone, MapPin, Globe, GraduationCap, Briefcase, Award, Sparkles } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';
import { useResumeStore } from '@/Store/useResumeStore';

export const SidebarLightTemplate = ({ resume }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#3b82f6';

    return (
        <div
            id="resume-preview-container"
            className="bg-white shadow-2xl mx-auto origin-top print:shadow-none print:m-0"
            style={{ 
                width: '210mm', 
                minHeight: '297mm', 
                fontFamily: d?.font_family || 'Inter',
                fontSize: `${parseFloat(d?.font_size || '14px')}px`,
                color: '#334155',
                lineHeight: d?.line_height || 1.5,
                letterSpacing: d?.letter_spacing || '0px'
            }}
        >
            <div className="flex h-full min-h-[297mm]">
                {/* ——— Sidebar ——— */}
                <aside className="w-72 bg-slate-50 p-10 flex flex-col pt-12">
                    <EditableSection sectionId="personal">
                        <div className="mb-10 text-center">
                            {resume.profile_photo && (
                                <img 
                                    src={resume.profile_photo} 
                                    alt={resume.fullname} 
                                    className="w-40 h-40 object-cover mx-auto mb-6 shadow-xl border-4 border-white"
                                    style={{ borderRadius: d?.border_radius || '4px' }}
                                />
                            )}
                            <h1 className="text-[1.8em] font-black tracking-tight text-slate-900 leading-none mb-2">
                                <InlineEditable 
                                    value={fullname} 
                                    onSave={(val) => updatePersonal({ fullname: val })} 
                                    placeholder="Your Name"
                                />
                            </h1>
                            <p className="text-[0.85em] font-bold uppercase tracking-widest opacity-60 italic">
                                <InlineEditable 
                                    value={job_title} 
                                    onSave={(val) => updatePersonal({ job_title: val })} 
                                    placeholder="Job Title"
                                />
                            </p>
                        </div>

                        <div className="space-y-4 mb-12">
                            <h3 className="text-[0.65em] font-black uppercase tracking-[0.3em] text-slate-400 mb-4 border-b pb-2">Contact</h3>
                            {resume.email && <div className="flex items-center gap-3 text-[0.7em] font-medium"><Mail size={14} style={{ color: accent }} /> <span className="truncate">{resume.email}</span></div>}
                            {resume.phone && <div className="flex items-center gap-3 text-[0.7em] font-medium"><Phone size={14} style={{ color: accent }} /> {resume.phone}</div>}
                            {(resume.city || resume.country) && <div className="flex items-center gap-3 text-[0.7em] font-medium"><MapPin size={14} style={{ color: accent }} /> {resume.city}, {resume.country}</div>}
                        </div>
                    </EditableSection>

                    {resume.section_order?.filter(id => ['skills', 'languages'].includes(id)).map(sectionId => {
                        if (resume.hidden_sections?.includes(sectionId)) return null;

                        if (sectionId === 'skills' && resume.skills?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="skills">
                                <div className="mb-10">
                                    <h3 className="text-[0.65em] font-black uppercase tracking-[0.3em] text-slate-400 mb-6 border-b pb-2">Competencies</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {resume.skills.map(skill => (
                                            <div key={skill.id} className="px-2.5 py-1 bg-white border border-slate-200 rounded text-[0.65em] font-bold text-slate-600 shadow-sm">
                                                {skill.name}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </EditableSection>
                        );

                        if (sectionId === 'languages' && resume.languages?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="languages">
                                <div className="mb-10">
                                    <h3 className="text-[0.65em] font-black uppercase tracking-[0.3em] text-slate-400 mb-4 border-b pb-2">Languages</h3>
                                    <div className="space-y-3">
                                        {resume.languages.map(lang => (
                                            <div key={lang.id} className="flex justify-between items-center text-[0.7em] font-bold">
                                                <span>{lang.name}</span>
                                                <span className="text-[0.8em] opacity-40 uppercase tracking-tighter">{lang.level}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </EditableSection>
                        );

                        return null;
                    })}
                </aside>

                {/* ——— Main Content ——— */}
                <main className="flex-1 p-12 pr-16 bg-white">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: d?.section_spacing || '24px' }}>
                        {resume.section_order?.filter(id => ['summary', 'experience', 'education', 'projects', 'awards', 'certifications', 'volunteer', 'references'].includes(id)).map(sectionId => {
                            if (resume.hidden_sections?.includes(sectionId)) return null;

                            if (sectionId === 'summary' && resume.summary) return (
                                <EditableSection key={sectionId} sectionId="summary">
                                    <section>
                                        <LightHeader title="Professional Profile" icon={Sparkles} accent={accent} />
                                        <p className="text-[0.85em] leading-relaxed text-slate-600 italic border-l-2 pl-6 py-1" style={{ borderColor: accent }}>
                                            <InlineEditable 
                                                value={resume.summary} 
                                                onSave={(val) => updatePersonal({ summary: val })} 
                                                placeholder="Professional Profile"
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
                                        <LightHeader title="Employment" icon={Briefcase} accent={accent} />
                                        <div className="space-y-10">
                                            {resume.experiences.map(exp => (
                                                <div key={exp.id} className="relative">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <div>
                                                            <h3 className="text-[1.1em] font-black text-slate-900 leading-tight">{exp.jobtitle}</h3>
                                                            <p className="text-[0.9em] font-bold" style={{ color: accent }}>{exp.company}</p>
                                                        </div>
                                                        <span className="text-[0.7em] font-black text-slate-300 tabular-nums uppercase pt-1">
                                                            {exp.start_date} — {exp.current ? 'Now' : exp.end_date}
                                                        </span>
                                                    </div>
                                                    <p className="text-[0.82em] text-slate-500 whitespace-pre-line leading-relaxed">{exp.description}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                </EditableSection>
                            );

                            if (sectionId === 'education' && resume.education?.length > 0) return (
                                <EditableSection key={sectionId} sectionId="education">
                                    <section>
                                        <LightHeader title="Academic Foundation" icon={GraduationCap} accent={accent} />
                                        <div className="space-y-6">
                                            {resume.education.map(edu => (
                                                <div key={edu.id} className="grid grid-cols-4 gap-4">
                                                    <div className="col-span-1 text-[0.7em] font-black text-slate-300 pt-1 uppercase tabular-nums">{edu.end_date}</div>
                                                    <div className="col-span-3">
                                                        <h3 className="text-[1em] font-black text-slate-900 leading-tight mb-1">{edu.degree}</h3>
                                                        <p className="text-[0.85em] font-bold text-slate-500">{edu.institution}</p>
                                                        {edu.gpa && <p className="text-[0.75em] font-bold mt-1 inline-block px-2 bg-slate-100 rounded text-slate-400">GPA {edu.gpa}</p>}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                </EditableSection>
                            );

                            if (sectionId === 'projects' && resume.projects?.length > 0) return (
                                <EditableSection key={sectionId} sectionId="projects">
                                    <section>
                                        <LightHeader title="Key Projects" icon={Sparkles} accent={accent} />
                                        <div className="space-y-6">
                                            {resume.projects.map(proj => (
                                                <div key={proj.id}>
                                                    <h3 className="text-[1em] font-black text-slate-900 leading-tight mb-1 uppercase tracking-tight">{proj.title}</h3>
                                                    <p className="text-[0.82em] text-slate-500 leading-relaxed">{proj.description}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                </EditableSection>
                            );

                            return null;
                        })}
                    </div>
                </main>
            </div>
        </div>
    );
};

const LightHeader = ({ title, icon: Icon, accent }) => (
    <div className="flex items-center gap-4 mb-8">
        <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-slate-50 text-slate-900 group shadow-sm overflow-hidden relative">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity" style={{ backgroundColor: accent }} />
            <Icon size={18} className="relative z-10" />
        </div>
        <h2 className="text-[1em] font-black uppercase tracking-[0.2em] text-slate-900 flex-1">{title}</h2>
        <div className="h-0.5 w-12 rounded-full" style={{ backgroundColor: accent }} />
    </div>
);
