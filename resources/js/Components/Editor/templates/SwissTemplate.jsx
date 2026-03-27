import React from 'react';
import { useResumeStore } from '@/Store/useResumeStore';
import { Mail, Phone, MapPin, Globe, Award, GraduationCap, Briefcase, Sparkles, BookOpen, Code, Heart, Users, Trophy } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';

/* ————————————————————————————————————
   SWISS TEMPLATE
   Precision, Minimalism, High Legibility.
   Structured grid, generous whitespace, focused typography.
———————————————————————————————————— */
export const SwissTemplate = ({ resume }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#000000';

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
                color: '#171717',
                lineHeight: d?.line_height || 1.5,
                letterSpacing: d?.letter_spacing || '0px'
            }}
        >
            {/* Minimal Header */}
            <header className="mb-16">
                <EditableSection sectionId="personal">
                    <div className="flex justify-between items-start">
                        <div className="space-y-2">
                            <h1 className="text-[2.8em] font-black tracking-tight leading-none">
                                <InlineEditable 
                                    value={fullname} 
                                    onSave={(val) => updatePersonal({ fullname: val })} 
                                    placeholder="FirstName LastName"
                                />
                            </h1>
                            <p className="text-[1.2em] font-medium text-slate-400 capitalize">
                                <InlineEditable 
                                    value={job_title} 
                                    onSave={(val) => updatePersonal({ job_title: val })} 
                                    placeholder="Professional Title"
                                />
                            </p>
                        </div>
                        <div className="flex flex-col items-end gap-1.5 text-[0.75em] font-bold text-slate-500">
                            {resume.email && <span>{resume.email}</span>}
                            {resume.phone && <span>{resume.phone}</span>}
                            {(resume.city || resume.country) && <span>{resume.city}, {resume.country}</span>}
                            {resume.website && <span className="underline decoration-slate-200">{resume.website.replace('https://', '')}</span>}
                        </div>
                    </div>
                </EditableSection>
            </header>

            <main className="grid grid-cols-12 gap-16">
                {/* Main Content (Left) */}
                <div className="col-span-8 flex flex-col" style={{ gap: d?.section_spacing || '24px' }}>
                    {resume.section_order?.filter(id => ['summary', 'experience', 'projects', 'awards', 'volunteer', 'references'].includes(id)).map(sectionId => {
                        if (resume.hidden_sections?.includes(sectionId)) return null;

                        if (sectionId === 'summary' && resume.summary) return (
                            <EditableSection key={sectionId} sectionId="summary">
                                <section>
                                    <SwissTitle title="Profile" />
                                    <p className="text-[0.85em] leading-relaxed text-slate-600">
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
                                    <SwissTitle title="Experience" />
                                    <div className="space-y-10">
                                        {resume.experiences.map(exp => (
                                            <div key={exp.id} className="grid grid-cols-4 gap-4">
                                                <div className="col-span-1">
                                                    <span className="text-[0.7em] font-black text-slate-400 uppercase">{exp.start_date} – {exp.current ? 'Present' : exp.end_date}</span>
                                                </div>
                                                <div className="col-span-3">
                                                    <h3 className="text-[0.9em] font-black mb-1">{exp.jobtitle}</h3>
                                                    <p className="text-[0.8em] font-bold mb-3" style={{ color: accent }}>{exp.company}</p>
                                                    <p className="text-[0.8em] text-slate-600 leading-relaxed">{exp.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        return null;
                    })}
                </div>

                {/* Sidebar (Right) */}
                <div className="col-span-4 flex flex-col" style={{ gap: d?.section_spacing || '24px' }}>
                    {resume.section_order?.filter(id => ['skills', 'education', 'languages', 'certifications'].includes(id)).map(sectionId => {
                        if (resume.hidden_sections?.includes(sectionId)) return null;

                        if (sectionId === 'education' && resume.education?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="education">
                                <section>
                                    <SwissTitle title="Education" />
                                    <div className="space-y-6">
                                        {resume.education.map(edu => (
                                            <div key={edu.id}>
                                                <span className="text-[0.65em] font-black text-slate-400 mb-1 block uppercase">{edu.start_date} – {edu.end_date}</span>
                                                <h3 className="text-[0.8em] font-black mb-0.5">{edu.degree}</h3>
                                                <p className="text-[0.75em] font-bold" style={{ color: accent }}>{edu.institution}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'skills' && resume.skills?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="skills">
                                <section>
                                    <SwissTitle title="Expertise" />
                                    <div className="flex flex-col gap-2">
                                        {resume.skills.map(skill => (
                                            <div key={skill.id} className="flex justify-between items-center text-[0.75em] font-bold">
                                                <span>{skill.name}</span>
                                                <span className="text-[0.8em] opacity-40">/</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'languages' && resume.languages?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="languages">
                                <section>
                                    <SwissTitle title="Languages" />
                                    <div className="space-y-2">
                                        {resume.languages.map(lang => (
                                            <div key={lang.id} className="text-[0.75em] font-bold">
                                                <span className="text-slate-900">{lang.name}</span>
                                                <span className="text-slate-400 font-medium ml-2">— {lang.level}</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        return null;
                    })}
                </div>
            </main>
        </div>
    );
};

const SwissTitle = ({ title }) => (
    <h2 className="text-[0.75em] font-black uppercase tracking-[0.3em] text-slate-300 mb-6 border-b border-slate-100 pb-2">{title}</h2>
);
