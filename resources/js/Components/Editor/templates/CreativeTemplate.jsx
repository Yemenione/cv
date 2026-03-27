import React from 'react';
import { EditableSection, InlineEditable } from './TemplateHelpers';
import { useResumeStore } from '@/Store/useResumeStore';

/* ————————————————————————————————————
   CREATIVE TEMPLATE
   Bold typography, high-contrast sidebar,
   vibrant accent headers, and modern spacing.
 ———————————————————————————————————— */
export const CreativeTemplate = ({ resume }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#4f46e5';

    return (
        <div 
            id="resume-preview-container"
            dir="ltr"
            className="bg-white shadow-2xl mx-auto origin-top print:shadow-none print:m-0 flex"
            style={{ 
                width: '210mm', 
                minHeight: '297mm', 
                fontFamily: d?.font_family || 'Inter', 
                fontSize: `${parseFloat(d?.font_size || '14px')}px`, 
                color: '#0f172a', 
                lineHeight: d?.line_height || 1.5,
                direction: 'ltr'
            }}
        >
            {/* ——— Bold Left Sidebar ——— */}
            <div className="w-[85mm] flex-shrink-0 bg-slate-900 text-white p-12 flex flex-col justify-between">
                <div className="space-y-12">
                    <EditableSection sectionId="personal">
                        <div className="space-y-6">
                            {resume.profile_photo && (
                                <img 
                                    src={resume.profile_photo} 
                                    alt={resume.fullname} 
                                    className="w-32 h-32 object-cover border-4 border-white/10 shadow-2xl"
                                    style={{ borderRadius: d?.border_radius || '8px' }}
                                />
                            )}
                            <div className="w-12 h-2 rounded-full" style={{ backgroundColor: accent }} />
                            <h1 className="text-[2.5em] font-black uppercase tracking-tighter leading-none break-words">
                                <InlineEditable 
                                    value={fullname} 
                                    onSave={(val) => updatePersonal({ fullname: val })} 
                                    placeholder="Your Name"
                                    className="block"
                                />
                            </h1>
                            <p className="text-[0.8em] font-bold opacity-50 uppercase tracking-[.25em]">
                                <InlineEditable 
                                    value={job_title} 
                                    onSave={(val) => updatePersonal({ job_title: val })} 
                                    placeholder="Job Title"
                                />
                            </p>
                        </div>
                    </EditableSection>
                    {/* Contact (on Side) */}
                    <EditableSection sectionId="personal">
                        <div className="space-y-6">
                            <CreativeSideSection title="Contact" />
                            <div className="space-y-3 text-[0.7em] font-bold text-slate-400">
                               {resume.email && <div className="flex items-center gap-3"><span>✉</span> {resume.email}</div>}
                               {resume.phone && <div className="flex items-center gap-3"><span>📞</span> {resume.phone}</div>}
                               {(resume.city || resume.country) && <div className="flex items-center gap-3"><span>📍</span> {resume.city}, {resume.country}</div>}
                               {resume.linkedin && <div className="flex items-center gap-3"><span>in</span> {resume.linkedin.replace('https://','')}</div>}
                               {resume.github && <div className="flex items-center gap-3"><span>⌥</span> {resume.github.replace('https://','')}</div>}
                               {resume.website && <div className="flex items-center gap-3"><span>🌐</span> {resume.website.replace('https://','')}</div>}
                            </div>
                        </div>
                    </EditableSection>

                    {/* Sidebar Sections */}
                    {resume.section_order?.filter(id => ['skills', 'languages', 'certifications', 'awards'].includes(id)).map(sectionId => {
                        if (resume.hidden_sections?.includes(sectionId)) return null;

                        if (sectionId === 'skills' && resume.skills?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="skills">
                                <div className="space-y-6">
                                    <CreativeSideSection title="Skills" />
                                    <div className="flex flex-wrap gap-2">
                                        {resume.skills.map(s => (
                                            <span key={s.id} className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[0.65em] font-black uppercase tracking-widest leading-none">
                                                {s.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </EditableSection>
                        );

                        if (sectionId === 'languages' && resume.languages?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="languages">
                                <div className="space-y-6">
                                    <CreativeSideSection title="Languages" />
                                    <div className="space-y-3">
                                        {resume.languages.map(l => (
                                            <div key={l.id} className="flex justify-between items-center text-[0.7em] font-bold">
                                                <span className="text-white">{l.name}</span>
                                                <span className="text-slate-500 uppercase">{l.level}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </EditableSection>
                        );

                        if (sectionId === 'certifications' && resume.certifications?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="certifications">
                                <div className="space-y-6">
                                    <CreativeSideSection title="Certifications" />
                                    <div className="space-y-4">
                                        {resume.certifications.map(c => (
                                            <div key={c.id}>
                                                <h3 className="text-[0.75em] font-black text-white leading-tight mb-1">{c.name}</h3>
                                                <p className="text-[0.65em] font-bold text-slate-500 italic">{c.issuer} • {c.date}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </EditableSection>
                        );

                        return null;
                    })}
                </div>

                {/* Bottom Accent */}
                <div className="w-full aspect-square opacity-20" style={{ 
                    background: `radial-gradient(circle at bottom left, ${accent} 0%, transparent 70%)`
                }} />
            </div>

            {/* ——— Main Content ——— */}
            <div className="flex-1 p-16 space-y-12 overflow-hidden">
                {resume.section_order?.filter(id => ['experience', 'education', 'projects', 'summary'].includes(id)).map(sectionId => {
                    if (resume.hidden_sections?.includes(sectionId)) return null;

                    if (sectionId === 'summary' && resume.summary) return (
                        <EditableSection key={sectionId} sectionId="summary">
                            <section className="relative">
                                <div className="absolute -left-6 top-0 w-1 h-full rounded-full" style={{ backgroundColor: accent }} />
                                <p className="text-[0.8em] leading-relaxed text-slate-600 font-medium italic">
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
                            <section>
                                <CreativeMainTitle title="Experience" accent={accent} />
                                <div className="space-y-10 mt-8">
                                    {resume.experiences.map(exp => (
                                        <div key={exp.id} className="relative">
                                            <div className="flex justify-between items-baseline mb-2">
                                                <h3 className="text-[0.95em] font-black text-slate-900 uppercase tracking-tighter">{exp.jobtitle}</h3>
                                                <div className="text-[0.7em] font-black tabular-nums bg-slate-100 px-2 py-1 rounded-lg text-slate-500">
                                                    {exp.start_date} — {exp.current ? 'PRESENT' : exp.end_date}
                                                </div>
                                            </div>
                                            <p className="text-[0.8em] font-bold mb-3" style={{ color: accent }}>{exp.company}{exp.location ? ` | ${exp.location}` : ''}</p>
                                            <p className="text-[0.8em] text-slate-500 leading-relaxed whitespace-pre-line">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'education' && resume.education?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="education">
                            <section>
                                <CreativeMainTitle title="Education" accent={accent} />
                                <div className="grid grid-cols-1 gap-6 mt-8">
                                    {resume.education.map(edu => (
                                        <div key={edu.id} className="flex gap-6">
                                            <div className="text-[0.7em] font-black text-slate-300 w-20 flex-shrink-0">{edu.start_date}—{edu.end_date}</div>
                                            <div>
                                                <h3 className="text-[0.85em] font-black text-slate-900 uppercase">{edu.degree}</h3>
                                                <p className="text-[0.75em] font-bold" style={{ color: accent }}>{edu.institution}</p>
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
                                <CreativeMainTitle title="Projects" accent={accent} />
                                <div className="space-y-8 mt-8">
                                    {resume.projects.map(proj => (
                                        <div key={proj.id}>
                                            <h3 className="text-[0.85em] font-black text-slate-900 uppercase tracking-wide">{proj.title}</h3>
                                            <p className="text-[0.7em] text-slate-400 mb-2">{proj.date}</p>
                                            <p className="text-[0.8em] text-slate-500 leading-relaxed">{proj.description}</p>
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

const CreativeSideSection = ({ title }) => (
    <h2 className="text-[0.7em] font-black uppercase tracking-[.4em] text-white/40 border-b border-white/10 pb-2">{title}</h2>
);

const CreativeMainTitle = ({ title, accent }) => (
    <div className="flex items-center gap-4">
        <h2 className="text-[0.85em] font-black uppercase tracking-[.3em] text-slate-900 whitespace-nowrap">{title}</h2>
        <div className="h-px flex-1 bg-slate-100" />
        <div className="w-2 h-2 rotate-45" style={{ backgroundColor: accent }} />
    </div>
);
