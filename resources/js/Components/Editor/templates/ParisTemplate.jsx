import React from 'react';
import { useResumeStore } from '@/Store/useResumeStore';
import { Mail, Phone, MapPin, Globe, Award, GraduationCap, Briefcase, Sparkles, BookOpen, Code, Heart, Users, Trophy } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';

/* ————————————————————————————————————
   PARIS TEMPLATE
   Elegant, structured, French/European style.
   Clean typography, balanced white space.
———————————————————————————————————— */
// ——— PARIS TEMPLATE ———
export const ParisTemplate = ({ resume, userAvatar }) => {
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
            className="bg-white shadow-2xl mx-auto origin-top print:shadow-none print:m-0 flex"
            style={{
                width: '210mm',
                minHeight: '297mm',
                fontFamily: d?.font_family || 'Inter',
                fontSize: `${parseFloat(d?.font_size || '14px')}px`,
                color: '#334155',
                lineHeight: d?.line_height || 1.5,
                paddingTop: d?.page_margins || '40px',
                paddingBottom: d?.page_margins || '40px',
                paddingLeft: d?.page_margins || '40px',
                paddingRight: d?.page_margins || '40px',
                backgroundColor: 'white', 
                direction: 'ltr',
                flexDirection: 'row'
            }}
        >
            {/* Sidebar (Left) */}
            <aside 
                className="w-[70mm] bg-slate-50 flex flex-col p-8 border-r border-slate-200"
                style={{ backgroundColor: `${accent}05` }}
            >
                <div className="flex flex-col gap-10">
                    <EditableSection sectionId="personal">
                        <header className="space-y-6">
                            {photoToDisplay && (
                                <div className="mb-6 flex justify-center">
                                    <div className="w-32 h-32 rounded-full p-1 bg-white shadow-xl border border-slate-200 overflow-hidden">
                                        <img 
                                            src={photoToDisplay} 
                                            className="w-full h-full rounded-full object-cover" 
                                            alt="Profile" 
                                        />
                                    </div>
                                </div>
                            )}
                            <div className="space-y-4 text-[0.75em] font-medium text-slate-500">
                                {resume.email && <div className="flex items-center gap-2"><Mail size={12} style={{ color: accent }} /> <span className="break-all">{resume.email}</span></div>}
                                {resume.phone && <div className="flex items-center gap-2"><Phone size={12} style={{ color: accent }} /> {resume.phone}</div>}
                                {(resume.city || resume.country) && <div className="flex items-center gap-2"><MapPin size={12} style={{ color: accent }} /> {resume.city}, {resume.country}</div>}
                                {resume.linkedin && <div className="flex items-center gap-2"><Globe size={12} style={{ color: accent }} /> {resume.linkedin.split('/').pop()}</div>}
                                {resume.github && <div className="flex items-center gap-2"><Globe size={12} style={{ color: accent }} /> {resume.github.split('/').pop()}</div>}
                            </div>
                        </header>
                    </EditableSection>

                    {/* Sidebar Sections (Skills, Languages, etc.) */}
                    <div className="flex flex-col" style={{ gap: d?.section_spacing || '24px' }}>
                        {resume.section_order?.filter(id => ['skills', 'languages', 'certifications', 'hobbies'].includes(id)).map(sectionId => {
                            if (resume.hidden_sections?.includes(sectionId)) return null;

                            if (sectionId === 'skills' && resume.skills?.length > 0) return (
                                <EditableSection key={sectionId} sectionId="skills">
                                    <section>
                                        <h2 className="text-[0.9em] font-black uppercase tracking-widest mb-4 pb-2 border-b-2" style={{ color: accent, borderColor: `${accent}20` }}>Compétences</h2>
                                        <div className="flex flex-col gap-3">
                                            {resume.skills.map(skill => (
                                                <div key={skill.id} className="space-y-1">
                                                    <div className="flex justify-between text-[0.8em] font-bold">
                                                        <span>{skill.name}</span>
                                                    </div>
                                                    <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                                                        <div className="h-full" style={{ width: skill.level === 'Expert' ? '100%' : skill.level === 'Advanced' ? '85%' : skill.level === 'Professional' ? '70%' : skill.level === 'Intermediate' ? '50%' : '30%', backgroundColor: accent }} />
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
                                        <h2 className="text-[0.9em] font-black uppercase tracking-widest mb-4 pb-2 border-b-2" style={{ color: accent, borderColor: `${accent}20` }}>Langues</h2>
                                        <div className="space-y-2">
                                            {resume.languages.map(lang => (
                                                <div key={lang.id} className="flex justify-between text-[0.8em]">
                                                    <span className="font-bold">{lang.name}</span>
                                                    <span className="text-slate-400 font-medium italic">{lang.level}</span>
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
            </aside>

            {/* Main Content (Right) */}
            <main className="flex-1 p-12 flex flex-col" style={{ gap: d?.section_spacing || '24px' }}>
                <EditableSection sectionId="personal">
                    <div className="mb-4">
                        <h1 className="text-[2.2em] font-black text-slate-900 leading-tight uppercase tracking-tight">
                            <InlineEditable 
                                value={fullname} 
                                onSave={(val) => updatePersonal({ fullname: val })} 
                                placeholder="FullName"
                            />
                        </h1>
                        <p className="text-[1.1em] font-bold tracking-[0.2em] mt-2 uppercase" style={{ color: accent }}>
                            <InlineEditable 
                                value={job_title} 
                                onSave={(val) => updatePersonal({ job_title: val })} 
                                placeholder="Job Title"
                            />
                        </p>
                    </div>
                </EditableSection>

                <div className="flex flex-col" style={{ gap: d?.section_spacing || '24px' }}>
                    {resume.section_order?.filter(id => !['skills', 'languages', 'certifications', 'hobbies', 'personal'].includes(id)).map(sectionId => {
                        if (resume.hidden_sections?.includes(sectionId)) return null;

                        if (sectionId === 'summary' && resume.summary) return (
                            <EditableSection key={sectionId} sectionId="summary">
                                <section>
                                    <h2 className="text-[1em] font-black border-l-[8px] pl-8 mb-4 uppercase tracking-wider" style={{ borderColor: accent }}>Profil</h2>
                                    <p className="text-[0.85em] text-slate-600 leading-relaxed text-justify">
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
                                    <h2 className="text-[1em] font-black border-l-[8px] pl-8 mb-6 uppercase tracking-wider" style={{ borderColor: accent }}>Expériences</h2>
                                    <div className="space-y-8">
                                        {resume.experiences.map(exp => (
                                            <div key={exp.id} className="relative group">
                                                <div className="flex justify-between items-baseline mb-1">
                                                    <h3 className="text-[0.9em] font-black text-slate-800 uppercase leading-none">{exp.jobtitle}</h3>
                                                    <span className="text-[0.7em] font-bold text-slate-400 whitespace-nowrap ml-4">
                                                        {exp.start_date} — {exp.current ? 'Présent' : exp.end_date}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between items-center mb-2">
                                                    <p className="text-[0.85em] font-bold" style={{ color: accent }}>{exp.company}</p>
                                                    <p className="text-[0.75em] italic text-slate-400">{exp.location}</p>
                                                </div>
                                                <p className="text-[0.8em] text-slate-600 whitespace-pre-line leading-relaxed">{exp.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'education' && resume.education?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="education">
                                <section>
                                    <h2 className="text-[1em] font-black border-l-[8px] pl-8 mb-6 uppercase tracking-wider" style={{ borderColor: accent }}>Formation</h2>
                                    <div className="space-y-6">
                                        {resume.education.map(edu => (
                                            <div key={edu.id}>
                                                <div className="flex justify-between items-baseline mb-1">
                                                    <h3 className="text-[0.85em] font-black text-slate-800 uppercase">{edu.degree}</h3>
                                                    <span className="text-[0.7em] font-bold text-slate-400">{edu.start_date} — {edu.end_date}</span>
                                                </div>
                                                <p className="text-[0.8em] font-bold" style={{ color: accent }}>{edu.institution}</p>
                                                {edu.gpa && <p className="text-[0.7em] italic text-slate-400 mt-1">Mention: {edu.gpa}</p>}
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'projects' && resume.projects?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="projects">
                                <section>
                                    <h2 className="text-[1em] font-black border-l-[8px] pl-8 mb-6 uppercase tracking-wider" style={{ borderColor: accent }}>Projets</h2>
                                    <div className="space-y-6">
                                        {resume.projects.map(proj => (
                                            <div key={proj.id}>
                                                <div className="flex justify-between items-baseline mb-1">
                                                    <h3 className="text-[0.85em] font-black text-slate-800 uppercase">{proj.title}</h3>
                                                    <span className="text-[0.7em] font-bold text-slate-400">{proj.date}</span>
                                                </div>
                                                <p className="text-[0.8em] text-slate-600 leading-relaxed">{proj.description}</p>
                                                {proj.link && <p className="text-[0.7em] font-bold underline mt-1" style={{ color: accent }}>{proj.link.replace('https://', '')}</p>}
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        // Custom Sections
                        const customSection = resume.custom_sections?.find(s => s.id === sectionId);
                        if (customSection) return (
                            <EditableSection key={sectionId} sectionId={sectionId}>
                                <section>
                                    <h2 className="text-[1em] font-black border-l-4 pl-4 mb-6 uppercase tracking-wider" style={{ borderColor: accent }}>{customSection.title}</h2>
                                    <div className="space-y-4">
                                        {customSection.items.map(item => (
                                            <p key={item.id} className="text-[0.85em] text-slate-600 leading-relaxed text-justify whitespace-pre-line">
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
            </main>
        </div>
    );
};
