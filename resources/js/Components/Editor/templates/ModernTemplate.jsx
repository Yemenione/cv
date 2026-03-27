import React from 'react';
import { Mail, Phone, MapPin, Globe, Award, GraduationCap, Briefcase, Sparkles, Code, Heart, Users, Trophy } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';
import { useResumeStore } from '@/Store/useResumeStore';

/* ————————————————————————————————————
   MODERN TEMPLATE
   Full-width header with colored banner,
   single-column layout, horizontal skill tags
———————————————————————————————————— */
// ——— MODERN TEMPLATE ———
export const ModernTemplate = ({ resume, userAvatar }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#4f46e5';
    
    // Choose the photo to display
    const photoToDisplay = resume.profile_photo || userAvatar;

    return (
        <div
            id="resume-preview-container"
            dir="ltr"
            className="bg-white shadow-2xl mx-auto origin-top print:shadow-none print:m-0"
            style={{ 
                width: '210mm', 
                minHeight: '297mm', 
                fontFamily: d?.font_family || 'Inter', 
                color: '#1e293b', 
                lineHeight: d?.line_height || 1.5,
                letterSpacing: d?.letter_spacing || '0px',
                paddingTop: d?.page_margins || '40px',
                paddingBottom: d?.page_margins || '40px',
                paddingLeft: d?.page_margins || '40px',
                paddingRight: d?.page_margins || '40px',
                backgroundColor: 'white', 
                fontSize: `${parseFloat(d?.font_size || '14px')}px`
            }}
        >
            {/* ——— Colored Header Banner ——— */}
            <EditableSection sectionId="personal">
                <div className="px-12 py-10 text-white text-center" style={{ backgroundColor: accent, margin: `calc(-1 * ${d?.page_margins || '40px'})`, marginBottom: d?.section_spacing || '24px' }}>
                    <div className="flex flex-col items-center">
                        <div className="flex-1">
                            <h1 className="text-[3em] font-black uppercase tracking-tighter mb-1" style={{ letterSpacing: d?.letter_spacing || '0px' }}>
                                <InlineEditable 
                                    value={fullname} 
                                    onSave={(val) => updatePersonal({ fullname: val })} 
                                    placeholder="Your Name"
                                />
                            </h1>
                            <p className="text-[1.25em] font-bold opacity-80 mb-5 tracking-widest uppercase">
                                <InlineEditable 
                                    value={job_title} 
                                    onSave={(val) => updatePersonal({ job_title: val })} 
                                    placeholder="Job Title"
                                />
                            </p>
                            <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-[0.7em] font-bold opacity-90">
                                {resume.email !== undefined && (
                                    <span className="flex items-center gap-1">
                                        ✉ 
                                        <InlineEditable 
                                            value={resume.email} 
                                            onSave={(val) => updatePersonal({ email: val })} 
                                            placeholder="Email"
                                        />
                                    </span>
                                )}
                                {resume.phone !== undefined && (
                                    <span className="flex items-center gap-1">
                                        📞 
                                        <InlineEditable 
                                            value={resume.phone} 
                                            onSave={(val) => updatePersonal({ phone: val })} 
                                            placeholder="Phone"
                                        />
                                    </span>
                                )}
                                {(resume.city !== undefined || resume.country !== undefined) && (
                                    <span className="flex items-center gap-1 text-nowrap">
                                        📍 
                                        <InlineEditable 
                                            value={resume.city} 
                                            onSave={(val) => updatePersonal({ city: val })} 
                                            placeholder="City"
                                        />
                                        <span>, </span>
                                        <InlineEditable 
                                            value={resume.country} 
                                            onSave={(val) => updatePersonal({ country: val })} 
                                            placeholder="Country"
                                        />
                                    </span>
                                )}
                                {resume.linkedin && <span>in {resume.linkedin.replace('https://','')}</span>}
                                {resume.github && <span>⌥ {resume.github.replace('https://','')}</span>}
                                {resume.website && <span>🌐 {resume.website.replace('https://','')}</span>}
                                
                                {/* New Professional Fields */}
                                {resume.nationality && (
                                    <span className="flex items-center gap-1">
                                        🏳 
                                        <InlineEditable 
                                            value={resume.nationality} 
                                            onSave={(val) => updatePersonal({ nationality: val })} 
                                            placeholder="Nationality"
                                        />
                                    </span>
                                )}
                                {resume.dob && (
                                    <span className="flex items-center gap-1">
                                        🎂 
                                        <InlineEditable 
                                            value={resume.dob} 
                                            onSave={(val) => updatePersonal({ dob: val })} 
                                            placeholder="DOB"
                                        />
                                    </span>
                                )}
                                {resume.driving_license && (
                                    <span className="flex items-center gap-1 text-nowrap">
                                        🚗 
                                        <InlineEditable 
                                            value={resume.driving_license} 
                                            onSave={(val) => updatePersonal({ driving_license: val })} 
                                            placeholder="License"
                                        />
                                    </span>
                                )}
                                {resume.marital_status && (
                                    <span className="flex items-center gap-1 text-nowrap">
                                        💍 
                                        <InlineEditable 
                                            value={resume.marital_status} 
                                            onSave={(val) => updatePersonal({ marital_status: val })} 
                                            placeholder="Status"
                                        />
                                    </span>
                                )}
                            </div>
                        </div>
                        {photoToDisplay && (
                            <div className="mt-8 flex justify-center">
                                <img 
                                    src={photoToDisplay} 
                                    alt={resume.fullname} 
                                    className="w-32 h-32 object-cover border-[6px] border-white/30 shadow-2xl rounded-full"
                                />
                            </div>
                        )}
                    </div>
                </div>
            </EditableSection>

            <div style={{ display: 'flex', flexDirection: 'column', gap: d?.section_spacing || '24px' }}>
                {resume.section_order?.map(sectionId => {
                    if (sectionId === 'personal' || resume.hidden_sections?.includes(sectionId)) return null;

                    // Experience
                    if (sectionId === 'experience' && resume.experiences?.length > 0) {
                        return (
                            <EditableSection key={sectionId} sectionId="experience">
                                <section>
                                    <ModernSection title="Experience" accent={accent} design={d} />
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: `calc(${d?.section_spacing || '24px'} / 1.5)` }}>
                                        {resume.experiences.map(exp => (
                                            <div key={exp.id} className="pl-16 relative" style={{ borderLeft: `6px solid ${accent}` }}>
                                                {/* Even larger and more shifted inward markers */}
                                                <div className="absolute left-[-11px] top-1.5 w-4 h-4 rounded-full" style={{ backgroundColor: accent }} />
                                                <div className="flex justify-between items-baseline mb-0.5">
                                                    <h3 className="text-[0.9em] font-black text-slate-900">{exp.jobtitle}</h3>
                                                    <span className="text-[0.7em] font-bold text-slate-400">{exp.start_date} — {exp.current ? 'Present' : exp.end_date}</span>
                                                </div>
                                                <p className="text-[0.8em] font-bold mb-1" style={{ color: accent }}>
                                                  {exp.company}{exp.employment_type ? ` · ${exp.employment_type}` : ''}{exp.location ? ` · ${exp.location}` : ''}
                                                </p>
                                                <p className="text-[0.8em] text-slate-600 whitespace-pre-line" style={{ lineHeight: d?.line_height || 1.5 }}>{exp.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );
                    }

                    // Education
                    if (sectionId === 'education' && resume.education?.length > 0) {
                        return (
                            <EditableSection key={sectionId} sectionId="education">
                                <section>
                                    <ModernSection title="Education" accent={accent} design={d} />
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: `calc(${d?.section_spacing || '24px'} / 2)` }}>
                                        {resume.education.map(edu => (
                                            <div key={edu.id} className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="text-[0.9em] font-black text-slate-900">{edu.degree}</h3>
                                                    <p className="text-[0.8em] font-bold" style={{ color: accent }}>{edu.institution}</p>
                                                    {edu.gpa && <p className="text-[0.7em] text-slate-500">GPA: {edu.gpa}</p>}
                                                </div>
                                                <span className="text-[0.7em] font-bold text-slate-400 text-right">{edu.start_date} — {edu.end_date}</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );
                    }

                    // Projects
                    if (sectionId === 'projects' && resume.projects?.length > 0) {
                        return (
                            <EditableSection key={sectionId} sectionId="projects">
                                <section>
                                    <ModernSection title="Projects" accent={accent} design={d} />
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: `calc(${d?.section_spacing || '24px'} / 2)` }}>
                                        {resume.projects.map(proj => (
                                            <div key={proj.id} className="pl-16 relative" style={{ borderLeft: `6px solid ${accent}` }}>
                                                <div className="absolute left-[-11px] top-1.5 w-4 h-4 rounded-full" style={{ backgroundColor: accent }} />
                                                <div className="flex justify-between items-baseline mb-0.5">
                                                    <h3 className="text-[0.9em] font-black text-slate-900">{proj.title}</h3>
                                                    <span className="text-[0.7em] font-bold text-slate-400">{proj.date}</span>
                                                </div>
                                                <p className="text-[0.8em] text-slate-600" style={{ lineHeight: d?.line_height || 1.5 }}>{proj.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );
                    }

                    // Skills
                    if (sectionId === 'skills' && resume.skills?.length > 0) {
                        return (
                            <EditableSection key={sectionId} sectionId="skills">
                                <section>
                                    <ModernSection title="Skills" accent={accent} design={d} />
                                    <div className="flex flex-wrap gap-2">
                                        {resume.skills.map(skill => (
                                            <span 
                                                key={skill.id} 
                                                className="px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white shadow-sm" 
                                                style={{ backgroundColor: accent, borderRadius: d?.border_radius || '4px' }}
                                            >
                                                {skill.name}
                                            </span>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );
                    }

                    // Custom Sections
                    const customSection = resume.custom_sections?.find(s => s.id === sectionId);
                    if (customSection) {
                        return (
                            <EditableSection key={sectionId} sectionId={sectionId}>
                                <section>
                                    <ModernSection title={customSection.title} accent={accent} design={d} />
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        {customSection.items.map(item => (
                                            <p key={item.id} className="text-[0.8em] text-slate-600 whitespace-pre-line" style={{ lineHeight: d?.line_height || 1.5 }}>
                                                {item.text}
                                            </p>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );
                    }
// ... rest remains mostly same but I'll update the Section component later ...

                    // Languages
                    if (sectionId === 'languages' && resume.languages?.length > 0) {
                        return (
                            <EditableSection key={sectionId} sectionId="languages">
                                <section>
                                    <ModernSection title="Languages" accent={accent} design={d} />
                                    <div className="space-y-1">
                                        {resume.languages.map(l => (
                                            <div key={l.id} className="flex justify-between text-[0.8em] font-bold">
                                                <span>{l.name}</span>
                                                <span className="text-slate-400 text-[0.7em] uppercase">{l.level}</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );
                    }

                    // Certifications
                    if (sectionId === 'certifications' && resume.certifications?.length > 0) {
                        return (
                            <EditableSection key={sectionId} sectionId="certifications">
                                <section>
                                    <ModernSection title="Certifications" accent={accent} design={d} />
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        {resume.certifications.map(c => (
                                            <div key={c.id}>
                                                <p className="text-[0.8em] font-black">{c.name}</p>
                                                <p className="text-[0.7em] text-slate-500">{c.issuer} · {c.date}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );
                    }

                    // Awards
                    if (sectionId === 'awards' && resume.awards?.length > 0) {
                        return (
                            <EditableSection key={sectionId} sectionId="awards">
                                <section>
                                    <ModernSection title="Awards" accent={accent} design={d} />
                                    <div className="space-y-2">
                                        {resume.awards.map(a => (
                                            <div key={a.id} className="flex justify-between text-[0.8em]">
                                                <span className="font-black">{a.title}</span>
                                                <span className="text-slate-400 text-[0.9em]">{a.issuer} · {a.date}</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );
                    }
                    
                    // Volunteer
                    if (sectionId === 'volunteer' && resume.volunteer?.length > 0) {
                        return (
                            <EditableSection key={sectionId} sectionId="volunteer">
                                <section>
                                    <ModernSection title="Volunteer" accent={accent} design={d} />
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        {resume.volunteer.map(v => (
                                            <div key={v.id}>
                                                <h3 className="text-[0.9em] font-black text-slate-900">{v.role}</h3>
                                                <p className="text-[0.8em] font-bold" style={{ color: accent }}>{v.organization}</p>
                                                <p className="text-[0.8em] text-slate-600 italic whitespace-pre-line">{v.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );
                    }

                    // References
                    if (sectionId === 'references' && resume.references?.length > 0) {
                      return (
                          <EditableSection key={sectionId} sectionId="references">
                              <section>
                                  <ModernSection title="References" accent={accent} design={d} />
                                  <div className="grid grid-cols-2 gap-4">
                                      {resume.references.map(r => (
                                          <div key={r.id}>
                                              <p className="text-[0.8em] font-black text-slate-900">{r.name}</p>
                                              <p className="text-[0.70em] font-bold text-slate-500 uppercase tracking-wider">{r.role} — {r.company}</p>
                                              <p className="text-[0.75em] text-slate-400">{r.email} · {r.phone}</p>
                                          </div>
                                      ))}
                                  </div>
                              </section>
                          </EditableSection>
                      );
                  }

                    return null;
                })}
            </div>
        </div>
    );
};

const ModernSection = ({ title, accent, design }) => (
    <div className="flex items-center gap-3 mb-3">
        <h2 
            className="text-[0.9em] tracking-[.2em]" 
            style={{ 
                color: accent,
                fontWeight: design?.heading_bold ? 900 : 500,
                textTransform: design?.heading_uppercase ? 'uppercase' : 'none'
            }}
        >
            {title}
        </h2>
        {design?.show_section_borders && (
            <div className="flex-1 h-px" style={{ backgroundColor: `${accent}33` }} />
        )}
    </div>
);
