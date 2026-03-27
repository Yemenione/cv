import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { resumeService } from '../Utils/api';

const DEFAULT_RESUME = {
  id: '3fbb8373-c821-4951-b816-7788448eb556',
  name: 'Professional Resume',
  fullname: 'John Smith',
  job_title: 'Strategic Project Manager',
  email: 'john.smith@example.com',
  phone: '+1 (555) 012-3456',
  city: 'New York',
  country: 'United States',
  summary: 'High-impact Project Manager with 10+ years of experience leading cross-functional teams to deliver complex infrastructure projects on time and under budget. Expert in Agile methodologies and stakeholder management.',
  profile_photo: '',
  experiences: [
    {
      id: 'exp-1',
      jobtitle: 'Senior Project Lead',
      company: 'Global Tech Corp',
      location: 'Remote',
      employment_type: 'Full-time',
      start_date: 'Jan 2018',
      end_date: 'Present',
      current: true,
      description: '• Led $50M digital transformation project, improving operational efficiency by 25%.\n• Managed cross-functional teams of 20+ members across 3 continents.\n• Optimized resource allocation, reducing project overhead by 15%.'
    }
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'Stanford University',
      degree: 'M.S. in Project Management',
      location: 'Stanford, CA',
      start_date: '2010',
      end_date: '2012',
      description: 'Specialized in Strategic Operations and Risk Management.'
    }
  ],
  skills: [
    { id: 's1', name: 'Agile & Scrum', level: 'Expert' },
    { id: 's2', name: 'Stakeholder Management', level: 'Expert' },
    { id: 's3', name: 'Strategic Planning', level: 'Advanced' },
    { id: 's4', name: 'Risk Mitigation', level: 'Advanced' }
  ],
  projects: [
    {
      id: 'p1',
      title: 'Enterprise ERP Migration',
      link: 'https://example.com',
      description: 'Successfully migrated legacy ERP system to cloud-based architecture for 5,000+ users.'
    }
  ],
  languages: [
    { id: 'l1', name: 'English', proficiency: 'Native' },
    { id: 'l2', name: 'Spanish', proficiency: 'Fluent' }
  ],
  certifications: [
    { id: 'c1', name: 'PMP - Project Management Professional', issuer: 'PMI', date: '2015' }
  ],
  awards: [
    { id: 'a1', title: 'Employee of the Year', issuer: 'Global Tech Corp', date: '2022' }
  ],
  volunteer: [
    { id: 'v1', organization: 'Habitat for Humanity', role: 'Team Lead', description: 'Coordinated volunteer groups for construction projects.' }
  ],
  references: [
    { id: 'r1', name: 'Sarah Johnson', role: 'Director of Ops', company: 'Global Tech', email: 's.johnson@example.com', phone: '+1 555-9999' }
  ],
  custom_sections: [],
  section_order: ['summary', 'experience', 'education', 'skills', 'languages', 'certifications', 'projects', 'awards', 'volunteer', 'references'],
  hidden_sections: [],
  design_options: {
    template: 'modern',
    font_family: 'Inter',
    font_size: '14px',
    line_height: '1.5',
    section_spacing: '24px',
    letter_spacing: '0px',
    border_radius: '12px',
    accent_color: '#6366f1',
    page_margins: '40px',
    heading_uppercase: true,
    heading_bold: true,
    show_section_borders: true
  },
  lastModified: new Date().toLocaleDateString(),
  status: 'Published'
};

