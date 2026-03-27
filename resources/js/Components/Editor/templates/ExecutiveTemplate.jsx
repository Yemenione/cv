import React from 'react';
import { EditableSection, InlineEditable } from './TemplateHelpers';
import { Mail, Phone, MapPin, Globe, Award, GraduationCap, Briefcase, Sparkles, Code, Heart, Users, Trophy } from 'lucide-react';
import { useResumeStore } from '@/Store/useResumeStore';

/* ————————————————————————————————————
   EXECUTIVE TEMPLATE
   Dark solid left sidebar with contact/skills
   White right column for experience content
   Premium feel for senior professionals
 ———————————————————————————————————— */
export const ExecutiveTemplate = ({ resume, userAvatar }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#4f46e5';

    const photoToDisplay = resume.profile_photo || userAvatar;

    return (
        <div
            id="resume-preview-container"
            className="bg-white shadow-2xl mx-auto origin-top print:shadow-none print:m-0 flex"
            style={{ 
                width: '210mm', 
                minHeight: '297mm', 
                fontFamily: d?.font_family || 'Inter', 
                backgroundColor: 'white', 
                fontSize: `${parseFloat(d?.font_size || '14px')}px`, 
                lineHeight: d?.line_height || 1.5,
                letterSpacing: d?.letter_spacing || '0px',
                paddingTop: d?.page_margins || '40px',
                paddingBottom: d?.page_margins || '40px',
                paddingLeft: d?.page_margins || '40px',
                paddingRight: d?.page_margins || '40px',
            }}
        >
            {/* ——— LEFT SIDEBAR: dark ——— */}
            <div className="w-[72mm] flex-shrink-0 text-white py-10 px-7 space-y-7" style={{ backgroundColor: '#0f172a' }}>
                {photoToDisplay && (
                    <EditableSection sectionId="personal">
                        <div className="flex justify-center mb-6">
                            <div className="w-40 h-40 rounded-full p-1 bg-white/10 shadow-2xl border border-white/20 overflow-hidden group">
                                <img 
                                    src={photoToDisplay} 
                                    alt={resume.fullname} 
                                    className="w-full h-full rounded-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                                />
                            </div>
                        </div>
                    </EditableSection>
                )}

                <EditableSection sectionId="personal">
                    <div className="pb-6" style={{ borderBottom: `2px solid ${accent}` }}>
                        <h1 className="text-[1.8em] font-black uppercase tracking-tight leading-tight mb-1" style={{ letterSpacing: d?.letter_spacing || '0px' }}>
                            <InlineEditable 
                                value={fullname} 
                                onSave={(val) => updatePersonal({ fullname: val })} 
                                placeholder="Your Name"
                                className="break-words block"
                            />
                        </h1>
                        <p className="text-[0.7em] font-bold uppercase tracking-widest opacity-60">
                            <InlineEditable 
                                value={job_title} 
                                onSave={(val) => updatePersonal({ job_title: val })} 
                                placeholder="Job Title"
                            />
                        </p>
                    </div>
                </EditableSection>

                <EditableSection sectionId="personal">
                    <div>
                        <ExecSideSection title="Contact" accent={accent} design={d} />
                        <div className="space-y-1.5 text-[0.7em] opacity-80">
                            {resume.email && <p>{resume.email}</p>}
                            {resume.phone && <p>{resume.phone}</p>}
                            {(resume.city || resume.country) && <p>{resume.city}{resume.city && resume.country ? ', ' : ''}{resume.country}</p>}
                            {resume.linkedin && <p>{resume.linkedin.replace('https://','')}</p>}
                            {resume.github && <p>{resume.github.replace('https://','')}</p>}
                            {resume.website && <p>{resume.website.replace('https://','')}</p>}
                            {resume.nationality && <p>Nationality: {resume.nationality}</p>}
                            {resume.dob && <p>DOB: {resume.dob}</p>}
                            {resume.driving_license && <p>License: {resume.driving_license}</p>}
                            {resume.marital_status && <p>Status: {resume.marital_status}</p>}
                        </div>
                    </div>
                </EditableSection>

                {resume.section_order?.filter(id => ['skills', 'languages', 'education', 'certifications'].includes(id)).map(sectionId => {
                    if (resume.hidden_sections?.includes(sectionId)) return null;

                    if (sectionId === 'skills' && resume.skills?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="skills">
                            <div>
                                <ExecSideSection title="Skills" accent={accent} design={d} />
                                <div className="space-y-2">
                                    {resume.skills.map(skill => (
                                        <div key={skill.id}>
                                            <div className="flex justify-between text-[0.7em] mb-1 opacity-80">
                                                <span className="font-bold">{skill.name}</span>
                                                <span className="opacity-50">{skill.level}</span>
                                            </div>
                                            <div className="h-0.5 bg-white/10 rounded-full overflow-hidden">
                                                <div className="h-full rounded-full" style={{ 
                                                    backgroundColor: accent,
                                                    width: skill.level === 'Expert' ? '100%' : skill.level === 'Advanced' ? '85%' : skill.level === 'Professional' ? '70%' : skill.level === 'Intermediate' ? '50%' : '30%',
                                                    borderRadius: d?.border_radius || '4px'
                                                }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </EditableSection>
                    );

                    if (sectionId === 'languages' && resume.languages?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="languages">
                            <div>
                                <ExecSideSection title="Languages" accent={accent} design={d} />
                                <div className="space-y-1">
                                    {resume.languages.map(l => (
                                        <div key={l.id} className="flex justify-between text-[0.7em] opacity-80">
                                            <span className="font-bold">{l.name}</span>
                                            <span className="opacity-60">{l.level}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </EditableSection>
                    );

                    if (sectionId === 'education' && resume.education?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="education">
                            <div>
                                <ExecSideSection title="Education" accent={accent} design={d} />
                                <div className="space-y-3">
                                    {resume.education.map(edu => (
                                        <div key={edu.id} className="text-[0.7em] opacity-80">
                                            <p className="font-black leading-tight">{edu.degree}</p>
                                            <p className="opacity-70">{edu.institution}</p>
                                            <p className="opacity-50">{edu.start_date} – {edu.end_date}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </EditableSection>
                    );

                    if (sectionId === 'certifications' && resume.certifications?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="certifications">
                            <div>
                                <ExecSideSection title="Certifications" accent={accent} design={d} />
                                {resume.certifications.map(c => (
                                    <div key={c.id} className="text-[0.7em] opacity-80 mb-2">
                                        <p className="font-black leading-tight">{c.name}</p>
                                        <p className="opacity-60">{c.issuer} · {c.date}</p>
                                    </div>
                                ))}
                            </div>
                        </EditableSection>
                    );

                    return null;
                })}
            </div>

            <div className="flex-1 py-10 space-y-7" style={{ color: '#1e293b', paddingLeft: '80px', paddingRight: '0px' }}>
                {resume.section_order?.filter(id => !['skills', 'languages', 'education', 'certifications', 'personal'].includes(id)).map(sectionId => {
                    if (resume.hidden_sections?.includes(sectionId)) return null;

                    if (sectionId === 'summary' && resume.summary) return (
                        <EditableSection key={sectionId} sectionId="summary">
                            <section>
                                <ExecMainSection title="Professional Summary" accent={accent} design={d} />
                                <p className="text-[0.8em] text-slate-700 leading-relaxed" style={{ lineHeight: d?.line_height || 1.5 }}>
                                    <InlineEditable 
                                        value={resume.summary} 
                                        onSave={(val) => updatePersonal({ summary: val })} 
                                        placeholder="Professional Summary"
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
                                <ExecMainSection title="Work Experience" accent={accent} design={d} />
                                <div style={{ display: 'flex', flexDirection: 'column', gap: d?.section_spacing || '24px' }}>
                                    {resume.experiences.map(exp => (
                                        <div key={exp.id}>
                                            <div className="flex justify-between items-baseline mb-0.5">
                                                <h3 className="text-[0.9em] font-black text-slate-900">{exp.jobtitle}</h3>
                                                <span className="text-[0.7em] font-bold text-slate-400">{exp.start_date} — {exp.current ? 'Present' : exp.end_date}</span>
                                            </div>
                                            <p className="text-[0.85em] font-bold mb-1.5" style={{ color: accent }}>
                                                {exp.company}{exp.employment_type ? ` · ${exp.employment_type}` : ''}{exp.location ? ` · ${exp.location}` : ''}
                                            </p>
                                            <p className="text-[0.8em] text-slate-600 whitespace-pre-line" style={{ lineHeight: d?.line_height || 1.5 }}>{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'projects' && resume.projects?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="projects">
                            <section>
                                <ExecMainSection title="Projects" accent={accent} design={d} />
                                <div style={{ display: 'flex', flexDirection: 'column', gap: `calc(${d?.section_spacing || '24px'} / 2)` }}>
                                    {resume.projects.map(proj => (
                                        <div key={proj.id}>
                                            <div className="flex justify-between items-baseline mb-0.5">
                                                <h3 className="text-[0.9em] font-black text-slate-900">{proj.title}</h3>
                                                <span className="text-[0.75em] text-slate-400">{proj.date}</span>
                                            </div>
                                            <p className="text-[0.8em] text-slate-600" style={{ lineHeight: d?.line_height || 1.5 }}>{proj.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'awards' && resume.awards?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="awards">
                            <section>
                                <ExecMainSection title="Awards" accent={accent} design={d} />
                                {resume.awards.map(a => (
                                    <div key={a.id} className="mb-2">
                                        <p className="text-[0.8em] font-black">{a.title}</p>
                                        <p className="text-[0.7em] text-slate-500">{a.issuer} · {a.date}</p>
                                    </div>
                                ))}
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'volunteer' && resume.volunteer?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="volunteer">
                            <section>
                                <ExecMainSection title="Volunteer" accent={accent} design={d} />
                                {resume.volunteer.map(v => (
                                    <div key={v.id} className="mb-2">
                                        <p className="text-[0.8em] font-black">{v.role}</p>
                                        <p className="text-[0.7em] text-slate-500">{v.organization} · {v.date}</p>
                                    </div>
                                ))}
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'references' && resume.references?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="references">
                            <section>
                                <ExecMainSection title="References" accent={accent} design={d} />
                                <div className="grid grid-cols-2 gap-4">
                                    {resume.references.map(ref => (
                                        <div key={ref.id}>
                                            <p className="text-[11px] font-black">{ref.name}</p>
                                            <p className="text-[10px] text-slate-500">{ref.relationship}</p>
                                            <p className="text-[10px] text-slate-400">{ref.email}</p>
                                        </div>
                                      ))}
                                  </div>
                              </section>
                          </EditableSection>
                      );
  
                      const customSection = resume.custom_sections?.find(s => s.id === sectionId);
                      if (customSection) return (
                          <EditableSection key={sectionId} sectionId={sectionId}>
                              <section>
                                  <ExecMainSection title={customSection.title} accent={accent} design={d} />
                                  <div className="space-y-2">
                                      {customSection.items.map(item => (
                                          <p key={item.id} className="text-[0.8em] text-slate-700 leading-relaxed whitespace-pre-line">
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

const ExecSideSection = ({ title, accent, design }) => (
    <p 
        className="text-[0.65em] tracking-[.25em] mb-2" 
        style={{ 
            color: accent,
            fontWeight: design?.heading_bold ? 900 : 500,
            textTransform: design?.heading_uppercase ? 'uppercase' : 'none'
        }}
    >
        {title}
    </p>
);

const ExecMainSection = ({ title, accent, design }) => (
    <div className="flex items-center gap-3 mb-3">
        <h2 
            className="text-[0.85em] tracking-[.15em] whitespace-nowrap" 
            style={{ 
                color: accent,
                fontWeight: design?.heading_bold ? 900 : 500,
                textTransform: design?.heading_uppercase ? 'uppercase' : 'none'
            }}
        >
            {title}
        </h2>
        {design?.show_section_borders && (
            <div className="flex-1 h-[3px] bg-slate-200" style={{ backgroundColor: `${accent}44` }} />
        )}
    </div>
);
