import React from 'react';
import { Mail, Phone, MapPin, Globe, Award, GraduationCap, Briefcase, Sparkles, Code, Heart, Users, Trophy } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';
import { useResumeStore } from '@/Store/useResumeStore';

/* ————————————————————————————————————
   MINIMAL TEMPLATE
   ATS-optimized, ultra-clean, single column
   No colors or bars — just crisp typography
 ———————————————————————————————————— */
export const MinimalTemplate = ({ resume }) => {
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
                paddingTop: d?.page_margins || '40px',
                paddingBottom: d?.page_margins || '40px',
                paddingLeft: d?.page_margins || '40px',
                paddingRight: d?.page_margins || '40px',
                fontFamily: d?.font_family || 'Inter', 
                fontSize: `${parseFloat(d?.font_size || '14px')}px`, 
                color: '#0f172a', 
                lineHeight: d?.line_height || 1.5 
            }}
        >
            {/* ——— Header ——— */}
            <EditableSection sectionId="personal">
                <header className="mb-8 pb-8 border-b-2 border-slate-900 flex flex-col items-center text-center">
                    <div className="flex-1">
                        <h1 className="text-[2.2em] font-black tracking-tight mb-1 text-slate-900 leading-tight" style={{ letterSpacing: d?.letter_spacing || '0px' }}>
                            <InlineEditable 
                                value={fullname} 
                                onSave={(val) => updatePersonal({ fullname: val })} 
                                placeholder="Your Name"
                            />
                        </h1>
                        <p className="text-[0.9em] font-bold text-slate-500">
                            <InlineEditable 
                                value={job_title} 
                                onSave={(val) => updatePersonal({ job_title: val })} 
                                placeholder="Job Title"
                            />
                        </p>
                        <div className="flex flex-wrap justify-center gap-x-5 text-[0.7em] font-medium text-slate-600 mt-2">
                            {resume.email && <span>{resume.email}</span>}
                            {resume.phone && <span>·  {resume.phone}</span>}
                            {(resume.city || resume.country) && <span>·  {resume.city}{resume.city && resume.country ? ', ' : ''}{resume.country}</span>}
                            {resume.linkedin && <span>·  {resume.linkedin.replace('https://','')}</span>}
                            {resume.github && <span>·  {resume.github.replace('https://','')}</span>}
                            {resume.website && <span>·  {resume.website.replace('https://','')}</span>}
                        </div>
                    </div>
                    {resume.profile_photo && (
                        <div className="mt-6 flex justify-center">
                            <img 
                                src={resume.profile_photo} 
                                alt={resume.fullname} 
                                className="w-24 h-24 object-cover border border-slate-200"
                                style={{ borderRadius: d?.border_radius || '4px' }}
                            />
                        </div>
                    )}
                </header>
            </EditableSection>

            <div style={{ display: 'flex', flexDirection: 'column', gap: d?.section_spacing || '24px' }}>
                {resume.section_order?.map(sectionId => {
                    if (sectionId === 'personal' || resume.hidden_sections?.includes(sectionId)) return null;

                    if (sectionId === 'summary' && resume.summary) return (
                        <EditableSection key={sectionId} sectionId="summary">
                            <section>
                                <MinSection title="Summary" design={d} />
                                <p className="text-[0.8em] text-slate-700 leading-relaxed" style={{ lineHeight: d?.line_height || 1.5 }}>
                                    <InlineEditable 
                                        value={resume.summary} 
                                        onSave={(val) => updatePersonal({ summary: val })} 
                                        placeholder="Summary"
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
                                <MinSection title="Work Experience" design={d} />
                                <div className="space-y-5">
                                    {resume.experiences.map(exp => (
                                        <div key={exp.id}>
                                            <div className="flex justify-between mb-0.5">
                                                <h3 className="text-[0.9em] font-black text-slate-900">{exp.jobtitle}, <span className="font-bold">{exp.company}</span></h3>
                                                <span className="text-[0.75em] text-slate-500">{exp.start_date} – {exp.current ? 'Present' : exp.end_date}</span>
                                            </div>
                                            {exp.location && <p className="text-[0.7em] text-slate-400 mb-1">{exp.location}</p>}
                                            <p className="text-[0.8em] text-slate-700 whitespace-pre-line" style={{ lineHeight: d?.line_height || 1.5 }}>{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'education' && resume.education?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="education">
                            <section>
                                <MinSection title="Education" design={d} />
                                <div className="space-y-3">
                                    {resume.education.map(edu => (
                                        <div key={edu.id} className="flex justify-between">
                                            <div>
                                                <h3 className="text-[0.9em] font-black text-slate-900">{edu.degree}</h3>
                                                <p className="text-[0.8em] text-slate-600">{edu.institution}{edu.gpa ? ` · GPA: ${edu.gpa}` : ''}</p>
                                            </div>
                                            <span className="text-[0.75em] text-slate-500">{edu.start_date} – {edu.end_date}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'projects' && resume.projects?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="projects">
                            <section>
                                <MinSection title="Projects" design={d} />
                                <div className="space-y-4">
                                    {resume.projects.map(proj => (
                                        <div key={proj.id}>
                                            <div className="flex justify-between mb-0.5">
                                                <h3 className="text-[0.9em] font-black text-slate-900">{proj.title}</h3>
                                                <span className="text-[0.75em] text-slate-500">{proj.date}</span>
                                            </div>
                                            <p className="text-[0.8em] text-slate-700" style={{ lineHeight: d?.line_height || 1.5 }}>{proj.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'skills' && resume.skills?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="skills">
                            <section>
                                <MinSection title="Skills" design={d} />
                                <p className="text-[0.8em] text-slate-700 leading-relaxed">
                                    {resume.skills.map((s, i) => (
                                        <span key={s.id}>{s.name}{i < resume.skills.length - 1 ? ' · ' : ''}</span>
                                    ))}
                                </p>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'languages' && resume.languages?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="languages">
                            <section>
                                <MinSection title="Languages" design={d} />
                                {resume.languages.map(l => (
                                    <p key={l.id} className="text-[0.8em] text-slate-700">{l.name} <span className="text-slate-400">— {l.level}</span></p>
                                ))}
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'certifications' && resume.certifications?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="certifications">
                            <section>
                                <MinSection title="Certifications" design={d} />
                                {resume.certifications.map(c => (
                                    <p key={c.id} className="text-[0.8em] text-slate-700">{c.name} <span className="text-slate-400">— {c.issuer}</span></p>
                                ))}
                            </section>
                        </EditableSection>
                    );

                    // Custom Sections
                    const customSection = resume.custom_sections?.find(s => s.id === sectionId);
                    if (customSection) return (
                        <EditableSection key={sectionId} sectionId={sectionId}>
                            <section>
                                <MinSection title={customSection.title} design={d} />
                                <div className="space-y-1">
                                    {customSection.items.map(item => (
                                        <p key={item.id} className="text-[0.8em] text-slate-700 whitespace-pre-line">
                                            {item.text}
                                        </p>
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

const MinSection = ({ title, design }) => (
    <p 
        className="text-[0.65em] font-black uppercase tracking-[.3em] text-slate-400 mb-2"
        style={{
            fontWeight: design?.heading_bold ? 900 : 500,
            textTransform: design?.heading_uppercase ? 'uppercase' : 'none'
        }}
    >
        {title}
    </p>
);
