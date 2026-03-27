import React from 'react';
import { Mail, Phone, MapPin, Globe, Award, GraduationCap, Briefcase, Sparkles, Code, Heart, Users, Trophy } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';
import { useResumeStore } from '@/Store/useResumeStore';

export const ProfessionalTemplate = ({ resume, userAvatar }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#1e293b';
    
    // Choose the photo to display
    const photoToDisplay = resume.profile_photo || userAvatar;

    return (
        <div
            id="resume-preview-container"
            dir="ltr"
            className="bg-white shadow-2xl mx-auto origin-top print:shadow-none print:m-0 flex flex-col"
            style={{ 
                width: '210mm', 
                minHeight: '297mm', 
                paddingTop: d?.page_margins || '40px',
                paddingBottom: d?.page_margins || '40px',
                paddingLeft: d?.page_margins || '40px',
                paddingRight: d?.page_margins || '40px',
                backgroundColor: 'white', 
                fontFamily: d?.font_family || 'Inter',
                fontSize: `${parseFloat(d?.font_size || '14px')}px`,
                color: '#1e293b',
                lineHeight: d?.line_height || 1.5,
                letterSpacing: d?.letter_spacing || '0px'
            }}
        >
            {/* ——— Header Section ——— */}
            <EditableSection sectionId="personal">
                <header className="flex flex-col items-center text-center mb-10 border-b-2 border-slate-100 pb-8">
                    <div className="flex-1">
                        <h1 className="text-[2.8em] font-black tracking-tight text-slate-900 leading-none mb-2" style={{ letterSpacing: d?.letter_spacing || '0px' }}>
                            <InlineEditable 
                                value={fullname} 
                                onSave={(val) => updatePersonal({ fullname: val })} 
                                placeholder="Your Name"
                            />
                        </h1>
                        <p className="text-[1.1em] font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>
                            <InlineEditable 
                                value={job_title} 
                                onSave={(val) => updatePersonal({ job_title: val })} 
                                placeholder="Job Title"
                            />
                        </p>
                        
                        <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.75em] font-medium text-slate-500">
                            {resume.email && <div className="flex items-center gap-2"><Mail size={14} style={{ color: accent }} /> {resume.email}</div>}
                            {resume.phone && <div className="flex items-center gap-2"><Phone size={14} style={{ color: accent }} /> {resume.phone}</div>}
                            {(resume.city || resume.country) && <div className="flex items-center gap-2"><MapPin size={14} style={{ color: accent }} /> {resume.city}{resume.city && resume.country ? ', ' : ''}{resume.country}</div>}
                            {resume.linkedin && <div className="flex items-center gap-2"><Globe size={14} style={{ color: accent }} /> {resume.linkedin.replace('https://', '')}</div>}
                            {resume.github && <div className="flex items-center gap-2"><Globe size={14} style={{ color: accent }} /> {resume.github.replace('https://', '')}</div>}
                        </div>
                    </div>
                    {photoToDisplay && (
                        <div className="mt-8 flex justify-center">
                            <div className="w-32 h-32 rounded-full p-1 bg-white shadow-xl border border-slate-100 overflow-hidden">
                                <img 
                                    src={photoToDisplay} 
                                    alt={resume.fullname} 
                                    className="w-full h-full rounded-full object-cover"
                                />
                            </div>
                        </div>
                    )}
                </header>
            </EditableSection>

            <div className="grid grid-cols-12 gap-10">
                {/* Main Column (Experience, Education) */}
                <div className="col-span-8 space-y-8">
                    {resume.section_order?.filter(id => ['summary', 'experience', 'projects', 'awards', 'volunteer', 'references'].includes(id)).map(sectionId => {
                        if (resume.hidden_sections?.includes(sectionId)) return null;

                        if (sectionId === 'summary' && resume.summary) return (
                            <EditableSection key={sectionId} sectionId="summary">
                                <section>
                                    <ProfSectionHeader title="Professional Summary" accent={accent} />
                                    <p className="text-[0.85em] text-slate-700 leading-relaxed text-justify">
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
                                    <ProfSectionHeader title="Experience" accent={accent} />
                                    <div className="space-y-6">
                                        {resume.experiences.map(exp => (
                                            <div key={exp.id}>
                                                <div className="flex justify-between items-baseline mb-1">
                                                    <h3 className="text-[0.95em] font-black text-slate-900">{exp.jobtitle}</h3>
                                                    <span className="text-[0.7em] font-bold text-slate-400 uppercase tabular-nums">
                                                        {exp.start_date} — {exp.current ? 'Present' : exp.end_date}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between text-[0.8em] font-bold mb-2">
                                                    <span style={{ color: accent }}>{exp.company}</span>
                                                    <span className="text-slate-400 italic">{exp.location}</span>
                                                </div>
                                                <p className="text-[0.83em] text-slate-600 whitespace-pre-line leading-relaxed">{exp.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'projects' && resume.projects?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="projects">
                                <section>
                                    <ProfSectionHeader title="Key Projects" accent={accent} />
                                    <div className="space-y-6">
                                        {resume.projects.map(proj => (
                                            <div key={proj.id}>
                                                <div className="flex justify-between items-baseline mb-1">
                                                    <h3 className="text-[0.9em] font-black text-slate-900 uppercase tracking-tight">{proj.title}</h3>
                                                    <span className="text-[0.7em] font-bold text-slate-400 tabular-nums">{proj.date}</span>
                                                </div>
                                                <p className="text-[0.83em] text-slate-600 leading-relaxed">{proj.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'awards' && resume.awards?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="awards">
                                <section>
                                    <ProfSectionHeader title="Awards" accent={accent} />
                                    <div className="space-y-4">
                                        {resume.awards.map(a => (
                                            <div key={a.id}>
                                                <h3 className="text-[0.9em] font-black text-slate-900">{a.title}</h3>
                                                <p className="text-[0.8em] text-slate-500">{a.issuer} | {a.date}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        return null;
                    })}
                </div>

                {/* Sidebar Column (Skills, Education, etc.) */}
                <div className="col-span-4 space-y-8 pl-6 border-l border-slate-50">
                    {resume.section_order?.filter(id => ['education', 'skills', 'languages', 'certifications'].includes(id)).map(sectionId => {
                        if (resume.hidden_sections?.includes(sectionId)) return null;

                        if (sectionId === 'education' && resume.education?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="education">
                                <section>
                                    <ProfSectionHeader title="Education" accent={accent} isCompact />
                                    <div className="space-y-5">
                                        {resume.education.map(edu => (
                                            <div key={edu.id}>
                                                <h3 className="text-[0.85em] font-black text-slate-900 leading-tight mb-1">{edu.degree}</h3>
                                                <p className="text-[0.75em] font-bold opacity-70 mb-1">{edu.institution}</p>
                                                <div className="flex justify-between items-center text-[0.65em] font-bold text-slate-400 uppercase">
                                                    <span>{edu.start_date} - {edu.end_date}</span>
                                                    {edu.gpa && <span className="text-slate-900">GPA: {edu.gpa}</span>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'skills' && resume.skills?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="skills">
                                <section>
                                    <ProfSectionHeader title="Core Competencies" accent={accent} isCompact />
                                    <div className="space-y-3">
                                        {resume.skills.map(skill => (
                                            <div key={skill.id}>
                                                <div className="flex justify-between text-[0.75em] font-bold mb-1">
                                                    <span className="text-slate-700">{skill.name}</span>
                                                    <span className="text-slate-400 opacity-60">{skill.level}</span>
                                                </div>
                                                <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                                                    <div 
                                                        className="h-full rounded-full transition-all duration-1000" 
                                                        style={{ 
                                                            backgroundColor: accent,
                                                            width: skill.level === 'Expert' ? '100%' : skill.level === 'Advanced' ? '85%' : skill.level === 'Professional' ? '70%' : skill.level === 'Intermediate' ? '50%' : '30%'
                                                        }} 
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'languages' && resume.languages?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="languages">
                                <section>
                                    <ProfSectionHeader title="Languages" accent={accent} isCompact />
                                    <div className="space-y-2">
                                        {resume.languages.map(lang => (
                                            <div key={lang.id} className="flex justify-between items-center text-[0.75em] font-bold border-b border-slate-50 pb-1.5">
                                                <span className="text-slate-700">{lang.name}</span>
                                                <span className="text-[0.8em] tracking-tighter uppercase tabular-nums" style={{ color: accent }}>{lang.level}</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'certifications' && resume.certifications?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="certifications">
                                <section>
                                    <ProfSectionHeader title="Certifications" accent={accent} isCompact />
                                    <div className="space-y-4">
                                        {resume.certifications.map(cert => (
                                            <div key={cert.id}>
                                                <h3 className="text-[0.8em] font-black text-slate-800 leading-tight mb-0.5">{cert.name}</h3>
                                                <p className="text-[0.65em] font-bold text-slate-400 uppercase tracking-tight">{cert.issuer} | {cert.date}</p>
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

            {/* Subtle Footer */}
            <footer className="mt-16 pt-8 border-t border-slate-50 text-center select-none">
                <p className="text-[0.6em] font-black uppercase tracking-[.4em] text-slate-300">Certified Professional Document</p>
            </footer>
        </div>
    );
};

const ProfSectionHeader = ({ title, accent, isCompact }) => (
    <div className="flex items-center gap-3 mb-4">
        <h2 className={`font-black uppercase tracking-[0.2em] ${isCompact ? 'text-[0.7em]' : 'text-[0.85em]'}`} style={{ color: accent }}>
            {title}
        </h2>
        <div className="flex-1 h-[4px]" style={{ backgroundColor: `${accent}44` }} />
    </div>
);
