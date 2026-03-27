import React from 'react';
import { Mail, Phone, MapPin, Globe, Award, GraduationCap, Briefcase, Sparkles, Code, Heart, Users, Trophy } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';
import { useResumeStore } from '@/Store/useResumeStore';

/* ————————————————————————————————————
   ARABIC PRO TEMPLATE
   RTL Optimized, Premium Geometric Accents,
   Sophisticated typography for Arabic/English.
———————————————————————————————————— */
export const ArabicProTemplate = ({ resume }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#4f46e5';

    return (
        <div
            id="resume-preview-container"
            dir="rtl"
            className="bg-white shadow-2xl mx-auto origin-top print:shadow-none print:m-0 flex flex-col"
            style={{ 
                width: '210mm', 
                minHeight: '297mm', 
                fontFamily: d?.font_family || 'Cairo', 
                fontSize: `${parseFloat(d?.font_size || '14px')}px`, 
                color: '#1e293b', 
                lineHeight: d?.line_height || 1.5,
                letterSpacing: d?.letter_spacing || '0px',
                paddingTop: d?.page_margins || '40px',
                paddingBottom: d?.page_margins || '40px',
                paddingLeft: d?.page_margins || '40px',
                paddingRight: d?.page_margins || '40px',
                backgroundColor: 'white'
            }}
        >
            {/* ——— Premium Header with Geometric Pattern ——— */}
            <EditableSection sectionId="personal">
                <div className="relative overflow-hidden px-12 py-12 text-white" style={{ backgroundColor: accent, margin: `calc(-1 * ${d?.page_margins || '40px'})`, marginBottom: d?.section_spacing || '24px' }}>
                    {/* SVG Geometric Background Pattern (Subtle) */}
                    <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <defs>
                            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>

                    <div className="relative z-10 flex flex-col items-center text-center">
                        <div className="space-y-6">
                            <h1 className="text-[2.5em] font-black tracking-tight mb-1" style={{ letterSpacing: d?.letter_spacing || '0px' }}>
                                <InlineEditable 
                                    value={fullname} 
                                    onSave={(val) => updatePersonal({ fullname: val })} 
                                    placeholder="الاسم الكامل"
                                />
                            </h1>
                            <p className="text-[1.2em] font-bold opacity-90 tracking-widest uppercase">
                                <InlineEditable 
                                    value={job_title} 
                                    onSave={(val) => updatePersonal({ job_title: val })} 
                                    placeholder="المسمى الوظيفي"
                                />
                            </p>
                        </div>
                        {resume.profile_photo && (
                            <div className="mt-8 flex justify-center">
                                <img 
                                    src={resume.profile_photo} 
                                    className="w-32 h-32 border-4 border-white/20 object-cover shadow-2xl" 
                                    style={{ borderRadius: d?.border_radius || '4px' }}
                                    alt="Profile" 
                                />
                            </div>
                        )}
                    </div>

                    <div className="relative z-10 mt-8 flex flex-wrap justify-center gap-y-4 gap-x-10 text-[0.75em] font-bold opacity-80 pt-6 border-t border-white/10">
                        <div className="flex items-center gap-2"><span>✉</span> {resume.email}</div>
                        <div className="flex items-center gap-2"><span>📞</span> {resume.phone}</div>
                        <div className="flex items-center gap-2"><span>📍</span> {resume.city}{resume.city && resume.country ? '، ' : ''}{resume.country}</div>
                        {resume.linkedin && <div className="flex items-center gap-2"><span>in</span> {resume.linkedin.replace('https://','')}</div>}
                        {resume.github && <div className="flex items-center gap-2"><span>⌥</span> {resume.github.replace('https://','')}</div>}
                        {resume.website && <div className="flex items-center gap-2"><span>🌐</span> {resume.website.replace('https://','')}</div>}
                        
                        {/* New Professional Fields */}
                        {resume.nationality && <div className="flex items-center gap-2"><span>🏳</span> الجنسية: {resume.nationality}</div>}
                        {resume.dob && <div className="flex items-center gap-2"><span>🎂</span> الميلاد: {resume.dob}</div>}
                        {resume.driving_license && <div className="flex items-center gap-2"><span>🚗</span> الرخصة: {resume.driving_license}</div>}
                        {resume.marital_status && <div className="flex items-center gap-2"><span>💍</span> الحالة: {resume.marital_status}</div>}
                    </div>
                </div>
            </EditableSection>

            <div className="flex-1" style={{ display: 'flex', flexDirection: 'column', gap: d?.section_spacing || '24px' }}>
                {/* Main Content Grid */}
                <div className="grid grid-cols-12 gap-10">
                    {/* Right column (Experience/Projects/Summary) */}
                    <div className="col-span-8" style={{ display: 'flex', flexDirection: 'column', gap: d?.section_spacing || '24px' }}>
                        {resume.section_order?.filter(id => ['summary', 'experience', 'projects', 'awards', 'volunteer', 'references'].includes(id) || resume.custom_sections?.some(s => s.id === id)).map(sectionId => {
                            if (resume.hidden_sections?.includes(sectionId)) return null;

                            if (sectionId === 'summary' && resume.summary) return (
                                <EditableSection key={sectionId} sectionId="summary">
                                    <section>
                                        <ArabicSectionTitle title="الملخص المهني" accent={accent} design={d} />
                                        <p className="text-[0.8em] text-slate-700 text-justify" style={{ lineHeight: d?.line_height || 1.5 }}>
                                            <InlineEditable 
                                                value={resume.summary} 
                                                onSave={(val) => updatePersonal({ summary: val })} 
                                                placeholder="الملخص المهني"
                                                multiline
                                                className="block w-full"
                                            />
                                        </p>
                                    </section>
                                </EditableSection>
                            );

                            if (sectionId === 'experience' && resume.experiences?.length > 0) {
                                return (
                                    <EditableSection key={sectionId} sectionId="experience">
                                        <section>
                                            <ArabicSectionTitle title="الخبرة المهنية" accent={accent} design={d} />
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: `calc(${d?.section_spacing || '24px'} / 1.5)` }}>
                                                {resume.experiences.map(exp => (
                                                    <div key={exp.id} className="relative pr-24 border-r-[8px]" style={{ borderColor: accent }}>
                                                        <div className="absolute right-[-13px] top-1.5 w-5 h-5 rounded-full" style={{ backgroundColor: accent }} />
                                                        <div className="flex justify-between items-baseline mb-1">
                                                            <h3 className="text-[0.9em] font-black text-slate-900">{exp.jobtitle}</h3>
                                                            <span className="text-[0.7em] font-bold text-slate-400">{exp.start_date} — {exp.current ? 'الآن' : exp.end_date}</span>
                                                        </div>
                                                        <p className="text-[0.8em] font-bold mb-2 uppercase tracking-wide" style={{ color: accent }}>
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

                            // Custom Sections
                            const customSection = resume.custom_sections?.find(s => s.id === sectionId);
                            if (customSection) {
                                return (
                                    <EditableSection key={sectionId} sectionId={sectionId}>
                                        <section>
                                            <ArabicSectionTitle title={customSection.title} accent={accent} design={d} />
                                            <div className="space-y-3">
                                                {customSection.items.map(item => (
                                                    <p key={item.id} className="text-[0.8em] text-slate-700 whitespace-pre-line leading-relaxed">
                                                        {item.text}
                                                    </p>
                                                ))}
                                            </div>
                                        </section>
                                    </EditableSection>
                                );
                            }

                            if (sectionId === 'projects' && resume.projects?.length > 0) {
                                return (
                                    <EditableSection key={sectionId} sectionId="projects">
                                        <section>
                                            <ArabicSectionTitle title="المشاريع" accent={accent} design={d} />
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: `calc(${d?.section_spacing || '24px'} / 2)` }}>
                                                {resume.projects.map(proj => (
                                                    <div key={proj.id} className="pr-12 border-r-[5px]" style={{ borderColor: accent }}>
                                                        <h3 className="text-[0.85em] font-black text-slate-900 mb-1">{proj.title}</h3>
                                                        <p className="text-[0.75em] text-slate-500 mb-2">{proj.date}</p>
                                                        <p className="text-[0.8em] text-slate-600" style={{ lineHeight: d?.line_height || 1.5 }}>{proj.description}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </section>
                                    </EditableSection>
                                );
                            }

                            if (sectionId === 'awards' && resume.awards?.length > 0) {
                                return (
                                    <EditableSection key={sectionId} sectionId="awards">
                                        <section>
                                            <ArabicSectionTitle title="الجوائز والتقدير" accent={accent} design={d} />
                                            <div className="space-y-3">
                                                {resume.awards.map(a => (
                                                    <div key={a.id} className="flex justify-between items-start text-[0.8em]">
                                                        <div>
                                                            <p className="font-black text-slate-900">{a.title}</p>
                                                            <p className="text-slate-500 text-[0.9em]">{a.issuer}</p>
                                                        </div>
                                                        <span className="text-slate-400 font-bold">{a.date}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </section>
                                    </EditableSection>
                                );
                            }

                            if (sectionId === 'volunteer' && resume.volunteer?.length > 0) {
                                return (
                                    <EditableSection key={sectionId} sectionId="volunteer">
                                        <section>
                                            <ArabicSectionTitle title="العمل التطوعي" accent={accent} design={d} />
                                            <div className="space-y-4">
                                                {resume.volunteer.map(v => (
                                                    <div key={v.id} className="pr-12 border-r-[5px]" style={{ borderColor: accent }}>
                                                        <h3 className="text-[0.85em] font-black text-slate-900">{v.role}</h3>
                                                        <p className="text-[0.8em] font-bold" style={{ color: accent }}>{v.organization}</p>
                                                        <p className="text-[0.8em] text-slate-600 whitespace-pre-line">{v.description}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </section>
                                    </EditableSection>
                                );
                            }

                            if (sectionId === 'references' && resume.references?.length > 0) {
                                return (
                                    <EditableSection key={sectionId} sectionId="references">
                                        <section>
                                            <ArabicSectionTitle title="المراجع" accent={accent} design={d} />
                                            <div className="grid grid-cols-2 gap-6">
                                                {resume.references.map(r => (
                                                    <div key={r.id}>
                                                        <p className="text-[0.85em] font-black text-slate-900">{r.name}</p>
                                                        <p className="text-[0.75em] font-bold" style={{ color: accent }}>{r.role} — {r.company}</p>
                                                        <p className="text-[0.75em] text-slate-500 tracking-wide">{r.email} | {r.phone}</p>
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

                    {/* Left column (Skills/Edu/Languages) */}
                    <div className="col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: d?.section_spacing || '24px' }}>
                        {resume.section_order?.filter(id => ['skills', 'education', 'languages', 'certifications'].includes(id)).map(sectionId => {
                            if (resume.hidden_sections?.includes(sectionId)) return null;

                            if (sectionId === 'education' && resume.education?.length > 0) {
                                return (
                                    <EditableSection key={sectionId} sectionId="education">
                                        <section>
                                            <ArabicSectionTitle title="التعليم" accent={accent} design={d} />
                                            <div className="space-y-4">
                                                {resume.education.map(edu => (
                                                    <div key={edu.id}>
                                                        <h3 className="text-[0.85em] font-black text-slate-900 leading-tight">{edu.degree}</h3>
                                                        <p className="text-[0.75em] font-bold" style={{ color: accent }}>{edu.institution}</p>
                                                        <p className="text-[0.7em] text-slate-400 mt-1">{edu.start_date} — {edu.end_date}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </section>
                                    </EditableSection>
                                );
                            }

                            if (sectionId === 'skills' && resume.skills?.length > 0) {
                                return (
                                    <EditableSection key={sectionId} sectionId="skills">
                                        <section>
                                            <ArabicSectionTitle title="المهارات" accent={accent} design={d} />
                                            <div className="flex flex-wrap gap-2">
                                                {resume.skills.map(s => (
                                                    <span 
                                                        key={s.id} 
                                                        className="px-2 py-1 text-[0.75em] font-black tracking-wide bg-slate-100 text-slate-600 border border-slate-200"
                                                        style={{ borderRadius: d?.border_radius || '4px' }}
                                                    >
                                                        {s.name}
                                                    </span>
                                                ))}
                                            </div>
                                        </section>
                                    </EditableSection>
                                );
                            }

                            if (sectionId === 'languages' && resume.languages?.length > 0) {
                                return (
                                    <EditableSection key={sectionId} sectionId="languages">
                                        <section>
                                            <ArabicSectionTitle title="اللغات" accent={accent} design={d} />
                                            <div className="space-y-2">
                                                {resume.languages.map(l => (
                                                    <div key={l.id} className="flex justify-between text-[0.8em]">
                                                        <span className="font-bold text-slate-700">{l.name}</span>
                                                        <span className="text-slate-400 text-[0.75em]">{l.level}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </section>
                                    </EditableSection>
                                );
                            }

                            if (sectionId === 'certifications' && resume.certifications?.length > 0) {
                                return (
                                    <EditableSection key={sectionId} sectionId="certifications">
                                        <section>
                                            <ArabicSectionTitle title="الشهادات" accent={accent} design={d} />
                                            <div className="space-y-3">
                                                {resume.certifications.map(c => (
                                                    <div key={c.id}>
                                                        <p className="text-[0.8em] font-black text-slate-900 leading-tight">{c.name}</p>
                                                        <p className="text-[0.7em] text-slate-500 mt-1">{c.issuer} · {c.date}</p>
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
            </div>

            {/* Subtle Footer Accent */}
            <div className="h-2 w-full mt-auto" style={{ backgroundColor: accent, opacity: 0.1, margin: `calc(-1 * ${d?.page_margins || '40px'})`, marginTop: d?.section_spacing || '24px' }} />
        </div>
    );
};

const ArabicSectionTitle = ({ title, accent, design }) => (
    <div className="mb-4">
        <h2 
            className="text-[0.9em] mb-1" 
            style={{ 
                color: accent,
                fontWeight: design?.heading_bold ? 900 : 500,
                textTransform: design?.heading_uppercase ? 'uppercase' : 'none',
                letterSpacing: '0.1em'
            }}
        >
            {title}
        </h2>
        {design?.show_section_borders && (
            <div className="h-0.5 w-10 rounded-full" style={{ backgroundColor: accent }} />
        )}
    </div>
);
