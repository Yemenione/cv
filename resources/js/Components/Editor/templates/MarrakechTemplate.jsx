import React from 'react';
import { useResumeStore } from '@/Store/useResumeStore';
import { Mail, Phone, MapPin, Globe, Award, GraduationCap, Briefcase, Sparkles, BookOpen, Code, Heart, Users, Trophy } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';

/* ————————————————————————————————————
   MARRAKECH TEMPLATE
   Modern Arabic, Premium Boutique Aesthetic.
   RTL by default, geometric accents, warm tones.
———————————————————————————————————— */
export const MarrakechTemplate = ({ resume }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#92400e'; // Default Amber/Antique Gold

    return (
        <div 
            id="resume-preview-container"
            dir="rtl"
            className="bg-white shadow-2xl mx-auto origin-top print:shadow-none print:m-0 flex flex-col"
            style={{
                width: '210mm',
                minHeight: '297mm',
                fontFamily: d?.font_family || 'Amiri, serif',
                paddingTop: d?.page_margins || '40px',
                paddingBottom: d?.page_margins || '40px',
                paddingLeft: d?.page_margins || '40px',
                paddingRight: d?.page_margins || '40px',
                backgroundColor: 'white' 
            }}
        >
            {/* Elegant Header with Top Border Accent */}
            <div className="h-4 w-full" style={{ backgroundColor: accent }} />
            
            {/* ——— Elegant Header Section ——— */}
            <header className="px-12 py-16 text-center flex flex-col items-center border-b border-slate-100">
                <EditableSection sectionId="personal">
                    <div className="space-y-3">
                        <h1 className="text-[3em] font-black text-slate-900 leading-none tracking-tight">
                            <InlineEditable 
                                value={fullname} 
                                onSave={(val) => updatePersonal({ fullname: val })} 
                                placeholder="الاسم الكامل"
                            />
                        </h1>
                        <p className="text-[1.2em] font-bold opacity-80 uppercase tracking-widest" style={{ color: accent }}>
                            <InlineEditable 
                                value={job_title} 
                                onSave={(val) => updatePersonal({ job_title: val })} 
                                placeholder="المسمى الوظيفي"
                            />
                        </p>
                    </div>
                </EditableSection>

                {resume.profile_photo && (
                    <div className="mt-8 flex justify-center">
                        <img 
                            src={resume.profile_photo} 
                            className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-2xl relative z-10" 
                            alt="Profile" 
                        />
                    </div>
                )}
            </header>

            {/* Contact Bar */}
            <div className="bg-slate-50 px-12 py-4 flex flex-wrap gap-8 text-[0.75em] font-bold text-slate-500 border-b border-slate-100">
                {resume.email && <div className="flex items-center gap-2"><span>✉</span> {resume.email}</div>}
                {resume.phone && <div className="flex items-center gap-2"><span>📞</span> {resume.phone}</div>}
                {(resume.city || resume.country) && <div className="flex items-center gap-2"><span>📍</span> {resume.city}، {resume.country}</div>}
                {resume.linkedin && <div className="flex items-center gap-2"><span>in</span> {resume.linkedin.split('/').pop()}</div>}
                {/* New Professional Fields */}
                {resume.nationality && <div className="flex items-center gap-2"><span>🏳</span> الجنسية: {resume.nationality}</div>}
                {resume.dob && <div className="flex items-center gap-2"><span>🎂</span> الميلاد: {resume.dob}</div>}
                {resume.driving_license && <div className="flex items-center gap-2"><span>🚗</span> الرخصة: {resume.driving_license}</div>}
                {resume.marital_status && <div className="flex items-center gap-2"><span>💍</span> الحالة: {resume.marital_status}</div>}
            </div>

            <main className="flex-1 p-12 grid grid-cols-12 gap-12">
                {/* Main Column (Right-most since RTL) */}
                <div className="col-span-8 flex flex-col" style={{ gap: d?.section_spacing || '24px', paddingRight: '100px' }}>
                    {resume.section_order?.filter(id => ['summary', 'experience', 'projects', 'awards', 'volunteer', 'references'].includes(id) || resume.custom_sections?.some(s => s.id === id)).map(sectionId => {
                        if (resume.hidden_sections?.includes(sectionId)) return null;

                        if (sectionId === 'summary' && resume.summary) return (
                            <EditableSection key={sectionId} sectionId="summary">
                                <section>
                                    <MarrakechTitle title="الملخص المهني" accent={accent} />
                                    <p className="text-[0.85em] text-slate-600 leading-relaxed text-justify">
                                        <InlineEditable 
                                            value={resume.summary} 
                                            onSave={(val) => updatePersonal({ summary: val })} 
                                            placeholder="اكتب نبذة عنك..."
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
                                    <MarrakechTitle title="الخبرة المهنية" accent={accent} />
                                    <div className="space-y-8">
                                        {resume.experiences.map(exp => (
                                            <div key={exp.id}>
                                                <div className="flex justify-between items-baseline mb-2">
                                                    <h3 className="text-[1em] font-black text-slate-800">{exp.jobtitle}</h3>
                                                    <span className="text-[0.7em] font-bold text-slate-400 whitespace-nowrap">
                                                        {exp.start_date} — {exp.current ? 'الآن' : exp.end_date}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between items-center mb-3">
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

                        return null;
                    })}
                </div>

                {/* Sidebar Column (Left-most) */}
                <div className="col-span-4 flex flex-col" style={{ gap: d?.section_spacing || '24px' }}>
                    {resume.section_order?.filter(id => ['skills', 'education', 'languages', 'certifications'].includes(id)).map(sectionId => {
                        if (resume.hidden_sections?.includes(sectionId)) return null;

                        if (sectionId === 'education' && resume.education?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="education">
                                <section>
                                    <MarrakechTitle title="التعليم" accent={accent} sidebar />
                                    <div className="space-y-6">
                                        {resume.education.map(edu => (
                                            <div key={edu.id}>
                                                <h3 className="text-[0.85em] font-black text-slate-800 mb-1">{edu.degree}</h3>
                                                <p className="text-[0.8em] font-bold opacity-70" style={{ color: accent }}>{edu.institution}</p>
                                                <p className="text-[0.7em] font-bold text-slate-400 mt-1">{edu.start_date} — {edu.end_date}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'skills' && resume.skills?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="skills">
                                <section>
                                    <MarrakechTitle title="المهارات" accent={accent} sidebar />
                                    <div className="flex flex-wrap gap-2">
                                        {resume.skills.map(skill => (
                                            <span 
                                                key={skill.id}
                                                className="px-3 py-1.5 text-[0.75em] font-bold bg-slate-50 text-slate-600 border border-slate-200 rounded-lg"
                                            >
                                                {skill.name}
                                            </span>
                                        ))}
                                    </div>
                                </section>
                            </EditableSection>
                        );

                        if (sectionId === 'languages' && resume.languages?.length > 0) return (
                            <EditableSection key={sectionId} sectionId="languages">
                                <section>
                                    <MarrakechTitle title="اللغات" accent={accent} sidebar />
                                    <div className="space-y-3">
                                        {resume.languages.map(lang => (
                                            <div key={lang.id} className="flex justify-between items-center text-[0.8em]">
                                                <span className="font-bold">{lang.name}</span>
                                                <span className="h-1.5 w-16 bg-slate-100 rounded-full overflow-hidden">
                                                    <div className="h-full" style={{ width: lang.level === 'Native' ? '100%' : '70%', backgroundColor: accent }} />
                                                </span>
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

const MarrakechTitle = ({ title, accent, sidebar = false }) => (
    <div className="mb-6 group">
        <h2 className={`text-[1em] font-black tracking-tight mb-2 ${sidebar ? 'text-center' : 'text-right'}`}>{title}</h2>
        <div className="flex justify-center items-center gap-1">
            <div className={`h-[3px] flex-1 opacity-40`} style={{ backgroundColor: accent }} />
            <div className="w-3 h-3 rotate-45" style={{ backgroundColor: accent }} />
            <div className={`h-[3px] flex-1 opacity-40`} style={{ backgroundColor: accent }} />
        </div>
    </div>
);
