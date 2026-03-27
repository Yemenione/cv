import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useResumeStore } from '@/Store/useResumeStore';
import { Camera, X, Sparkles, Loader2 } from 'lucide-react';
import { aiService } from '@/Utils/ai';

const InputField = ({ label, value, onChange, placeholder, type = "text" }) => (
  <div className="space-y-1.5">
    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">{label}</label>
    <input 
      type={type}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
    />
  </div>
);

export const PersonalInfoForm = () => {
  const { t } = useTranslation();
  const { resume, updatePersonal } = useResumeStore();
  const fileRef = useRef(null);
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  const handleAISummary = async () => {
    if (!resume.job_title) {
      alert(t('editor.personal.summary.alertEnterJobTitle'));
      return;
    }
    
    setIsAiGenerating(true);
    try {
      const improved = await aiService.improveSummary(resume.summary, resume.job_title);
      updatePersonal({ summary: improved });
    } catch (error) {
      console.error("AI Generation failed:", error);
      alert(t('editor.personal.summary.alertAiFailed'));
    } finally {
      setIsAiGenerating(false);
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => updatePersonal({ profile_photo: ev.target.result });
    reader.readAsDataURL(file);
  };

  const summaryLen = (resume.summary || '').length;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">

      {/* ——— Profile Photo ——— */}
      <div className="flex flex-col items-center gap-3 py-2">
        <div className="relative group">
          {resume.profile_photo ? (
            <img 
              src={resume.profile_photo} 
              alt="Profile" 
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-xl ring-2 ring-brand-primary/30"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center border-4 border-white shadow-xl ring-2 ring-slate-200 dark:ring-slate-700">
              <Camera size={28} className="text-slate-400" />
            </div>
          )}
          <button
            onClick={() => fileRef.current?.click()}
            className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
          >
            <Camera size={20} className="text-white" />
          </button>
          {resume.profile_photo && (
            <button
              onClick={() => updatePersonal({ profile_photo: '' })}
              className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center shadow-md text-white hover:bg-red-600 transition-colors"
            >
              <X size={12} />
            </button>
          )}
        </div>
        <button
          onClick={() => fileRef.current?.click()}
          className="px-4 py-1.5 bg-brand-primary/10 text-brand-primary hover:bg-brand-primary hover:text-white rounded-full text-[10px] font-black uppercase tracking-widest transition-all"
        >
          {resume.profile_photo ? t('editor.personal.photo.change') : t('editor.personal.photo.upload')}
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
      </div>

      {/* ——— Name & Title ——— */}
      <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">{t('editor.personal.sections.basic')}</h3>
        <InputField label={t('editor.personal.fields.fullname')} value={resume.fullname} onChange={(val) => updatePersonal({ fullname: val })} placeholder={t('editor.personal.placeholders.fullname')} />
        <InputField label={t('editor.personal.fields.jobTitle')} value={resume.job_title} onChange={(val) => updatePersonal({ job_title: val })} placeholder={t('editor.personal.placeholders.jobTitle')} />
      </div>

      {/* ——— Contact Details ——— */}
      <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">{t('editor.personal.sections.contact')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label={t('editor.personal.fields.email')} value={resume.email} onChange={(val) => updatePersonal({ email: val })} placeholder={t('editor.personal.placeholders.email')} />
          <InputField label={t('editor.personal.fields.phone')} value={resume.phone} onChange={(val) => updatePersonal({ phone: val })} placeholder={t('editor.personal.placeholders.phone')} />
        </div>
      </div>

      {/* ——— Location & Background ——— */}
      <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">{t('editor.personal.sections.location')}</h3>
        <InputField label={t('editor.personal.fields.address')} value={resume.address} onChange={(val) => updatePersonal({ address: val })} placeholder={t('editor.personal.placeholders.address')} />
        <div className="grid grid-cols-2 gap-4">
          <InputField label={t('editor.personal.fields.city')} value={resume.city} onChange={(val) => updatePersonal({ city: val })} placeholder={t('editor.personal.placeholders.city')} />
          <InputField label={t('editor.personal.fields.country')} value={resume.country} onChange={(val) => updatePersonal({ country: val })} placeholder={t('editor.personal.placeholders.country')} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <InputField label={t('editor.personal.fields.nationality')} value={resume.nationality} onChange={(val) => updatePersonal({ nationality: val })} placeholder={t('editor.personal.placeholders.nationality')} />
          <InputField label={t('editor.personal.fields.dob')} value={resume.dob} onChange={(val) => updatePersonal({ dob: val })} placeholder={t('editor.personal.placeholders.dob')} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <InputField label={t('editor.personal.fields.gender')} value={resume.gender} onChange={(val) => updatePersonal({ gender: val })} placeholder={t('editor.personal.placeholders.gender')} />
          <InputField label={t('editor.personal.fields.drivingLicense')} value={resume.driving_license} onChange={(val) => updatePersonal({ driving_license: val })} placeholder={t('editor.personal.placeholders.drivingLicense')} />
        </div>
        <InputField label={t('editor.personal.fields.militaryStatus')} value={resume.military_status} onChange={(val) => updatePersonal({ military_status: val })} placeholder={t('editor.personal.placeholders.militaryStatus')} />
      </div>

      {/* ——— Online Presence ——— */}
      <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">{t('editor.personal.sections.social')}</h3>
        <div className="grid grid-cols-2 gap-4">
          <InputField label={t('editor.personal.fields.linkedin')} value={resume.linkedin} onChange={(val) => updatePersonal({ linkedin: val })} placeholder={t('editor.personal.placeholders.linkedin')} />
          <InputField label={t('editor.personal.fields.website')} value={resume.website} onChange={(val) => updatePersonal({ website: val })} placeholder={t('editor.personal.placeholders.website')} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <InputField label={t('editor.personal.fields.github')} value={resume.github} onChange={(val) => updatePersonal({ github: val })} placeholder={t('editor.personal.placeholders.github')} />
          <InputField label={t('editor.personal.fields.twitter')} value={resume.twitter} onChange={(val) => updatePersonal({ twitter: val })} placeholder={t('editor.personal.placeholders.twitter')} />
        </div>
      </div>

      {/* ——— Summary ——— */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between ml-1">
          <div className="flex items-center gap-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('editor.personal.summary.title')}</label>
            <button
               onClick={handleAISummary}
               disabled={isAiGenerating}
               className="flex items-center gap-1.5 px-2 py-1 bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20 rounded-full text-[9px] font-black uppercase tracking-tighter transition-all disabled:opacity-50"
            >
              {isAiGenerating ? <Loader2 size={10} className="animate-spin" /> : <Sparkles size={10} />}
              {isAiGenerating ? t('editor.personal.summary.refining') : t('editor.personal.summary.improve')}
            </button>
          </div>
          <span className={`text-[10px] font-black tabular-nums ${summaryLen < 100 ? 'text-red-400' : summaryLen > 400 ? 'text-amber-400' : 'text-emerald-500'}`}>
            {summaryLen} {t('editor.personal.summary.chars')}
          </span>
        </div>
        <textarea 
          value={resume.summary || ''} 
          onChange={(e) => updatePersonal({ summary: e.target.value })}
          rows={5}
          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all resize-none"
          placeholder={t('editor.personal.summary.placeholder')}
        />
        <p className="text-[10px] text-slate-400 ml-1">{t('editor.personal.summary.recommendation')}</p>
      </div>
    </div>
  );
};
