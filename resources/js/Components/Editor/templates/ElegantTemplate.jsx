import React from 'react';
import { Mail, Phone, MapPin, Globe, Award, GraduationCap, Briefcase, Sparkles, Code, Heart, Users, Trophy } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';
import { useResumeStore } from '@/Store/useResumeStore';

export const ElegantTemplate = ({ resume }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#c084fc'; // Soft purple/lavender default for elegance

    return (
        <div
            id="resume-preview-container"
            className="bg-white shadow-2xl mx-auto origin-top transition-transform duration-500 print:shadow-none print:m-0"
            style={{ 
                width: '210mm', 
                minHeight: '297mm', 
                padding: `calc(${d?.page_margins || '40px'} * 1.5)`,
                fontFamily: 'Playfair Display, serif',
                fontSize: `${parseFloat(d?.font_size || '14px')}px`,
                color: '#1e293b',
                lineHeight: 1.8,
                letterSpacing: '0.01em'
            }}
        >
            {/* ——— Elegant Header ——— */}
            <EditableSection sectionId="personal">
                <header className="text-center mb-16 px-10">
                    {resume.profile_photo && (
                        <div className="flex justify-center mb-10">
                            <div className="relative group">
                                <div className="absolute inset-0 bg-slate-900 rotate-3 transition-transform group-hover:rotate-6 opacity-5" style={{ borderRadius: d?.border_radius || '4px' }} />
                                <img 
                                    src={resume.profile_photo} 
                                    alt={resume.fullname} 
                                    className="relative z-10 w-40 h-48 object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                                    style={{ borderRadius: d?.border_radius || '4px' }}
                                />
                            </div>
                        </div>
                    )}
                    <h1 className="text-[3.5em] font-black tracking-tight mb-4 text-slate-900 leading-none">
                        <InlineEditable 
                            value={fullname} 
                            onSave={(val) => updatePersonal({ fullname: val })} 
                            placeholder="Your Name"
                        />
                    </h1>
                    <div className="flex items-center justify-center gap-4 mb-8">
                        <div className="h-px w-8" style={{ backgroundColor: accent }} />
                        <p className="text-[0.9em] font-medium italic text-slate-500 tracking-[0.2em] uppercase">
                            <InlineEditable 
                                value={job_title} 
                                onSave={(val) => updatePersonal({ job_title: val })} 
                                placeholder="Job Title"
                            />
                        </p>
                        <div className="h-px w-8" style={{ backgroundColor: accent }} />
                    </div>
                    
                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-[0.75em] font-medium text-slate-400">
                        {resume.email && <span>{resume.email}</span>}
                        {resume.phone && <span>{resume.phone}</span>}
                        {(resume.city || resume.country) && <span>{resume.city}{resume.city && resume.country ? ', ' : ''}{resume.country}</span>}
                    </div>
                </header>
            </EditableSection>

            <div className="space-y-16">
                {resume.section_order?.map(sectionId => {
                    if (sectionId === 'personal' || resume.hidden_sections?.includes(sectionId)) return null;

                    if (sectionId === 'summary' && resume.summary) return (
                        <EditableSection key={sectionId} sectionId="summary">
                            <section className="max-w-3xl mx-auto text-center">
                                <ElegantSectionTitle title="Refined Profile" accent={accent} center />
                                <p className="text-[1.1em] text-slate-600 leading-relaxed italic text-justify px-12">
                                    <InlineEditable 
                                        value={resume.summary} 
                                        onSave={(val) => updatePersonal({ summary: val })} 
                                        placeholder="Refined Profile"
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
                                <ElegantSectionTitle title="Experience" accent={accent} />
                                <div className="space-y-12">
                                    {resume.experiences.map(exp => (
                                        <div key={exp.id} className="grid grid-cols-10 gap-8">
                                            <div className="col-span-3 pt-1">
                                                <p className="text-[0.7em] font-black uppercase tracking-[0.2em] text-slate-300">
                                                    {exp.start_date} — {exp.current ? 'Present' : exp.end_date}
                                                </p>
                                                <p className="text-[0.75em] italic text-slate-400 mt-1">{exp.location}</p>
                                            </div>
                                            <div className="col-span-7">
                                                <h3 className="text-[1.25em] font-black text-slate-900 mb-1">{exp.jobtitle}</h3>
                                                <p className="text-[1em] font-bold mb-4" style={{ color: accent }}>{exp.company}</p>
                                                <p className="text-[0.9em] text-slate-600 leading-relaxed text-justify opacity-80">{exp.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'education' && resume.education?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="education">
                            <section>
                                <ElegantSectionTitle title="Education" accent={accent} />
                                <div className="grid grid-cols-2 gap-12">
                                    {resume.education.map(edu => (
                                        <div key={edu.id}>
                                            <p className="text-[0.7em] font-black uppercase tracking-[0.2em] text-slate-300 mb-2">
                                                {edu.start_date} — {edu.end_date}
                                            </p>
                                            <h3 className="text-[1.1em] font-black text-slate-900 mb-1">{edu.degree}</h3>
                                            <p className="text-[0.9em] font-bold opacity-70" style={{ color: accent }}>{edu.institution}</p>
                                            {edu.gpa && <p className="text-[0.8em] italic text-slate-400 mt-2">GPA {edu.gpa}</p>}
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'skills' && resume.skills?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="skills">
                            <section className="pt-8 border-t border-slate-50">
                                <ElegantSectionTitle title="Curated Skills" accent={accent} center />
                                <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
                                    {resume.skills.map(skill => (
                                        <div key={skill.id} className="text-center group">
                                            <p className="text-[0.9em] font-black text-slate-800 tracking-wide mb-1">{skill.name}</p>
                                            <div className="w-8 h-px mx-auto bg-slate-100 transition-all duration-500 group-hover:w-full" style={{ backgroundColor: accent }} />
                                            <p className="text-[0.6em] font-black uppercase tracking-widest text-slate-300 mt-1">{skill.level}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                    if (sectionId === 'projects' && resume.projects?.length > 0) return (
                        <EditableSection key={sectionId} sectionId="projects">
                            <section>
                                <ElegantSectionTitle title="Featured Work" accent={accent} />
                                <div className="space-y-8">
                                    {resume.projects.map(proj => (
                                        <div key={proj.id}>
                                            <h3 className="text-[1.25em] font-black text-slate-900 mb-1 uppercase tracking-tight">{proj.title}</h3>
                                            <p className="text-[0.9em] text-slate-600 leading-relaxed opacity-80">{proj.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </EditableSection>
                    );

                })}
            </div>

            {/* Timeless Footer */}
            <footer className="mt-24 pt-12 border-t border-slate-50 text-center opacity-30 italic">
                <p className="text-[0.7em] font-serif tracking-widest text-slate-400">Curated Academic & Professional Summary</p>
            </footer>
        </div>
    );
};

const ElegantSectionTitle = ({ title, accent, center }) => (
    <div className={`flex flex-col ${center ? 'items-center' : 'items-start'} mb-10`}>
        <h2 className="text-[1em] font-black uppercase tracking-[0.4em] text-slate-900 mb-3">{title}</h2>
        <div className="h-1 w-12 rounded-full shadow-sm" style={{ backgroundColor: accent }} />
    </div>
);
