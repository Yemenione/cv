import React from 'react';
import { Mail, Phone, MapPin, Globe, Award, GraduationCap, Briefcase, Sparkles, BookOpen, Code, Heart, Users, Trophy } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';
import { useResumeStore } from '@/Store/useResumeStore';

/* ————————————————————————————————————
   ACADEMIC TEMPLATE
   Dense, clean, serif-heavy design.
   Optimized for long lists (publications, teaching, research).
   Single-column, disciplined spacing.
 ———————————————————————————————————— */
export const AcademicTemplate = ({ resume }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#4f46e5';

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
                color: '#111827', 
                lineHeight: d?.line_height || 1.5
            }}
        >
            {/* ——— Centered Academic Header ——— */}
            <EditableSection sectionId="personal">
                <header className="border-b-[3px] border-slate-900 pb-4 mb-8 text-center">
                    {resume.profile_photo && (
                        <div className="flex justify-center mb-4">
                            <img 
                                src={resume.profile_photo} 
                                alt={resume.fullname} 
                                className="w-24 h-24 object-cover border-2 border-slate-900 p-1 shadow-sm"
                                style={{ borderRadius: d?.border_radius || '4px' }}
                            />
                        </div>
                    )}
                    <h1 className="text-[2.2em] font-serif font-black tracking-tight mb-2 uppercase leading-none" style={{ letterSpacing: d?.letter_spacing || '0px' }}>
                        <InlineEditable 
                            value={fullname} 
                            onSave={(val) => updatePersonal({ fullname: val })} 
                            placeholder="Full Name"
                        />
                    </h1>
                    <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[0.7em] font-bold text-slate-500 uppercase tracking-widest">
                        {resume.email && <span>{resume.email}</span>}
                        {resume.phone && <span>· {resume.phone}</span>}
                        {(resume.city || resume.country) && <span>· {resume.city}, {resume.country}</span>}
                    </div>
                    <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-1 text-[0.7em] font-bold text-slate-400">
                        {resume.linkedin && <span>LinkedIn: {resume.linkedin.replace('https://','')}</span>}
                        {resume.website && <span>Website: {resume.website.replace('https://','')}</span>}
                    </div>
                </header>
            </EditableSection>

            <div style={{ display: 'flex', flexDirection: 'column', gap: d?.section_spacing || '24px' }}>
                {resume.section_order?.map(sectionId => {
                    if (sectionId === 'personal' || resume.hidden_sections?.includes(sectionId)) return null;

                    if (sectionId === 'summary' && resume.summary) return (
                        <EditableSection key={sectionId} sectionId="summary">
                            <section>
                                <AcademicSectionTitle title="Research Interests & Profile" design={d} />
                                <p className="text-[0.8em] leading-relaxed text-slate-700 text-justify font-serif" style={{ lineHeight: d?.line_height || 1.5 }}>
                                    <InlineEditable 
                                        value={resume.summary} 
                                        onSave={(val) => updatePersonal({ summary: val })} 
                                        placeholder="Research Interests & Profile"
                                        multiline
                                        className="block w-full"
                                    />
                                </p>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'education' && resume.education?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="education">
                            <section>
                                <AcademicSectionTitle title="Education" design={d} />
                                <div className="space-y-4">
                                    {resume.education.map(edu => (
                                        <div key={edu.id} className="flex justify-between items-start">
                                            <div className="flex-1">
                                                <h3 className="text-[0.9em] font-black text-slate-900">{edu.degree}</h3>
                                                <p className="text-[0.8em] font-bold text-slate-600">{edu.institution}{edu.location ? `, ${edu.location}` : ''}</p>
                                                {edu.gpa && <p className="text-[0.75em] italic text-slate-500 mt-1">Dissertation/GPA: {edu.gpa}</p>}
                                            </div>
                                            <div className="text-[0.75em] font-bold text-slate-400 w-32 text-right">{edu.start_date} — {edu.end_date}</div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'experience' && resume.experiences?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="experience">
                            <section>
                                <AcademicSectionTitle title="Academic & Professional Experience" design={d} />
                                <div className="space-y-6">
                                    {resume.experiences.map(exp => (
                                        <div key={exp.id}>
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h3 className="text-[0.9em] font-black text-slate-900">{exp.jobtitle}, <span className="font-bold italic">{exp.company}</span></h3>
                                                <span className="text-[0.75em] font-bold text-slate-400">{exp.start_date} — {exp.current ? 'Present' : exp.end_date}</span>
                                            </div>
                                            <p className="text-[0.8em] text-slate-600 leading-relaxed whitespace-pre-line border-l border-slate-100 pl-4" style={{ lineHeight: d?.line_height || 1.5 }}>{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'projects' && resume.projects?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="projects">
                            <section>
                                <AcademicSectionTitle title="Publications & Projects" design={d} />
                                <div className="space-y-4">
                                    {resume.projects.map(proj => (
                                        <div key={proj.id} className="flex gap-4">
                                            <div className="text-[0.75em] font-bold text-slate-300 w-16 flex-shrink-0">{proj.date}</div>
                                            <div>
                                                <h3 className="text-[0.85em] font-black underline decoration-slate-200">{proj.title}</h3>
                                                <p className="text-[0.8em] text-slate-600 mt-1" style={{ lineHeight: d?.line_height || 1.5 }}>{proj.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'awards' && resume.awards?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="awards">
                            <section>
                                <AcademicSectionTitle title="Awards & Honors" design={d} />
                                <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                                    {resume.awards.map(a => (
                                        <div key={a.id} className="text-[0.8em]">
                                            <span className="font-bold">{a.title}</span>
                                            <span className="text-slate-400 text-[0.9em]"> ({a.issuer}, {a.date})</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'skills' && resume.skills?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="skills">
                            <section>
                                <AcademicSectionTitle title="Technical Skills & Methodologies" design={d} />
                                <p className="text-[0.8em] text-slate-600 leading-loose">
                                    {resume.skills.map((s, i) => (
                                        <span key={s.id} className="font-bold">{s.name}{i < resume.skills.length - 1 ? ' · ' : ''}</span>
                                    ))}
                                </p>
                            </section>
                        </EditableSection>
                    );

                    return null;
                })}
            </div>
        </div>
    );
};

const AcademicSectionTitle = ({ title, design }) => (
    <h2 
        className="text-[0.85em] font-black uppercase tracking-[.25em] text-slate-900 border-b border-slate-900 pb-1.5 mb-5"
        style={{
            fontWeight: design?.heading_bold ? 900 : 500,
            textTransform: design?.heading_uppercase ? 'uppercase' : 'none'
        }}
    >
        {title}
    </h2>
);