const ARABIC_RESUME = {
  id: 'arabic-template-default',
  name: 'سيرة ذاتية احترافية',
  fullname: 'محمد عبد الله',
  job_title: 'مدير مشاريع تكنولوجيا المعلومات',
  email: 'm.abdullah@example.com',
  phone: '+966 50 123 4567',
  city: 'الرياض',
  country: 'المملكة العربية السعودية',
  summary: 'مدير مشاريع متمرس بخبرة تزيد عن 8 سنوات في قيادة فرق تطوير البرمجيات وتقديم حلول تقنية مبتكرة. متميز في إدارة الميزانيات والجداول الزمنية وضمان جودة المخرجات وفقاً لأعلى المعايير العالمية.',
  profile_photo: '',
  experiences: [
    {
      id: 'exp-ar-1',
      jobtitle: 'كبير مديري المشاريع',
      company: 'شركة الحلول التقنية المتقدمة',
      location: 'الرياض، السعودية',
      start_date: '2021-01',
      end_date: 'الحالي',
      current: true,
      description: '• قيادة فريق مكون من 20 مهندساً لتطوير منصة خدمات سحابية.\n• تقليل تكاليف التشغيل بنسبة 15% من خلال تحسين البنية التحتية.\n• إدارة ميزانية سنوية بقيمة 2 مليون دولار.'
    },
    {
      id: 'exp-ar-2',
      jobtitle: 'مدير مشروع',
      company: 'مؤسسة الابتكار الرقمي',
      location: 'دبي، الإمارات',
      start_date: '2018-05',
      end_date: '2020-12',
      current: false,
      description: '• تسليم 10 مشاريع بنجاح للقطاع الحكومي.\n• تحسين إنتاجية الفريق بنسبة 25% باستخدام منهجية Agile.'
    }
  ],
  education: [
    {
      id: 'edu-ar-1',
      institution: 'جامعة الملك سعود',
      degree: 'ماجستير إدارة الأعمال - إدارة التكنولوجيا',
      location: 'الرياض',
      start_date: '2016',
      end_date: '2018',
      description: 'متخصص في العمليات الاستراتيجية وإدارة المخاطر.'
    }
  ],
  skills: [
    { id: 's-ar-1', name: 'إدارة المشاريع', level: 'خبير' },
    { id: 's-ar-2', name: 'Agile & Scrum', level: 'خبير' },
    { id: 's-ar-3', name: 'تحليل البيانات', level: 'متقدم' }
  ],
  projects: [
    {
      id: 'p-ar-1',
      title: 'هجرة نظام ERP للمؤسسات',
      link: 'https://example.com',
      description: 'نجح في نقل نظام ERP القديم إلى هندسة سحابية لأكثر من 5000 مستخدم.'
    }
  ],
  languages: [
    { id: 'l-ar-1', name: 'العربية', level: 'اللغة الأم' },
    { id: 'l-ar-2', name: 'الإنجليزية', level: 'احترافي' }
  ],
  certifications: [
    { id: 'c-ar-1', name: 'محترف إدارة المشاريع (PMP)', issuer: 'PMI', date: '2022' }
  ],
  awards: [
    { id: 'a-ar-1', title: 'جائزة التميز الوظيفي', issuer: 'شركة الحلول التقنية', date: '2022' }
  ],
  volunteer: [
    { id: 'v-ar-1', organization: 'جمعية إطعام', role: 'منسق متطوعين', description: 'تنظيم فعاليات توزيع الوجبات الأسبوعية وإدارة فريق من المتطوعين.' }
  ],
  references: [
    { id: 'r-ar-1', name: 'أحمد صالح', role: 'المدير التنفيذي', company: 'شركة التقنيات الحديثة', email: 'ahmed@example.com', phone: '+966 50000000' }
  ],
  section_order: ['summary', 'experience', 'education', 'skills', 'languages', 'certifications', 'awards', 'volunteer', 'references'],
  hidden_sections: [],
  design_options: {
    template: 'arabic-pro',
    font_family: 'Cairo',
    font_size: '14px',
    line_height: '1.5',
    section_spacing: '24px',
    letter_spacing: '0px',
    border_radius: '12px',
    accent_color: '#10b981',
    page_margins: '40px',
    heading_uppercase: false,
    heading_bold: true,
    show_section_borders: true
  },
  lastModified: new Date().toLocaleDateString(),
  status: 'Published'
};

