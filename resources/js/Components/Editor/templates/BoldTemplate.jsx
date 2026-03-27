import React from 'react';
import { Mail, Phone, MapPin, Globe, Award, GraduationCap, Briefcase, Sparkles, Code, Heart, Users, Trophy } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';
import { useResumeStore } from '@/Store/useResumeStore';

export const BoldTemplate = ({ resume }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#ef4444'; // Red-500 default for bold

    const sectionTitleStyle = {
        backgroundColor: accent,
        color: '#ffffff',
        padding: '8px 16px',
        display: 'inline-block',
        transform: 'skewX(-10deg)',
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        marginBottom: '20px',
        fontSize: '0.9em'
    };

    return (
        <div
            id="resume-preview-container"
            className="bg-white shadow-2xl mx-auto origin-top print:shadow-none print:m-0 overflow-hidden"
            style={{ 
                width: '210mm', 
                minHeight: '297mm', 
                padding: d?.page_margins || '40px',
                fontFamily: d?.font_family || 'Inter',
                fontSize: `${parseFloat(d?.font_size || '14px')}px`,
                color: '#000000',
                lineHeight: d?.line_height || 1.5,
                letterSpacing: d?.letter_spacing || '0px'
            }}
        >
            {/* ——— Bold Header ——— */}
            <EditableSection sectionId="personal">
                <header className="relative mb-12">
                    <div className="absolute -top-10 -left-10 w-40 h-40 opacity-10 rounded-full" style={{ backgroundColor: accent }} />
                    <div className="relative z-10 flex justify-between items-end">
                        <div className="flex-1">
                            <h1 className="text-[4em] font-black tracking-tighter leading-[0.85] mb-4">
                                <InlineEditable 
                                    value={fullname} 
                                    onSave={(val) => updatePersonal({ fullname: val })} 
                                    placeholder="Your Name"
                                    className="block"
                                />
                            </h1>
                            <p className="text-[1.2em] font-black uppercase tracking-widest text-slate-400">
                                <InlineEditable 
                                    value={job_title} 
                                    onSave={(val) => updatePersonal({ job_title: val })} 
                                    placeholder="Job Title"
                                />
                            </p>
                        </div>
                        {resume.profile_photo && (
                            <div className="ml-10">
                                <img 
                                    src={resume.profile_photo} 
                                    alt={resume.fullname} 
                                    className="w-44 h-44 object-cover border-[8px] shadow-2xl skew-x-1"
                                    style={{ borderColor: accent, borderRadius: d?.border_radius || '4px' }}
                                />
                            </div>
                        )}
                    </div>
                    
                    <div className="mt-8 flex flex-wrap gap-6 text-[0.8em] font-bold">
                        {resume.email && <div className="bg-slate-50 px-3 py-1 border-l-4" style={{ borderColor: accent }}>{resume.email}</div>}
                        {resume.phone && <div className="bg-slate-50 px-3 py-1 border-l-4" style={{ borderColor: accent }}>{resume.phone}</div>}
                        {resume.city && <div className="bg-slate-50 px-3 py-1 border-l-4" style={{ borderColor: accent }}>{resume.city}, {resume.country}</div>}
                    </div>
                </header>
            </EditableSection>

            <div className="grid grid-cols-12 gap-12">
                {/* Main */}
                <div className="col-span-8 space-y-12">
                    {resume.section_order?.filter(id => ['summary', 'experience', 'projects', 'awards', 'volunteer', 'references'].includes(id)).map(sectionId => {
                        if (resume.hidden_sections?.includes(sectionId)) return null;

                        if (sectionId === 'summary' && resume.summary) return (
                            <EditableSection key={sectionId} sectionId="summary">
                                <section>
                                    <div style={sectionTitleStyle}>Profile</div>
                                    <p className="text-[0.9em] font-medium leading-relaxed text-slate-700">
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
                                    <div style={sectionTitleStyle}>History</div>
                                    <div className="space-y-8">
                                        {resume.experiences.map(exp => (
                                            <div key={exp.id} className="relative pl-6 border-l-2 border-slate-100">
                                                <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
                                                <div className="flex justify-between items-baseline mb-2">
                                                    <h3 className="text-[1.1em] font-black text-slate-900">{exp.jobtitle}</h3>
                                                    <span className="text-[0.75em] font-black text-slate-400">{exp.start_date} — {exp.current ? 'PRESENT' : exp.end_date}</span>
                                                </div>
                                                <p className="text-[0.85em] font-bold mb-3 uppercase tracking-wider" style={{ color: accent }}>{exp.company}</p>
                                                <p className="text-[0.85em] text-slate-600 leading-relaxed">{exp.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'projects' && resume.projects?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="projects">
                                <section>
                                    <div style={sectionTitleStyle}>Ventures</div>
                                    <div className="space-y-8">
                                        {resume.projects.map(proj => (
                                            <div key={proj.id} className="relative pl-6 border-l-2 border-slate-100">
                                                <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
                                                <div className="flex justify-between items-baseline mb-2">
                                                    <h3 className="text-[1.1em] font-black text-slate-900">{proj.title}</h3>
                                                    <span className="text-[0.75em] font-black text-slate-400 uppercase">{proj.date}</span>
                                                </div>
                                                <p className="text-[0.85em] text-slate-600 leading-relaxed">{proj.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        return null;
                    })}
                </div>

                {/* Sidebar */}
                <div className="col-span-4 space-y-12">
                    {resume.section_order?.filter(id => ['skills', 'education', 'languages', 'certifications'].includes(id)).map(sectionId => {
                        if (resume.hidden_sections?.includes(sectionId)) return null;

                        if (sectionId === 'skills' && resume.skills?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="skills">
                                <section>
                                    <div style={sectionTitleStyle}>Arsenal</div>
                                    <div className="flex flex-wrap gap-2">
                                        {resume.skills.map(skill => (
                                            <div key={skill.id} className="px-3 py-1.5 bg-slate-900 text-white text-[0.7em] font-black uppercase tracking-tighter">
                                                {skill.name}
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'education' && resume.education?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="education">
                                <section>
                                    <div style={sectionTitleStyle}>Education</div>
                                    <div className="space-y-6">
                                        {resume.education.map(edu => (
                                            <div key={edu.id}>
                                                <h3 className="text-[0.9em] font-black text-slate-900 leading-tight mb-1">{edu.degree}</h3>
                                                <p className="text-[0.8em] font-bold text-slate-400 uppercase">{edu.institution}</p>
                                                <p className="text-[0.7em] font-black mt-1" style={{ color: accent }}>{edu.end_date}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'languages' && resume.languages?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="languages">
                                <section>
                                    <div style={sectionTitleStyle}>Communication</div>
                                    <div className="space-y-3">
                                        {resume.languages.map(lang => (
                                            <div key={lang.id} className="flex flex-col">
                                                <span className="text-[0.85em] font-black">{lang.name}</span>
                                                <span className="text-[0.7em] font-bold text-slate-400 uppercase tracking-widest">{lang.level}</span>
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

            {/* Accent Footer */}
            <div className="mt-20 h-4 w-full" style={{ backgroundColor: accent }} />
        </div>
    );
};
