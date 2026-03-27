import React from 'react';
import { Mail, Phone, MapPin, Globe, Award, GraduationCap, Briefcase, Sparkles, Code, Heart, Users, Trophy } from 'lucide-react';
import { EditableSection, InlineEditable } from './TemplateHelpers';
import { useResumeStore } from '@/Store/useResumeStore';

/* ————————————————————————————————————
   DUBAI TEMPLATE
   Modern, Tech-focused, Premium RTL Layout.
   Split column design with glassmorphism touches.
———————————————————————————————————— */
export const DubaiTemplate = ({ resume, userAvatar }) => {
    const { design_options = {}, fullname, job_title, summary } = resume;
    const d = design_options;
    const { updatePersonal } = useResumeStore();
    const accent = d?.accent_color || '#d4af37'; // Modern Gold/Amber
    
    // Choose the photo to display
    const photoToDisplay = resume.profile_photo || userAvatar;

    return (
        <div
            id="resume-preview-container"
            dir="rtl"
            className="bg-white shadow-2xl mx-auto origin-top print:shadow-none print:m-0 flex flex-col"
            style={{ 
                width: '210mm', 
                minHeight: '297mm', 
                fontFamily: d?.font_family || '"Almarai", sans-serif', 
                color: '#1e293b', 
                lineHeight: d?.line_height || 1.6,
                letterSpacing: d?.letter_spacing || '0px',
                paddingTop: d?.page_margins || '40px',
                paddingBottom: d?.page_margins || '40px',
                paddingLeft: d?.page_margins || '40px',
                paddingRight: d?.page_margins || '40px',
                fontSize: `${parseFloat(d?.font_size || '14px')}px`,
                direction: 'rtl'
            }}
        >
            {/* ——— Modern Header ——— */}
            <EditableSection sectionId="personal">
                <div className="flex items-center gap-8 mb-12 relative pb-8 border-b border-slate-100">
                    <div className="flex-1">
                        <h1 className="text-[3.5em] font-black tracking-tight mb-2 leading-none" style={{ color: accent }}>
                            <InlineEditable 
                                value={fullname} 
                                onSave={(val) => updatePersonal({ fullname: val })} 
                                placeholder="الاسم الكامل"
                            />
                        </h1>
                        <p className="text-xl font-bold text-slate-500 uppercase tracking-widest">
                            <InlineEditable 
                                value={job_title} 
                                onSave={(val) => updatePersonal({ job_title: val })} 
                                placeholder="المسمى الوظيفي"
                            />
                        </p>
                    </div>
                    {photoToDisplay && (
                        <div className="w-32 h-32 rounded-full border-4 border-slate-50 overflow-hidden shadow-xl ring-4 ring-slate-100">
                            <img src={photoToDisplay} alt={fullname} className="w-full h-full object-cover" />
                        </div>
                    )}
                </div>
            </EditableSection>

            <div className="flex gap-12 flex-1">
                {/* ——— Main Content (Right in RTL) ——— */}
                <div className="flex-1 space-y-10">
                    {/* Summary */}
                    {summary && (
                        <EditableSection sectionId="personal">
                            <div className="space-y-3">
                                <h3 className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: accent }}>نبذة تعريفية</h3>
                                <p className="text-slate-600 leading-relaxed text-justify">
                                    <InlineEditable 
                                        value={summary} 
                                        onSave={(val) => updatePersonal({ summary: val })} 
                                        placeholder="اكتب نبذة عنك..."
                                        textarea
                                    />
                                </p>
                            </div>
                        </EditableSection>
                    )}

                    {/* Experience */}
                    <EditableSection sectionId="experience">
                        <div className="space-y-6">
                            <div className="flex items-center gap-3 border-b-2 border-slate-50 pb-2">
                                <Briefcase size={18} style={{ color: accent }} />
                                <h3 className="text-lg font-black uppercase tracking-tight text-slate-800">الخبرة العملية</h3>
                            </div>
                            <div className="space-y-8">
                                {resume.experiences?.map((exp, idx) => (
                                    <div key={exp.id || idx} className="relative pr-6 border-r-2 border-slate-100 hover:border-slate-200 transition-colors">
                                        <div className="absolute -right-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-4" style={{ borderColor: accent }} />
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="font-bold text-slate-900">{exp.jobtitle}</h4>
                                            <span className="text-xs font-bold px-2 py-1 bg-slate-50 text-slate-500 rounded-md whitespace-nowrap">{exp.start_date} - {exp.current ? 'الآن' : exp.end_date}</span>
                                        </div>
                                        <p className="text-sm font-bold opacity-80 mb-2" style={{ color: accent }}>{exp.company}</p>
                                        <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </EditableSection>

                    {/* Education */}
                    <EditableSection sectionId="education">
                        <div className="space-y-6">
                            <div className="flex items-center gap-3 border-b-2 border-slate-50 pb-2">
                                <GraduationCap size={18} style={{ color: accent }} />
                                <h3 className="text-lg font-black uppercase tracking-tight text-slate-800">التعليم</h3>
                            </div>
                            <div className="space-y-6">
                                {resume.education?.map((edu, idx) => (
                                    <div key={edu.id || idx} className="relative pr-6 border-r-2 border-slate-100">
                                        <div className="absolute -right-[7px] top-1.5 w-3 h-3 rounded-full bg-slate-200" />
                                        <div className="flex justify-between items-start">
                                            <h4 className="font-bold text-slate-900">{edu.degree}</h4>
                                            <span className="text-xs font-bold text-slate-400">{edu.start_date} - {edu.end_date}</span>
                                        </div>
                                        <p className="text-sm font-medium text-slate-500">{edu.institution}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </EditableSection>
                </div>

                {/* ——— Sidebar (Left in RTL) ——— */}
                <div className="w-[70mm] space-y-10">
                    {/* Contact Info */}
                    <div className="bg-slate-50 rounded-3xl p-6 space-y-4">
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">بيانات التواصل</h3>
                        {[
                            { icon: Mail, value: resume.email, label: 'البريد الإلكتروني' },
                            { icon: Phone, value: resume.phone, label: 'الهاتف' },
                            { icon: MapPin, value: resume.address, label: 'العنوان' },
                            { icon: Globe, value: resume.linkedin, label: 'لينكد إن' },
                            { icon: Globe, value: resume.github, label: 'جيت هاب' },
                            { icon: Globe, value: resume.website, label: 'الموقع' }
                        ].filter(i => i.value).map((item, idx) => (
                            <div key={idx} className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <item.icon size={14} style={{ color: accent }} />
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{item.label}</span>
                                </div>
                                <p className="text-sm font-bold text-slate-700 break-words">{item.value}</p>
                            </div>
                        ))}
                    </div>

                    {/* Skills */}
                    <div className="space-y-6 px-2">
                        <div className="flex items-center gap-2">
                            <Sparkles size={16} style={{ color: accent }} />
                            <h3 className="text-sm font-black uppercase tracking-widest text-slate-800">المهارات</h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {resume.skills?.map((skill, idx) => (
                                <span key={skill.id || idx} className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 shadow-sm transition-all hover:border-brand-primary active:scale-95">
                                    {skill.name}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Languages */}
                    <div className="space-y-6 px-2">
                        <div className="flex items-center gap-2">
                            <Globe size={16} style={{ color: accent }} />
                            <h3 className="text-sm font-black uppercase tracking-widest text-slate-800">اللغات</h3>
                        </div>
                        <div className="space-y-4">
                            {resume.languages?.map((lang, idx) => (
                                <div key={idx} className="space-y-1">
                                    <div className="flex justify-between text-xs font-bold">
                                        <span className="text-slate-700">{lang.name}</span>
                                        <span className="text-slate-400">{lang.level}</span>
                                    </div>
                                    <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-slate-300 rounded-full" style={{ width: lang.level === 'Native' ? '100%' : lang.level === 'Fluent' ? '90%' : '70%' }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
