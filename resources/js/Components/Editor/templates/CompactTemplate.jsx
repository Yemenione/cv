import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';
import { useResumeStore } from '@/Store/useResumeStore';

export const CompactTemplate = ({ resume }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#0f172a';

    return (
        <div
            id="resume-preview-container"
            className="bg-white shadow-2xl mx-auto origin-top print:shadow-none print:m-0"
            style={{ 
                width: '210mm', 
                minHeight: '297mm', 
                padding: `calc(${d?.page_margins || '40px'} * 0.75)`,
                fontFamily: d?.font_family || 'Inter',
                fontSize: `${parseFloat(d?.font_size || '14px') * 0.9}px`,
                color: '#1e293b',
                lineHeight: 1.4,
                letterSpacing: d?.letter_spacing || '0px'
            }}
        >
            {/* ——— Ultra-Compact Header ——— */}
            <EditableSection sectionId="personal">
                <header className="flex justify-between items-center pb-3 border-b border-slate-200 mb-4">
                    <div className="flex items-center gap-6">
                        {resume.profile_photo && (
                            <img 
                                src={resume.profile_photo} 
                                alt={resume.fullname} 
                                className="w-20 h-20 object-cover border"
                                style={{ borderRadius: d?.border_radius || '4px' }}
                            />
                        )}
                        <div>
                            <h1 className="text-[1.8em] font-black tracking-tight text-slate-900 leading-none mb-1">
                                <InlineEditable 
                                    value={fullname} 
                                    onSave={(val) => updatePersonal({ fullname: val })} 
                                    placeholder="Your Name"
                                />
                            </h1>
                            <p className="text-[0.9em] font-bold uppercase tracking-widest" style={{ color: accent }}>
                                <InlineEditable 
                                    value={job_title} 
                                    onSave={(val) => updatePersonal({ job_title: val })} 
                                    placeholder="Job Title"
                                />
                            </p>
                        </div>
                    </div>
                    
                    <div className="text-right space-y-0.5">
                        <div className="flex items-center justify-end gap-2 text-[0.7em] font-medium text-slate-500">
                            {resume.email} <Mail size={12} style={{ color: accent }} />
                        </div>
                        <div className="flex items-center justify-end gap-2 text-[0.7em] font-medium text-slate-500">
                            {resume.phone} <Phone size={12} style={{ color: accent }} />
                        </div>
                        <div className="flex items-center justify-end gap-2 text-[0.7em] font-medium text-slate-500">
                            {resume.city}, {resume.country} <MapPin size={12} style={{ color: accent }} />
                        </div>
                    </div>
                </header>
            </EditableSection>

            <div className="space-y-4">
                {resume.section_order?.map(sectionId => {
                    if (sectionId === 'personal' || resume.hidden_sections?.includes(sectionId)) return null;

                    if (sectionId === 'summary' && resume.summary) return (
                        <EditableSection key={sectionId} sectionId="summary">
                            <section className="flex gap-6">
                                <CompTitle title="Profile" accent={accent} />
                                <p className="flex-1 text-[0.8em] text-slate-600 leading-snug">
                                    <InlineEditable 
                                        value={resume.summary} 
                                        onSave={(val) => updatePersonal({ summary: val })} 
                                        placeholder="Profile Summary"
                                        multiline
                                        className="block w-full"
                                    />
                                </p>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'experience' && resume.experiences?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="experience">
                            <section className="flex gap-6">
                                <CompTitle title="Experience" accent={accent} />
                                <div className="flex-1 space-y-3">
                                    {resume.experiences.map(exp => (
                                        <div key={exp.id}>
                                            <div className="flex justify-between items-baseline">
                                                <h3 className="text-[0.85em] font-black text-slate-900 uppercase tracking-tight">{exp.jobtitle}</h3>
                                                <span className="text-[0.7em] font-bold text-slate-400 tabular-nums">{exp.start_date} – {exp.current ? 'Present' : exp.end_date}</span>
                                            </div>
                                            <div className="flex justify-between text-[0.75em] font-bold mb-1">
                                                <span style={{ color: accent }}>{exp.company}</span>
                                                <span className="text-slate-400 italic font-medium">{exp.location}</span>
                                            </div>
                                            <p className="text-[0.78em] text-slate-500 leading-tight whitespace-pre-line">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'education' && resume.education?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="education">
                            <section className="flex gap-6">
                                <CompTitle title="Education" accent={accent} />
                                <div className="flex-1 space-y-2">
                                    {resume.education.map(edu => (
                                        <div key={edu.id} className="flex justify-between items-center">
                                            <div>
                                                <h3 className="text-[0.8em] font-black text-slate-900">{edu.degree}</h3>
                                                <p className="text-[0.75em] font-bold text-slate-500">{edu.institution}</p>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-[0.7em] font-bold text-slate-400 block">{edu.end_date}</span>
                                                {edu.gpa && <span className="text-[0.65em] font-bold px-1.5 py-0.5 bg-slate-50 rounded">GPA: {edu.gpa}</span>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'skills' && resume.skills?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="skills">
                            <section className="flex gap-6">
                                <CompTitle title="Arsenal" accent={accent} />
                                <div className="flex-1 grid grid-cols-3 gap-x-6 gap-y-1.5 pt-1">
                                    {resume.skills.map(skill => (
                                        <div key={skill.id} className="flex items-center justify-between text-[0.75em]">
                                            <span className="font-bold text-slate-700">{skill.name}</span>
                                            <div className="flex gap-0.5">
                                                {[1, 2, 3, 4, 5].map((s) => (
                                                    <div 
                                                        key={s} 
                                                        className={`w-1.5 h-1.5 rounded-full ${s <= (skill.level === 'Expert' ? 5 : skill.level === 'Advanced' ? 4 : 3) ? 'bg-slate-900' : 'bg-slate-100'}`} 
                                                        style={{ backgroundColor: s <= (skill.level === 'Expert' ? 5 : skill.level === 'Advanced' ? 4 : 3) ? accent : undefined }}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'projects' && resume.projects?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="projects">
                            <section className="flex gap-6">
                                <CompTitle title="Projects" accent={accent} />
                                <div className="flex-1 space-y-2">
                                    {resume.projects.map(proj => (
                                        <div key={proj.id}>
                                            <div className="flex justify-between items-baseline">
                                                <h3 className="text-[0.8em] font-black text-slate-900 uppercase">{proj.title}</h3>
                                                <span className="text-[0.7em] font-bold text-slate-400 tabular-nums">{proj.date}</span>
                                            </div>
                                            <p className="text-[0.78em] text-slate-500 leading-tight">{proj.description}</p>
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
    );
};

const CompTitle = ({ title, accent }) => (
    <div className="w-24 flex-shrink-0 pt-0.5">
        <h2 className="text-[0.65em] font-black uppercase tracking-[0.25em] text-right pr-4 border-r-2" style={{ borderColor: accent, color: accent }}>
            {title}
        </h2>
    </div>
);
