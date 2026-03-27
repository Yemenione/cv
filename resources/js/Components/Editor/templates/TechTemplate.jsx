import React from 'react';
import { Terminal, Cpu, Code2, Mail, Phone, MapPin, Globe, Award, GraduationCap, Briefcase, Sparkles, BookOpen, Code, Heart, Users, Trophy, ExternalLink } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';
import { useResumeStore } from '@/Store/useResumeStore';

export const TechTemplate = ({ resume }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#0ea5e9'; // Cyan-500 default for tech

    return (
        <div
            id="resume-preview-container"
            className="bg-slate-50 shadow-2xl mx-auto origin-top print:shadow-none print:m-0"
            style={{ 
                width: '210mm', 
                minHeight: '297mm', 
                fontFamily: 'JetBrains Mono, ' + (d?.font_family || 'Inter'),
                fontSize: `${parseFloat(d?.font_size || '14px')}px`,
                lineHeight: d?.line_height || 1.5,
                letterSpacing: d?.letter_spacing || '0px'
            }}
        >
            <div className="flex min-h-[297mm]">
                {/* ——— LEFT STRIP (Accent & Photo) ——— */}
                <div className="w-1.5 flex-shrink-0" style={{ backgroundColor: accent }} />

                <div className="flex-1 bg-white p-12">
                    {/* Header */}
                    <EditableSection sectionId="personal">
                        <header className="flex justify-between items-center mb-12">
                            <div className="space-y-3">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-md text-[0.6em] font-black tracking-widest text-slate-500 uppercase border border-slate-200">
                                    <Terminal size={12} style={{ color: accent }} />
                                    System.User: {fullname?.replace(/\s+/g, '_').toLowerCase() || 'user'}
                                </div>
                                <h1 className="text-[3em] font-black tracking-tighter text-slate-900 leading-none">
                                    <InlineEditable 
                                        value={fullname} 
                                        onSave={(val) => updatePersonal({ fullname: val })} 
                                        placeholder="Your Name"
                                    />
                                </h1>
                                <p className="text-[1.1em] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-3">
                                    <span style={{ color: accent }}>&gt;</span> 
                                    <InlineEditable 
                                        value={job_title} 
                                        onSave={(val) => updatePersonal({ job_title: val })} 
                                        placeholder="Job Title"
                                    />
                                </p>
                            </div>
                            {resume.profile_photo && (
                                <div className="flex-shrink-0">
                                    <img 
                                        src={resume.profile_photo} 
                                        alt={resume.fullname} 
                                        className="w-32 h-32 object-cover border-2 shadow-inner"
                                        style={{ 
                                            borderRadius: d?.border_radius || '4px',
                                            borderColor: accent
                                        }}
                                    />
                                </div>
                            )}
                        </header>
                    </EditableSection>

                    {/* Contact Bar */}
                    <div className="grid grid-cols-3 gap-6 mb-12 p-6 bg-slate-900 text-white rounded-xl shadow-lg border-b-4" style={{ borderColor: accent }}>
                        <div className="flex items-center gap-3 text-[0.7em] font-bold">
                            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center"><Mail size={14} style={{ color: accent }} /></div>
                            <span className="opacity-80">{resume.email}</span>
                        </div>
                        <div className="flex items-center gap-3 text-[0.7em] font-bold">
                            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center"><Phone size={14} style={{ color: accent }} /></div>
                            <span className="opacity-80">{resume.phone}</span>
                        </div>
                        <div className="flex items-center gap-3 text-[0.7em] font-bold">
                            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center"><Globe2 size={14} style={{ color: accent }} /></div>
                            <span className="opacity-80 truncate">{resume.website?.replace('https://','')}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-12 gap-12">
                        {/* Main Stream */}
                        <div className="col-span-8 flex flex-col pt-2" style={{ gap: d?.section_spacing || '24px' }}>
                            {resume.section_order?.filter(id => ['summary', 'experience', 'projects', 'awards', 'volunteer', 'references'].includes(id)).map(sectionId => {
                                if (resume.hidden_sections?.includes(sectionId)) return null;

                                if (sectionId === 'summary' && resume.summary) return (
                                    <EditableSection key={sectionId} sectionId="summary">
                                        <section>
                                            <TechSectionTitle title="Core.Profile" icon={Cpu} accent={accent} />
                                            <p className="text-[0.85em] text-slate-600 leading-relaxed font-medium">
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
                                            <TechSectionTitle title="Deployment.History" icon={Code2} accent={accent} />
                                            <div className="space-y-8">
                                                {resume.experiences.map(exp => (
                                                    <div key={exp.id} className="group relative pl-6">
                                                        <div className="absolute left-0 top-1.5 w-1 h-3 rounded-full opacity-30 transition-all group-hover:opacity-100" style={{ backgroundColor: accent }} />
                                                        <div className="flex justify-between items-baseline mb-1">
                                                            <h3 className="text-[0.95em] font-black text-slate-800 tracking-tight">{exp.jobtitle}</h3>
                                                            <span className="text-[0.65em] font-black text-slate-400 tabular-nums border border-slate-100 px-2 py-0.5 rounded uppercase">
                                                                {exp.start_date} :: {exp.current ? 'CUR' : exp.end_date}
                                                            </span>
                                                        </div>
                                                        <p className="text-[0.8em] font-bold mb-3 uppercase tracking-tighter" style={{ color: accent }}>@ {exp.company}</p>
                                                        <p className="text-[0.8em] text-slate-500 whitespace-pre-line leading-relaxed">{exp.description}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </section>
                                    </EditableSection>
                                );

                                if (sectionId === 'projects' && resume.projects?.length > 0) return (
                                    <EditableSection key={sectionId} sectionId="projects">
                                        <section>
                                            <TechSectionTitle title="Lab.Experiments" icon={Code2} accent={accent} />
                                            <div className="space-y-8">
                                                {resume.projects.map(proj => (
                                                    <div key={proj.id} className="group relative pl-6">
                                                        <div className="absolute left-0 top-1.5 w-1 h-3 rounded-full opacity-30 transition-all group-hover:opacity-100" style={{ backgroundColor: accent }} />
                                                        <div className="flex justify-between items-baseline mb-1">
                                                            <h3 className="text-[0.95em] font-black text-slate-800 tracking-tight">{proj.title}</h3>
                                                            <span className="text-[0.65em] font-black text-slate-400 tabular-nums border border-slate-100 px-2 py-0.5 rounded uppercase">{proj.date}</span>
                                                        </div>
                                                        {proj.link && (
                                                            <a href={proj.link} className="flex items-center gap-1 text-[0.7em] font-bold mb-2 group-hover:opacity-80" style={{ color: accent }}>
                                                                <ExternalLink size={10} /> {proj.link.replace('https://','')}
                                                            </a>
                                                        )}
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

                        {/* Tech Stack / Skills Column */}
                        <div className="col-span-4 space-y-10 pt-2">
                            {resume.section_order?.filter(id => ['skills', 'education', 'languages', 'certifications'].includes(id)).map(sectionId => {
                                if (resume.hidden_sections?.includes(sectionId)) return null;

                                if (sectionId === 'skills' && resume.skills?.length > 0) return (
                                    <EditableSection key={sectionId} sectionId="skills">
                                        <section>
                                            <TechSectionTitle title="Stack" accent={accent} />
                                            <div className="grid grid-cols-1 gap-4">
                                                {resume.skills.map(skill => (
                                                    <div key={skill.id} className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
                                                        <div className="flex justify-between items-center mb-2">
                                                            <span className="text-[0.7em] font-black text-slate-700">{skill.name}</span>
                                                            <span className="text-[10px] uppercase font-bold text-slate-300 tracking-tighter">{skill.level}</span>
                                                        </div>
                                                        <div className="h-1 bg-slate-200/50 rounded-full overflow-hidden">
                                                            <div 
                                                                className="h-full rounded-full shadow-[0_0_8px_rgba(0,0,0,0.1)]" 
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

                                if (sectionId === 'education' && resume.education?.length > 0) return (
                                    <EditableSection key={sectionId} sectionId="education">
                                        <section>
                                            <TechSectionTitle title="Academic.Node" accent={accent} />
                                            <div className="space-y-6">
                                                {resume.education.map(edu => (
                                                    <div key={edu.id} className="border-l-2 border-slate-100 pl-4 py-1">
                                                        <h4 className="text-[0.8em] font-black text-slate-800 leading-tight mb-1">{edu.degree}</h4>
                                                        <p className="text-[0.7em] font-bold text-slate-400 mb-2 uppercase tracking-tight">{edu.institution}</p>
                                                        <span className="text-[0.6em] font-black tabular-nums bg-slate-100 px-2 py-0.5 rounded text-slate-400">{edu.end_date}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </section>
                                    </EditableSection>
                                );

                                if (sectionId === 'languages' && resume.languages?.length > 0) return (
                                    <EditableSection key={sectionId} sectionId="languages">
                                        <section>
                                            <TechSectionTitle title="I/O.Languages" accent={accent} />
                                            <div className="space-y-4">
                                                {resume.languages.map(lang => (
                                                    <div key={lang.id} className="flex justify-between items-center">
                                                        <span className="text-[0.75em] font-black text-slate-700">{lang.name}</span>
                                                        <span className="text-[0.55em] font-black px-1.5 py-0.5 bg-slate-100 rounded uppercase tracking-tighter text-slate-400">{lang.level}</span>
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
                </div>
            </div>
        </div>
    );
};

const TechSectionTitle = ({ title, icon: Icon, accent }) => (
    <div className="flex items-center gap-2 mb-6 group">
        <div className="flex items-center justify-center w-6 h-6 rounded bg-slate-900 text-white shadow-md">
            {Icon ? <Icon size={12} style={{ color: accent }} /> : <span className="text-[10px]" style={{ color: accent }}>#</span>}
        </div>
        <h2 className="text-[0.7em] font-black uppercase tracking-[0.2em] text-slate-900 group-hover:tracking-[0.3em] transition-all">
            {title}
        </h2>
        <div className="flex-1 h-[1px] bg-slate-100" />
    </div>
);
