import React from 'react';
import { useResumeStore } from '@/Store/useResumeStore';
import { Mail, Phone, MapPin, Globe, Award, GraduationCap, Briefcase, Sparkles, BookOpen, Code, Heart, Users, Trophy } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';

const SectionHeader = ({ icon: Icon, title, accentColor }) => (
    <div className="flex items-center gap-2 mb-3 border-b-[4px] pb-2" style={{ borderColor: `${accentColor}44` }}>
        <Icon size={18} style={{ color: accentColor }} />
        <h2 className="text-[0.9em] font-black uppercase tracking-widest" style={{ color: accentColor }}>
            {title}
        </h2>
    </div>
);


export const ClassicTemplate = ({ resume }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#4f46e5';

    return (
        <div 
            id="resume-preview-container"
            dir="ltr"
            className="bg-white shadow-2xl mx-auto origin-top transition-transform duration-500 print:shadow-none print:m-0"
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
            {/* Header / Personal Info */}
            <header className="mb-10 text-center">
                <EditableSection sectionId="personal">
                    {/* Profile Photo */}
                    {resume.profile_photo && (
                        <div className="flex justify-center mb-4">
                            <img 
                                src={resume.profile_photo} 
                                alt={resume.fullname} 
                                className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg print:w-20 print:h-20"
                                style={{ boxShadow: `0 0 0 3px ${accent}33` }}
                            />
                        </div>
                    )}
                    <h1 
                        className="text-[2.5em] font-black uppercase tracking-tighter mb-2 leading-none" 
                        style={{ 
                            color: accent,
                            letterSpacing: d?.letter_spacing || '0px',
                            fontWeight: d?.heading_bold ? 900 : 700
                        }}
                    >
                        <InlineEditable 
                            value={fullname} 
                            onSave={(val) => updatePersonal({ fullname: val })} 
                            placeholder="Your Name"
                        />
                    </h1>
                    <p className="text-[1.1em] font-bold text-slate-500 mb-6 uppercase tracking-widest">
                        <InlineEditable 
                            value={job_title} 
                            onSave={(val) => updatePersonal({ job_title: val })} 
                            placeholder="Job Title"
                        />
                    </p>
                    
                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.7em] font-bold text-slate-600">
                        {resume.email && <div className="flex items-center gap-1.5"><Mail size={12} className="text-slate-400" /> {resume.email}</div>}
                        {resume.phone && <div className="flex items-center gap-1.5"><Phone size={12} className="text-slate-400" /> {resume.phone}</div>}
                        {(resume.city || resume.country) && <div className="flex items-center gap-1.5"><MapPin size={12} className="text-slate-400" /> {resume.city}{resume.city && resume.country ? ', ' : ''}{resume.country}</div>}
                        {resume.linkedin && <div className="flex items-center gap-1.5 underline decoration-slate-200"><Globe size={12} className="text-slate-400" /> {resume.linkedin.replace('https://', '')}</div>}
                        {resume.github && <div className="flex items-center gap-1.5 underline decoration-slate-200"><Globe size={12} className="text-slate-400" /> {resume.github.replace('https://', '')}</div>}
                        {resume.website && <div className="flex items-center gap-1.5 underline decoration-slate-200"><Globe size={12} className="text-slate-400" /> {resume.website.replace('https://', '')}</div>}
                    </div>
                </EditableSection>
            </header>

            <div className="grid grid-cols-12 gap-10">
                {/* Main Column */}
                <div className="col-span-8 flex flex-col" style={{ gap: d?.section_spacing || '24px' }}>
                    {resume.section_order?.filter(id => ['summary', 'experience', 'projects', 'awards', 'volunteer', 'references'].includes(id)).map(sectionId => {
                        if (resume.hidden_sections?.includes(sectionId)) return null;

                        if (sectionId === 'summary' && resume.summary) return (
                            <EditableSection key={sectionId} sectionId="summary">
                                <section>
                                    <SectionHeader icon={Sparkles} title="Profile" accentColor={accent} />
                                    <p className="text-[0.85em] text-slate-700 leading-relaxed" style={{ lineHeight: d?.line_height || 1.5 }}>
                                        <InlineEditable 
                                            value={resume.summary} 
                                            onSave={(val) => updatePersonal({ summary: val })} 
                                            placeholder="The Mission"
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
                                    <SectionHeader icon={Briefcase} title="Experience" accentColor={accent} />
                                    <div className="flex flex-col gap-6">
                                        {resume.experiences.map((exp) => (
                                            <div key={exp.id}>
                                                <div className="flex justify-between items-baseline mb-1">
                                                    <h3 className="text-[0.9em] font-black text-slate-900 uppercase tracking-tight">{exp.jobtitle}</h3>
                                                    <span className="text-[0.65em] font-black text-slate-400 uppercase">
                                                        {exp.start_date} — {exp.current ? 'Present' : exp.end_date}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between items-center mb-2">
                                                    <p className="text-[0.8em] font-bold" style={{ color: accent }}>{exp.company}</p>
                                                    <p className="text-[0.7em] italic text-slate-400 font-medium">{exp.location}</p>
                                                </div>
                                                <p className="text-[0.8em] whitespace-pre-line text-slate-700" style={{ lineHeight: d?.line_height || 1.5 }}>{exp.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'projects' && resume.projects?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="projects">
                                <section>
                                    <SectionHeader icon={Code} title="Projects" accentColor={accent} />
                                    <div className="flex flex-col gap-5">
                                        {resume.projects.map((proj) => (
                                            <div key={proj.id}>
                                                <div className="flex justify-between items-baseline mb-1">
                                                    <h3 className="text-[0.85em] font-black text-slate-900 group">
                                                        {proj.title}
                                                        {proj.link && <span className="ml-2 text-[0.7em] text-slate-400 font-medium underline opacity-50 select-none">Link</span>}
                                                    </h3>
                                                    <span className="text-[0.65em] font-black text-slate-400 uppercase">{proj.date}</span>
                                                </div>
                                                <p className="text-[0.8em] text-slate-700 leading-relaxed" style={{ lineHeight: d?.line_height || 1.5 }}>{proj.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'awards' && resume.awards?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="awards">
                                <section>
                                    <SectionHeader icon={Trophy} title="Awards" accentColor={accent} />
                                    <div className="flex flex-col gap-4">
                                        {resume.awards.map(award => (
                                            <div key={award.id}>
                                                <h3 className="text-[0.85em] font-black text-slate-900 leading-tight mb-0.5">{award.title}</h3>
                                                <p className="text-[0.75em] font-bold text-slate-500 italic">{award.issuer} • {award.date}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'volunteer' && resume.volunteer?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="volunteer">
                                <section>
                                    <SectionHeader icon={Heart} title="Volunteer" accentColor={accent} />
                                    <div className="flex flex-col gap-4">
                                        {resume.volunteer.map(vol => (
                                            <div key={vol.id}>
                                                <h3 className="text-[0.85em] font-black text-slate-900 leading-tight mb-0.5">{vol.role}</h3>
                                                <p className="text-[0.75em] font-bold text-slate-500 italic">{vol.organization} • {vol.date}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'references' && resume.references?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="references">
                                <section>
                                    <SectionHeader icon={Users} title="References" accentColor={accent} />
                                    <div className="grid grid-cols-2 gap-6">
                                        {resume.references.map(ref => (
                                            <div key={ref.id}>
                                                <h3 className="text-[0.85em] font-black text-slate-900 leading-tight mb-0.5">{ref.name}</h3>
                                                <p className="text-[0.75em] font-bold text-slate-500 italic">{ref.relationship}</p>
                                                <p className="text-[0.75em] text-slate-400">{ref.email} • {ref.phone}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        return null;
                    })}
                </div>

                {/* Sidebar Column */}
                <div className="col-span-4 flex flex-col pl-4 border-l border-slate-100" style={{ gap: d?.section_spacing || '24px' }}>
                    {resume.section_order?.filter(id => ['skills', 'education', 'languages', 'certifications'].includes(id)).map(sectionId => {
                        if (resume.hidden_sections?.includes(sectionId)) return null;

                        if (sectionId === 'skills' && resume.skills?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="skills">
                                <section>
                                    <SectionHeader icon={Sparkles} title="Skills" accentColor={accent} />
                                    <div className="flex flex-col gap-3">
                                        {resume.skills.map(skill => (
                                            <div key={skill.id} className="space-y-1">
                                                <div className="flex justify-between text-[0.8em] font-bold">
                                                    <span className="text-slate-800">{skill.name}</span>
                                                    <span className="text-slate-400 text-[0.65em] uppercase tracking-tighter">{skill.level}</span>
                                                </div>
                                                <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                                                    <div className="h-full transition-all duration-1000" style={{ width: skill.level === 'Expert' ? '100%' : skill.level === 'Advanced' ? '85%' : skill.level === 'Professional' ? '70%' : skill.level === 'Intermediate' ? '50%' : '30%', backgroundColor: accent }} />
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
                                    <SectionHeader icon={GraduationCap} title="Education" accentColor={accent} />
                                    <div className="flex flex-col gap-5">
                                        {resume.education.map((edu) => (
                                            <div key={edu.id}>
                                                <h3 className="text-[0.85em] font-black text-slate-900 uppercase tracking-tight leading-tight mb-1">{edu.degree}</h3>
                                                <p className="text-[0.75em] font-bold" style={{ color: accent }}>{edu.institution}</p>
                                                <p className="text-[0.65em] text-slate-500 font-bold mb-1">{edu.start_date} - {edu.end_date}</p>
                                                {edu.gpa && <p className="text-[0.7em] font-black underline decoration-slate-200">GPA: {edu.gpa}</p>}
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'languages' && resume.languages?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="languages">
                                <section>
                                    <SectionHeader icon={Globe} title="Languages" accentColor={accent} />
                                    <div className="flex flex-col gap-2">
                                        {resume.languages.map(lang => (
                                            <div key={lang.id} className="flex justify-between items-center text-[0.75em] font-bold">
                                                <span className="text-slate-800">{lang.name}</span>
                                                <span className="text-slate-400 text-[0.7em] uppercase tracking-widest">{lang.level}</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'certifications' && resume.certifications?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="certifications">
                                <section>
                                    <SectionHeader icon={Award} title="Certifications" accentColor={accent} />
                                    <div className="flex flex-col gap-4">
                                        {resume.certifications.map(cert => (
                                            <div key={cert.id}>
                                                <h3 className="text-[0.8em] font-black text-slate-800 leading-tight mb-0.5">{cert.name}</h3>
                                                <p className="text-[0.7em] font-bold text-slate-500 italic">{cert.issuer} • {cert.date}</p>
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
            
            {/* Footer / Branding (Very subtle) */}
            <footer className="mt-12 pt-6 border-t border-slate-50 text-center opacity-10 select-none grayscale">
                <p className="text-[0.6em] font-black uppercase tracking-[.5em]">Powered by Civio Premium V3</p>
            </footer>
        </div>
    );
};