export const useResumeStore = create(
  persist(
    (set, get) => ({
      resumes: [{ ...DEFAULT_RESUME }],
      resume: { ...DEFAULT_RESUME },
      activeTab: 'personal',
      searchQuery: '',
      isLoading: false,
      error: null,

      setSearchQuery: (query) => set({ searchQuery: query }),
      setActiveTab: (tabId) => set({ activeTab: tabId }),
      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
      setResumes: (resumes) => set({ resumes }),

      fetchResumes: async () => {
        set({ isLoading: true });
        try {
          console.log('[DEBUG] Fetching resumes from API...');
          const rawResumes = await resumeService.getAll();
          const resumes = rawResumes.map(r => ({
            ...r,
            ...(r.data || {}), // Flatten nested data
            createdAt: r.created_at || r.createdAt || new Date().toISOString(),
            lastModified: r.updated_at || r.updatedAt || r.lastModified || r.created_at || new Date().toISOString()
          }));
          set({ resumes, isLoading: false });
          return resumes;
        } catch (error) {
          set({ error: error.message, isLoading: false });
          return [];
        }
      },

      saveResume: async () => {
        const { resume } = get();
        if (!resume) return false;

        set({ isLoading: true, error: null });
        try {
          console.log('[DEBUG] Saving resume to API:', resume.id);
          await resumeService.save(resume);
          set({ isLoading: false });
          
          // Refresh list to keep everything in sync
          const rawResumes = await resumeService.getAll();
          const resumes = rawResumes.map(r => ({
            ...r,
            ...(r.data || {}), // Flatten nested data
            createdAt: r.created_at || r.createdAt || new Date().toISOString(),
            lastModified: r.updated_at || r.updatedAt || r.lastModified || r.created_at || new Date().toISOString()
          }));
          set({ resumes });
          return true;
        } catch (error) {
          console.error('[ERROR] Failed to save resume:', error);
          set({ error: error.message, isLoading: false });
          return false;
        }
      },

      createResume: (templateId = 'modern') => {
        const now = new Date().toISOString();
        const baseTemplate = templateId === 'arabic-pro' ? ARABIC_RESUME : DEFAULT_RESUME;
        const newResume = {
          ...baseTemplate,
          id: crypto.randomUUID(),
          name: templateId === 'arabic-pro' ? `سيرة ذاتية جديدة ${get().resumes.length + 1}` : `New Resume ${get().resumes.length + 1}`,
          createdAt: now,
          lastModified: now,
          design_options: {
            ...baseTemplate.design_options,
            template: templateId
          }
        };
        set((state) => ({
          resumes: [...state.resumes, newResume],
          resume: newResume,
          activeTab: 'personal'
        }));
        return newResume.id;
      },

      setResume: (idOrResume) => {
        if (typeof idOrResume === 'string') {
          const found = get().resumes.find((r) => r.id === idOrResume);
          if (found) {
            set({ resume: found });
          }
        } else if (idOrResume && typeof idOrResume === 'object') {
          // If we're passing the full object (from Inertia/API), flatten it
          const flattened = {
             ...idOrResume,
             ...(idOrResume.data || {})
          };
          set({ resume: flattened });
        }
      },

      updateResume: (id, data) => {
        set((state) => {
          const now = new Date().toISOString();
          const updatedResumes = state.resumes.map((r) =>
            r.id === id ? { ...r, ...data, lastModified: now } : r
          );
          const updatedActiveResume = state.resume?.id === id ? { ...state.resume, ...data, lastModified: now } : state.resume;
          return { resumes: updatedResumes, resume: updatedActiveResume };
        });
        get().saveResume();
      },

      deleteResume: async (id) => {
        set({ isLoading: true });
        try {
          await resumeService.delete(id);
          set((state) => ({
            resumes: state.resumes.filter((r) => r.id !== id),
            resume: state.resume?.id === id ? { ...DEFAULT_RESUME, id: crypto.randomUUID() } : state.resume,
            isLoading: false
          }));
        } catch (error) {
          set({ error: error.message, isLoading: false });
        }
      },

      addItem: (section, data) => {
        const id = crypto.randomUUID();
        set((state) => {
          // Ensure section is in section_order if it's not already
          const currentOrder = state.resume.section_order || [];
          const newOrder = currentOrder.includes(section) 
            ? currentOrder 
            : [...currentOrder, section];

          const updatedResume = {
            ...state.resume,
            [section]: [...(state.resume[section] || []), { id, ...data }],
            section_order: newOrder
          };
          return {
            resume: updatedResume,
            resumes: state.resumes.map(r => r.id === updatedResume.id ? updatedResume : r)
          };
        });
        get().saveResume();
      },

      removeItem: (section, id) => {
        set((state) => {
          const updatedResume = {
            ...state.resume,
            [section]: (state.resume[section] || []).filter((item) => item.id !== id)
          };
          return {
            resume: updatedResume,
            resumes: state.resumes.map(r => r.id === updatedResume.id ? updatedResume : r)
          };
        });
        get().saveResume();
      },

      updateItem: (section, id, data) => {
        set((state) => {
          const updatedResume = {
            ...state.resume,
            [section]: (state.resume[section] || []).map((item) =>
              item.id === id ? { ...item, ...data } : item
            )
          };
          return {
            resume: updatedResume,
            resumes: state.resumes.map(r => r.id === updatedResume.id ? updatedResume : r)
          };
        });
        get().saveResume();
      },

      reorderItems: (section, newItems) => {
        set((state) => {
          const updatedResume = {
            ...state.resume,
            [section]: newItems
          };
          return {
            resume: updatedResume,
            resumes: state.resumes.map(r => r.id === updatedResume.id ? updatedResume : r)
          };
        });
        get().saveResume();
      },

      updatePersonal: (data) => {
        set((state) => {
          const updatedResume = {
            ...state.resume,
            ...data
          };
          return {
            resume: updatedResume,
            resumes: state.resumes.map(r => r.id === updatedResume.id ? updatedResume : r)
          };
        });
        get().saveResume();
      },

      updateDesign: (data) => {
        set((state) => {
          const updatedResume = {
            ...state.resume,
            design_options: { ...state.resume.design_options, ...data }
          };
          return {
            resume: updatedResume,
            resumes: state.resumes.map(r => r.id === updatedResume.id ? updatedResume : r)
          };
        });
        get().saveResume();
      },

      reorderSections: (newOrder) => {
        set((state) => {
          const updatedResume = {
            ...state.resume,
            section_order: newOrder
          };
          return {
            resume: updatedResume,
            resumes: state.resumes.map(r => r.id === updatedResume.id ? updatedResume : r)
          };
        });
        get().saveResume();
      },

      // Custom Sections Management
      addCustomSection: (title = 'New Section') => {
        const id = crypto.randomUUID();
        set((state) => {
          const updatedResume = {
            ...state.resume,
            custom_sections: [...state.resume.custom_sections, { id, title, items: [] }],
            section_order: [...state.resume.section_order, id] // Add to end of order
          };
          return {
            resume: updatedResume,
            resumes: state.resumes.map(r => r.id === updatedResume.id ? updatedResume : r)
          };
        });
        get().saveResume();
      },

      removeCustomSection: (id) => {
        set((state) => {
          const updatedResume = {
            ...state.resume,
            custom_sections: state.resume.custom_sections.filter(s => s.id !== id),
            section_order: state.resume.section_order.filter(sid => sid !== id)
          };
          return {
            resume: updatedResume,
            resumes: state.resumes.map(r => r.id === updatedResume.id ? updatedResume : r)
          };
        });
        get().saveResume();
      },

      updateCustomSection: (id, data) => {
        set((state) => {
          const updatedResume = {
            ...state.resume,
            custom_sections: state.resume.custom_sections.map(s => s.id === id ? { ...s, ...data } : s)
          };
          return {
            resume: updatedResume,
            resumes: state.resumes.map(r => r.id === updatedResume.id ? updatedResume : r)
          };
        });
        get().saveResume();
      },

      addCustomSectionItem: (sectionId, data = { text: '' }) => {
        const itemId = crypto.randomUUID();
        set((state) => {
          const updatedResume = {
            ...state.resume,
            custom_sections: state.resume.custom_sections.map(s => 
              s.id === sectionId 
                ? { ...s, items: [...s.items, { id: itemId, ...data }] } 
                : s
            )
          };
          return {
            resume: updatedResume,
            resumes: state.resumes.map(r => r.id === updatedResume.id ? updatedResume : r)
          };
        });
        get().saveResume();
      },

      removeCustomSectionItem: (sectionId, itemId) => {
        set((state) => {
          const updatedResume = {
            ...state.resume,
            custom_sections: state.resume.custom_sections.map(s => 
              s.id === sectionId 
                ? { ...s, items: s.items.filter(i => i.id !== itemId) } 
                : s
            )
          };
          return {
            resume: updatedResume,
            resumes: state.resumes.map(r => r.id === updatedResume.id ? updatedResume : r)
          };
        });
        get().saveResume();
      },

      updateCustomSectionItem: (sectionId, itemId, data) => {
        set((state) => {
          const updatedResume = {
            ...state.resume,
            custom_sections: state.resume.custom_sections.map(s => 
              s.id === sectionId 
                ? { ...s, items: s.items.map(i => i.id === itemId ? { ...i, ...data } : i) } 
                : s
            )
          };
          return {
            resume: updatedResume,
            resumes: state.resumes.map(r => r.id === updatedResume.id ? updatedResume : r)
          };
        });
        get().saveResume();
      }
    }),
    {
      name: 'resume-storage',
    }
  )
);
