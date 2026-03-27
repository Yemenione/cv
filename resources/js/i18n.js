import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: {
          common: {
            getStarted: "Get Started",
            signIn: "Sign In",
            features: "Features",
            pricing: "Pricing",
            explore: "Explore",
            privacy: "Privacy Policy",
            terms: "Terms of Service",
            admin: "Admin",
            user: "User",
            footer: {
              tagline: "Redefining professional identity with advanced AI and world-class design.",
              product: "Product",
              company: "Company",
              language: "Language",
              rights: "© 2026 Civio Global. All Rights Reserved."
            },
            duplicate: "Duplicate",
            delete: "Delete",
            download: "Download",
            confirmDelete: "Are you sure you want to delete this item?",
            unlimited: "Unlimited"
          },
          layout: {
            dashboard: "Dashboard",
            templates: "Templates",
            coverLetters: "Cover Letters",
            subscription: "Subscription",
            settings: "Settings",
            notif1Title: "Template Updated",
            notif1Desc: "Modern Pro now has improved spacing.",
            notif2Title: "AI Feature Live",
            notif2Desc: "Try the new letter improvement assist.",
            notif3Title: "Export Success",
            notif3Desc: "Your resume was downloaded successfully.",
            yesterday: "Yesterday",
            memberStatus: "Member Status",
            tier: "{{plan}} PLAN",
            unlimited: "Unlimited Access Engaged",
            logout: "Sign Out",
            search: "Search resumes...",
            member: "{{plan}} Member",
            resumesUsed: "{{count}}/{{total}} Resumes Used",
            notifications: "Notifications",
            allCaughtUp: "All caught up!",
            markAsRead: "Mark all as read"
          },
          home: {
            heroTitle: "ENGINEERING YOUR",
            heroTitleAccent: "PROFESSIONAL",
            heroTitleSub: "FUTURE.",
            heroDesc: "The elite AI-powered ecosystem for career mastery. We combine high-fidelity design with strategic intelligence to land you at the world's most innovative companies.",
            revolution: "Defined by Excellence",
            startDesigning: "Initialize Creative",
            viewDemo: "Explore Architecture",
            editorInterface: "Systems Interface",
            atsScore: "ATS Algorithm",
            futureForce: "Trusted by visionaries at",
            engineered: "Architected for",
            results: "Elite Impact",
            detailDesc: "We've obsessively refined every pixel and interaction to ensure your professional narrative is presented with absolute precision and authority.",
            features: {
              typography: {
                title: "Curated Typography",
                desc: "High-precision font pairings engineered for maximum cognitive impact and professional authority."
              },
              ai: {
                title: "Neural Optimization",
                desc: "Sophisticated AI algorithms that refine your professional story to transcend automated filters."
              },
              standards: {
                title: "Global Benchmarks",
                desc: "Frameworks built on industry-leading recruitment standards and modern aesthetic movements."
              }
            },
            pricing: {
              title: "Select Your",
              subtitle: "Career Tier",
              mostPopular: "Recommended Elite",
              perMonth: "/mo",
              starter: {
                plan: "Profound",
                features: ["1 Strategic Resume", "Essential Ecosystem", "Public Presence", "Precise PDF Export"]
              },
              pro: {
                plan: "Executive",
                features: ["Infinite Resumes", "Full Access to Elite Gallery", "Priority Neural Support", "Advanced Strategic Control", "Ultra-High Fidelity Exports"]
              },
              agency: {
                plan: "Enterprise",
                features: ["Administrative Console", "Bespoke Brand Identities", "Bulk Asset Management", "Dedicated Career Strategist", "Neural Collaboration Engine"]
              }
            },
            templatesChoice: {
              title: "The Elite Collection",
              subtitle: "Aesthetic Mastery",
              desc: "Choose from our curated collection of high-performance blueprints engineered for clarity, style, and absolute success.",
              viewAll: "Explore All Blueprints"
            },
            aiInnovation: {
              title: "Powered by",
              subtitle: "Intelligence",
              desc: "Our advanced neural networks analyze and amplify your professional narrative with mathematical precision.",
              featureATS: "ATS Supremacy",
              featureATSDesc: "Infiltrate every automated filter with engineered precision.",
              featureKeywords: "Neural Keywords",
              featureKeywordsDesc: "Strategic career-specific semantic optimization.",
              featureTone: "Absolute Diction",
              featureToneDesc: "Professional articulation that resonates with authority."
            },
            ctaFinal: {
              title: "Initialize Your Career Revolution",
              subtitle: "Join the elite cohort of professionals using Civio to command their dream roles.",
              button: "Initialize Mastery"
            }
          },
          dashboard: {
            title: "My Resumes",
            welcome: "Welcome to your career hub",
            subtitle: "Manage your professional presence and track your career growth.",
            stats: {
              totalResumes: "Total Resumes",
              lastModified: "Last Modified",
              completed: "Completed"
            },
            myDocuments: "My Documents",
            searchPlaceholder: "Search by title...",
            untitledDocument: "Untitled Document",
            editDocument: "Edit Document",
            noResults: "No Matching Documents",
            noResumesTitle: "Start Your Professional Journey",
            tryDifferentSearch: "Try adjusting your search filters to find what you're looking for.",
            noResumesSubtitle: "You haven't created any resumes yet. Start with a premium template.",
            getStarted: "Build Your First Resume",
            totalResumesCount: "Total Resumes",
            profileStrength: "Profile Strength",
            viewsThisWeek: "Views this week",
            createNew: "Create New Resume",
            pickDesign: "Pick a professional design",
            created: "Created",
            lastModification: "Last Modification",
            currentStatus: "Current Status",
            draft: "Draft",
            ready: "Ready",
            published: "Published",
            launchEditor: "Launch Editor",
            chooseTemplate: "Choose a Template",
            selectDesignDesc: "Select a design style to start your professional journey.",
            cancel: "Cancel",
            startCreating: "Start Creating",
            rename: "Rename",
            delete: "Delete",
            deleteConfirm: "Delete this resume?",
            justNow: "Just now",
            minsAgo: "m ago",
            hoursAgo: "h ago",
            daysAgo: "d ago",
            templates: {
              modern: "Modern Pro",
              modernDesc: "Sleek & Professional",
              arabicPro: "Arabic Pro",
              arabicProDesc: "RTL Optimized Elegant",
              executive: "Executive",
              executiveDesc: "Standard Corporate",
              minimal: "Minimalist",
              minimalDesc: "Clean & Simple",
              creative: "Creative",
              creativeDesc: "Grid Based Design",
              academic: "Academic",
              academicDesc: "Full CV Style",
              techStartup: "Tech Pioneer",
              techStartupDesc: "Modern & Agile",
              legalEagle: "Legal Standard",
              legalEagleDesc: "Formal & Trustworthy",
              medicalCore: "Medical Core",
              medicalCoreDesc: "Clean & Structured"
            }
          },
          auth: {
            login: {
              title: "Welcome Back",
              subtitle: "or",
              signupLink: "Create a free account",
              emailLabel: "Email Address",
              passwordLabel: "Password",
              forgotPassword: "Forgot password?",
              rememberMe: "Remember me",
              submit: "Sign In",
              orContinueWith: "Or continue with"
            },
            signup: {
              title: "Join the Elite",
              subtitle: "Already have an account?",
              loginLink: "Log in here",
              nameLabel: "Full Name",
              emailLabel: "Email Address",
              passwordLabel: "Password",
              confirmPasswordLabel: "Confirm Password",
              passwordTip: "At least 8 characters",
              termsText: "I agree to the",
              termsLink: "Terms",
              and: "and",
              privacyLink: "Privacy Policy",
              submit: "Create Account",
              orContinueWith: "Or continue with",
              footerTip: "By signing up, you get access to all free templates and features.",
              googleError: "Google Sign In failed. Try again.",
              passwordMismatch: "Passwords do not match"
            }
          },
          editor: {
            navbar: {
              backToDashboard: "Back to Dashboard",
              collapseSidebar: "Collapse Sidebar",
              expandSidebar: "Expand Sidebar",
              editorAlpha: "Editor Alpha",
              draftingResume: "Drafting Resume",
              liveSync: "Live Sync Engaged",
              saving: "Saving...",
              saved: "Saved",
              save: "Save",
              reorderSections: "Reorder Sections",
              share: "Share",
              exportDocx: "Export DOCX",
              exportPdf: "Export PDF",
              profileDetails: "Profile Details",
              billingPlan: "Billing & Plan",
              signOut: "Sign Out"
            },
            sidebar: {
              personal: "Personal",
              design: "Design",
              experience: "Experience",
              education: "Education",
              skills: "Skills",
              projects: "Projects",
              languages: "Languages",
              certifications: "Certifications",
              awards: "Awards",
              volunteer: "Volunteer",
              references: "References",
              custom: "Custom Sections",
              sectionInProgress: "Section building in progress...",
              completeDetails: "Complete your details to build a high-score resume.",
              quickFind: "Quick find field..."
            },
            certifications: {
              title: "Certifications",
              add: "Add Certification",
              fields: {
                name: "Certification Name",
                issuer: "Issuing Organization",
                date: "Issue Date",
                link: "Verification Link"
              }
            },
            awards: {
              title: "Awards & Honors",
              add: "Add Award",
              fields: {
                title: "Award Title",
                issuer: "Issuer",
                date: "Date Received",
                description: "Description"
              }
            },
            volunteer: {
              title: "Volunteer Work",
              add: "Add Volunteer Experience",
              fields: {
                organization: "Organization",
                role: "Role",
                startDate: "Start Date",
                endDate: "End Date",
                description: "Description"
              }
            },
            references: {
              title: "References",
              add: "Add Reference",
              fields: {
                name: "Reference Name",
                role: "Title / Role",
                company: "Company",
                email: "Email",
                phone: "Phone"
              }
            },
            custom: {
              title: "Custom Sections",
              add: "Add New Section",
              fields: {
                title: "Section Title",
                content: "Section Content"
              }
            },
            personal: {
              photo: {
                change: "Change Photo",
                upload: "Upload Photo"
              },
              sections: {
                basic: "Basic Identity",
                contact: "Contact Channels",
                location: "Location & Identity",
                social: "Social Profiles"
              },
              fields: {
                fullname: "Full Name",
                jobTitle: "Professional Headline",
                email: "Email Address",
                phone: "Phone Number",
                address: "Street Address",
                city: "City",
                country: "Country",
                nationality: "Nationality",
                dob: "Date of Birth",
                gender: "Gender",
                drivingLicense: "Driving License",
                militaryStatus: "Military Status",
                linkedin: "LinkedIn",
                website: "Portfolio",
                github: "GitHub",
                twitter: "Twitter / X"
              },
              placeholders: {
                fullname: "e.g. John Doe",
                jobTitle: "e.g. Senior Software Engineer",
                email: "john@example.com",
                phone: "+1 (555) 000-0000",
                address: "e.g. 123 Main St",
                city: "New York",
                country: "USA",
                nationality: "American",
                dob: "15 Jan 1995",
                gender: "Male / Female",
                drivingLicense: "e.g. Class B",
                militaryStatus: "e.g. Completed / Exempted",
                linkedin: "linkedin.com/in/...",
                website: "myportfolio.com",
                github: "github.com/...",
                twitter: "@username"
              },
              summary: {
                title: "Professional Summary",
                improve: "AI Improve",
                refining: "Refining...",
                chars: "chars",
                recommendation: "Recommended: 150–400 characters",
                placeholder: "A compelling 2-4 sentence professional summary...",
                alertEnterJobTitle: "Please enter a Job Title first so the AI knows your profession!",
                alertAiFailed: "AI Generation failed. Check console for details."
              }
            },
            experience: {
              title: "Experience",
              add: "Add Experience",
              current: "I currently work here",
              sections: {
                role: "Role Identity",
                location: "Location & Type",
                time: "Time Period"
              },
              fields: {
                jobTitle: "Job Title",
                company: "Company / Organization",
                location: "Location",
                workType: "Work Type",
                startDate: "Start Date",
                endDate: "End Date",
                description: "Description / Key Achievements"
              },
              placeholders: {
                jobTitle: "e.g. Senior Software Engineer",
                company: "e.g. Google, Inc.",
                location: "e.g. Remote / New York",
                startDate: "MM / YYYY",
                endDate: "MM / YYYY",
                description: "Detail your responsibilities and impact..."
              },
              types: {
                select: "Select Type",
                fulltime: "Full-time",
                parttime: "Part-time",
                contract: "Contract",
                freelance: "Freelance",
                internship: "Internship"
              },
              ai: {
                button: "AI Enhance Achievements",
                generating: "Generating...",
                alertEnterJobTitle: "Please enter a Job Title for this role first!",
                alertFailed: "AI Generation failed."
              }
            },
            education: {
              title: "Education",
              add: "Add Education",
              record: "Record",
              sections: {
                academic: "Academic Identity",
                location: "Location & Success",
                timeline: "Timeline"
              },
              fields: {
                institution: "Institution / School",
                degree: "Degree / Qualification",
                location: "Location",
                gpa: "GPA / Result",
                startDate: "Start Date",
                endDate: "End Date (or Expected)"
              },
              placeholders: {
                institution: "e.g. Harvard University",
                degree: "e.g. B.S. Computer Science",
                location: "e.g. Cambridge, MA",
                gpa: "e.g. 3.9/4.0",
                startDate: "MM / YYYY",
                endDate: "MM / YYYY"
              }
            },
            skills: {
              title: "Skills",
              add: "Add Skill",
              placeholder: "Add a skill (e.g. React, Project Management...)",
              noSkills: "No skills added yet",
              levels: {
                basic: "Basic",
                intermediate: "Intermediate",
                advanced: "Advanced",
                expert: "Expert"
              }
            },
            projects: {
              title: "Projects",
              add: "Add New Project",
              sections: {
                details: "Project Details"
              },
              fields: {
                title: "Project Title",
                link: "Project Link / URL",
                description: "Project Description"
              },
              placeholders: {
                title: "e.g. E-commerce Platform",
                link: "e.g. https://github.com/...",
                description: "Briefly describe what you built..."
              }
            },
            languages: {
              title: "Languages",
              add: "Add Language",
              placeholder: "Language (e.g. English)",
              levels: {
                select: "Select Level",
                native: "Native",
                fluent: "Fluent",
                advanced: "Advanced",
                intermediate: "Intermediate",
                basic: "Basic"
              }
            }
          },
          explore: {
            title: "Explore - Civio",
            heroTitle: "EXPLORE OUR",
            heroTitleAccent: "DESIGN ECOSYSTEM",
            heroDesc: "Discover high-performance templates and career-accelerating services designed for the modern professional.",
            searchPlaceholder: "Search templates or services...",
            tabs: {
              templates: "Templates",
              services: "Services"
            },
            getStarted: "Get Started",
            templates: {
              modern: { name: "Modern Pro", desc: "Sleek & Professional Design" },
              executive: { name: "Executive Corporate", desc: "Standard High-Level Style" },
              creative: { name: "Creative Vision", desc: "Bold & Impactful Grid" },
              "arabic-pro": { name: "Arabic Pro", desc: "RTL Optimized & Elegant" },
              minimal: { name: "Minimalist Clean", desc: "Simple & Effective" },
              academic: { name: "Academic Scholar", desc: "Full Detail Focus" },
              "tech-startup": { name: "Tech Pioneer", desc: "Modern & Agile Aesthetic" },
              "legal-eagle": { name: "Legal Standard", desc: "Formal & Trustworthy" },
              "medical-core": { name: "Medical Professional", desc: "Clean & Structured" }
            },
            services: [
              { title: "AI Content Generation", desc: "Perfect descriptions in seconds." },
              { title: "ATS Optimization", desc: "Pass every automated screening." },
              { title: "Resume Review", desc: "Expert feedback on your story." }
            ]
          },
          features: {
            title: "Features - Civio",
            heroTag: "Innovation First",
            heroTitle: "ENGINEERED FOR",
            heroTitleAccent: "PERFECTION.",
            heroDesc: "We've combined advanced AI with world-class design to ensure your professional story stands out in any crowd.",
            item1: { title: "AI Intelligence", desc: "Context-aware suggestions that refine your professional narrative and highlight your biggest wins." },
            item2: { title: "Global Security", desc: "Your data is encrypted and protected with industry-leading security protocols. You own your data 100%." },
            item3: { title: "Premium Design", desc: "Pixel-perfect layouts designed by industry experts to pass ATS bots and wow human recruiters." },
            item4: { title: "Multi-Language", desc: "Full support for RTL and international standards. Build your global career without boundaries." },
            realtime: {
              title: "REAL-TIME",
              accent: "PRECISION.",
              item1: { t: "Adaptive Layouts", d: "Your content shifts and scales instantly across all templates without breaking." },
              item2: { t: "Live Sync", d: "Every character you type is saved and synced across all your devices in real-time." },
              item3: { t: "Interactive Preview", d: "See exactly how your resume looks on paper while you build it." }
            },
            optimizeScore: "Optimizing Score...",
            cta: {
              title: "Ready to revolutionize your career?",
              button: "Initialize Success"
            },
            getCvTitle: "Build Your CV"
          },
          pricing: {
            title: "Pricing - Civio",
            heroTag: "Unlimited Potential",
            heroTitle: "CHOOSE YOUR",
            heroTitleAccent: "ORBIT.",
            heroDesc: "Flexible plans designed to scale with your professional ambitions. From first job to executive lead.",
            starter: { title: "Starter", subtitle: "For reaching for the stars" },
            pro: { title: "Professional", subtitle: "For mastering the galaxy" },
            agency: { title: "Agency", subtitle: "For universal dominance" },
            faqTitle: "Frequently Asked Questions",
            faq1Q: "Can I cancel anytime?",
            faq1A: "Yes, you can cancel or downgrade your subscription at any time from your billing settings.",
            faq2Q: "Do you offer custom branding?",
            faq2A: "Our Agency plan includes custom brand kits and advanced PDF customization options."
          },
          templates: {
            title: "Template Library",
            designLibrary: "Design Library",
            subtitle: "Find your perfect dynamic layout.",
            perfect: "perfect",
            description: "A curated collection of high-performance resume layouts engineered for clarity, style, and success.",
            search: "Search templates...",
            useTemplate: "Use Template",
            categories: {
              all: "All Styles",
              professional: "Professional",
              creative: "Creative",
              simple: "Minimalist",
              regional: "Regional"
            }
          },
          profile: {
            title: "Settings",
            subtitle: "Manage your professional identity and account security.",
            backToDashboard: "Back to Dashboard",
            saveSuccess: "Settings saved successfully",
            editProfile: "Edit Profile",
            googleLogin: "Google Sync",
            shareProfile: "Share Profile",
            linkCopied: "Link Copied!",
            totalResumes: "Total Resumes",
            profileViews: "Profile Views",
            appDownloads: "App Downloads",
            daysPremium: "Days Premium",
            appearance: "Appearance",
            language: "Language",
            personalSettings: "Personal Settings",
            personalDetails: "Personal Details",
            personalDetailsDesc: "Manage your name, email, and professional role.",
            notifications: "Notifications",
            notificationsDesc: "Configure how you receive updates and alerts.",
            privacy: "Privacy & Security",
            privacyDesc: "Manage your passwords and 2FA settings.",
            billing: "Billing & Plan",
            billingDesc: "Manage your subscription and view invoices.",
            criticalActions: "Critical Actions",
            signOut: "Sign Out",
            signOutDesc: "Securely log out of your current session.",
            deleteAccount: "Delete Account",
            deleteAccountDesc: "Permanently remove your account and all data.",
            tabs: {
              personal: "Personal Info",
              notifications: "Notifications",
              security: "Security",
              billing: "Success & Billing"
            },
            personal: {
              identity: "Identity Center",
              identityDesc: "Your core professional details and digital presence.",
              appearance: "Interface Appearance",
              appearanceDesc: "Customize how Civio looks to you.",
              theme: {
                title: "Dark Mode",
                desc: "Switch between light and dark themes."
              },
              email: "Primary Email",
              phone: "Contact Phone",
              fullName: "Full Name",
              update: "Update Identity",
              avatars: {
                title: "Choose Avatar",
                upload: "Upload Photo",
                remove: "Remove Photo"
              }
            },
            notificationsList: {
              email: {
                label: "Email Notifications",
                desc: "Receive newsletters, account updates, and special offers."
              },
              tips: {
                label: "Resume Mastery Tips",
                desc: "Daily insights on how to improve your CV score and visibility."
              },
              security: {
                label: "Security Alerts",
                desc: "Instant alerts on new logins or suspicious account activity."
              }
            },
          privacy: "Privacy & Security",
          privacyDesc: "Manage your password and account protection.",
          criticalActions: "Critical Actions",
          signOut: "Sign Out",
          signOutDesc: "Safely terminate your current session.",
          deleteAccount: "Delete Account",
          deleteAccountDesc: "Permanently remove your account and all data.",
          appearance: "Appearance",
          language: "Language",
          linkCopied: "Link Copied!",
          shareProfile: "Share Profile",
          editProfile: "Edit Profile",
          totalResumes: "Total Resumes",
          profileViews: "Profile Views",
          appDownloads: "App Downloads",
          daysPremium: "Days Premium",
          publicProfile: "Public Profile",
          publicProfileDesc: "Your profile is currently private. Only people with the link can view your public resume portfolio.",
          personalSettings: "Personal settings",
          personalDetails: "Personal Details",
          personalDetailsDesc: "Manage your name, email and global appearance.",
          notifications: "Notifications",
          notificationsDesc: "Configure your email and app alerts.",
          security: {
              title: "Security Shield",
              desc: "Ensure your data remains protected and private.",
              twoFactor: {
                title: "2FA Protection",
                desc: "Add an extra layer of security to your account.",
                off: "Inactive"
              },
              sessions: {
                title: "Active Sessions",
                desc: "You are currently signed in on this device.",
                terminate: "Sign Out Other sessions"
              },
              alerts: {
                deleteConfirm: "Are you absolutely sure you want to delete your account? This action is permanent and all data will be lost.",
                googleSuccess: "Successfully logged in with Google!",
                googleFail: "Login failed. Please try again.",
                googleError: "Google Login Failed"
              },
              twoFactor: {
                active: "Active 2FA",
                on: "Two-Factor Authentication is ON",
                secure: "Secure"
              }
            },
            billingDetails: {
              title: "Orbital Access",
              desc: "Manage your professional subscription and features.",
              planTitle: "Current Orbit",
              monthly: "Monthly",
              manage: "Manage Billing",
              membershipPro: "Pro Membership",
              membershipFree: "Starter Account",
              remainingDays: "Remaining Premium Access: {{days}} Days",
              upgradePrompt: "Upgrade to unlock all features",
              usage: {
                title: "Resources & Energy",
                resumes: "Resumes Built",
                ai: "AI Power Usage"
              },
              hero: {
                status: "Active Status",
                premiumTitle: "Civio Premium Experience",
                upgradeTitle: "Upgrade to Civio Pro",
                premiumDesc: "You have full access to all templates, AI features, and high-fidelity PDF exports. Your premium subscription is active and healthy.",
                upgradeDesc: "Get unlimited CVs, premium templates, and advanced AI writing assistance. Perfect for professionals looking to stand out.",
                remainingPeriod: "Remaining Period",
                accessSuffix: "of premium access",
                manageBtn: "Manage Subscription",
                viewDetailsBtn: "View Full Details"
              }
            }
          },
          coverLetters: {
            title: "Cover Letters",
            subtitle: "Your personal stories of success.",
            createNew: "Create Letter",
            pickTemplate: "Select a base style",
            startWriting: "Initialize Story",
            lastEdited: "Last Edited",
            empty: "No stories found. Start your first masterpiece.",
            cancel: "Cancel",
            writeSuccess: "Great start! Now refine your story.",
            professional: "Professional",
            myLetters: "My Letters",
            searchPlaceholder: "Search by title or company...",
            untitledLetter: "Untitled Letter",
            editLetter: "Edit Letter",
            noResults: "No Matching Letters",
            noLettersTitle: "Scale Your Job Search",
            noLettersSubtitle: "You haven't created any cover letters yet. Start your first masterpiece.",
            getStarted: "Create Your First Letter",
            tryDifferentSearch: "Try adjusting your search query."
          },
          letterEditor: {
            saveDraft: "Save Draft",
            saving: "Saving...",
            exporting: "Exporting...",
            word: "Word",
            pdf: "PDF",
            recipientInfo: "Recipient Information",
            companyLabel: "Company Name",
            contactLabel: "Contact Name",
            contactPlaceholder: "e.g. John Doe",
            companyPlaceholder: "e.g. Google Cloud",
            jobLabel: "Job Role",
            jobPlaceholder: "e.g. Product Manager",
            at: "at",
            subject: "Re: Application for",
            sincerely: "Sincerely,",
            contentTitle: "Content & Story",
            aiAssist: "AI Assist",
            bodyLabel: "The Body of your letter",
            bodyPlaceholder: "Start typing your letter...",
            proTip: "Pro Tip: Mention specific achievements from the job description!",
            alertEnterDetails: "Please enter Company Name and Job Title first!",
            generating: "Generating...",
            livePreview: "Live Preview",
            to: "TO",
            re: "RE",
            senderTitle: "Applicant"
          },
          privacy: {
            title: "Privacy Governance",
            subtitle: "We value your data privacy above all else.",
            lastUpdated: "Last Epoch: March 2026",
            sections: [
              { title: "1. Data Acquisition", content: "We collect only the essential information required to architect your professional identity, including contact details, employment history, and educational credentials. This data is used exclusively to generate your resumes and provide AI-driven career insights." },
              { title: "2. Data Sovereignty", content: "You maintain absolute ownership of your professional narrative. Civio does not sell, lease, or distribute your personal data to third-party recruitment agencies or data brokers without your explicit consent." },
              { title: "3. Neural Security", content: "Your sensitive information is protected by industry-leading encryption protocols. Our AI processing layer is designed with privacy-first architecture, ensuring your draft data remains confidential and secure." }
            ]
          },
          terms: {
            title: "Terms of Engagement",
            subtitle: "By initializing Civio, you agree to these professional protocols.",
            lastUpdated: "Last Epoch: March 2026",
            sections: [
              { title: "1. Authorized Usage", content: "Users are expected to provide accurate, truthful professional information. Misuse of the platform for generating fraudulent documents or automated scraping is strictly prohibited." },
              { title: "2. Subscription Orbits", content: "Access to premium templates, advanced AI features, and high-fidelity exports is determined by your chosen subscription tier. Fees are non-refundable once the premium period has been initialized." },
              { title: "3. Intellectual Integrity", content: "While you own the content of your resumes, the design frameworks and AI algorithms remain the intellectual property of Civio Global." }
            ]
          },
          subscription: {
            title: "Subscription",
            planSuffix: "Plan",
            free: "Free",
            securedStatus: "Secured Status",
            activePremiumTitle: "Your Premium Subscription is Active",
            unlockProTitle: "Unlock the Power of Civio Pro",
            activePremiumDesc: "Thank you for being a premium member. You have full access to all professional templates, AI writing assistants, and high-fidelity PDF exports.",
            unlockProDesc: "Take your career to the next level with unlimited CVs, premium templates, and advanced AI features.",
            features: {
              unlimitedCvs: "Unlimited Professional CVs",
              aiContent: "Advanced AI Content Generation",
              pdfExport: "High-Fidelity PDF Export",
              prioritySupport: "Priority Customer Support"
            },
            remainingPeriod: "Remaining Period",
            daysLeft: "Days of Premium left",
            daysSuffix: "d",
            renewPlan: "Renew / Extended Plan",
            startJourney: "Start Your Journey",
            upgradePromo: "Get 7 days of premium access with any pro plan starting today.",
            upgradeNow: "Upgrade Now",
            usage: {
              title: "Account Usage",
              activeResumes: "Active Resumes",
              aiAssistancy: "AI Assistancy",
              requests: "Requests",
              profileAccess: "Profile Access",
              views: "Views",
              usageNote: "Your usage resets every billing cycle. Premium users enjoy relaxed rate limits for AI features."
            },
            billing: {
              title: "Billing History",
              downloadAll: "Download All",
              transactionId: "Transaction ID",
              date: "Date",
              amount: "Amount",
              status: "Status",
              noTransactions: "No recent transactions found",
              activeMethod: "Active Billing Method",
              managedByProvider: "Managed via payment provider",
              viewPlans: "View Detailed Plans"
            },
            help: {
              title: "Have questions about your plan?",
              desc: "Our support team is here to help you with billing, upgrades, or any technical issues. As a {{status}} user, you have {{priority}} support access.",
              premium: "Premium",
              standard: "Standard",
              priority: "Priority",
              normal: "Normal"
            }
          }
        }
      },
      ar: {
        translation: {
          common: {
            getStarted: "ابدأ رحلتك المهنية",
            signIn: "تسجيل الدخول",
            features: "المزايا الحصرية",
            pricing: "خطط الأسعار",
            explore: "استكشف التميز",
            privacy: "سياسة الخصوصية",
            terms: "شروك الخدمة",
            admin: "مدير النظام",
            user: "عضو المنصة",
            footer: {
              tagline: "نبتكر مستقبلك المهني بالذكاء الاصطناعي وتصميمات عالمية المستوى.",
              product: "المنتج",
              company: "الشركة",
              language: "اللغة",
              rights: "© 2026 سيفيو العالمية. جميع الحقوق محفوظة."
            },
            duplicate: "إنشاء نسخة",
            delete: "حذف نهائي",
            download: "تحميل الملف",
            confirmDelete: "هل تود تأكيد حذف هذا العنصر نهائياً؟",
            unlimited: "وصول غير محدود"
          },
          layout: {
            dashboard: "لوحة القيادة",
            templates: "مكتبة القوالب",
            coverLetters: "رسائل التغطية",
            subscription: "إدارة الاشتراك",
            settings: "الإعدادات العامة",
            notif1Title: "تحديث التصميم",
            notif1Desc: "تم تحسين المساحات في قالب 'مودرن برو' لتنسيق أكثر أناقة.",
            notif2Title: "ذكاء اصطناعي جديد",
            notif2Desc: "استكشف أداة تعزيز الخطابات المطورة الآن.",
            notif3Title: "اكتمال التصدير",
            notif3Desc: "تم تحميل سيرتك الذاتية بنجاح وجاهزة للإبهار.",
            yesterday: "أمس",
            memberStatus: "حالة العضوية",
            tier: "باقة {{plan}}",
            unlimited: "تم تفعيل الوصول الشامل",
            logout: "خروج آمن",
            search: "البحث في ملفاتك...",
            member: "عضو باقة {{plan}}",
            resumesUsed: "تم استهلاك {{count}}/{{total}} سير ذاتية",
            notifications: "مركز التنبيهات",
            allCaughtUp: "أنت على اطلاع بكل شيء!",
            markAsRead: "تعيين الكل كمقروء"
          },
          home: {
            heroTitle: "هندسة",
            heroTitleAccent: "مسارك المهني",
            heroTitleSub: "الاستثنائي.",
            heroDesc: "المنظومة النخبوية المدعومة بالذكاء الاصطناعي لإتقان المستقبل المهني. نجمع بين التصميم فائق الدقة والاستراتيجية الذكية لتأمين مكانك في صدارة الشركات العالمية.",
            revolution: "مُعرّف بالتميز المطلق",
            startDesigning: "تهيئة الإبداع",
            viewDemo: "استكشاف البنية",
            editorInterface: "واجهة الأنظمة",
            atsScore: "خوارزمية ATS",
            futureForce: "موثوق من قِبل المبتكرين في",
            engineered: "مُصمم لأجل",
            results: "التأثير النخبوي",
            detailDesc: "لقد أولينا اهتماماً فائقاً لكل تفصيل بكسلي وتفاعل لضمان تقديم هويتك المهنية بأقصى درجات الدقة والسلطة.",
            features: {
              typography: {
                title: "تنسيقات بصرية منتقاة",
                desc: "مجموعات خطوط فائقة الدقة مصممة لضمان أقصى تأثير إدراكي وهيبة مهنية."
              },
              ai: {
                title: "تحسين عصبي متطور",
                desc: "خوارزميات ذكاء اصطناعي متقدمة تصيغ قصة نجاحك لتتجاوز الفلاتر الآلية ببراعة."
              },
              standards: {
                title: "معايير مرجعية عالمية",
                desc: "أطر عمل مبنية على أرقى معايير التوظيف العالمية وتوجهات التصميم العصرية."
              }
            },
            pricing: {
              title: "اختر فئة",
              subtitle: "النجاح",
              mostPopular: "التوصية النخبوية",
              perMonth: "/شهرياً",
              starter: {
                plan: "الباقة الجوهرية",
                features: ["سيرة ذاتية استراتيجية واحدة", "الوصول للمنظومة الأساسية", "حضور مهني عام", "تصدير PDF دقيق"]
              },
              pro: {
                plan: "الباقة التنفيذية",
                features: ["سير ذاتية غير محدودة", "وصول كامل للمعرض النخبوي", "دعم عصبي ذو أولوية", "تحكم استراتيجي متقدم", "تصدير فائق الدقة بدون علامة مائية"]
              },
              agency: {
                plan: "باقة المؤسسات",
                features: ["لوحة تحكم إدارية شاملة", "هويات بصرية مخصصة", "إدارة جماعية للأصول", "مستشار مهني مخصص", "محرك تعاون عصبي"]
              }
            },
            templatesChoice: {
              title: "المجموعة النخبوية",
              subtitle: "إتقان جمالي",
              desc: "اختر من بين مجموعتنا المختارة من المخططات عالية الأداء والمصممة للوضوح والأناقة والنجاح المطلق.",
              viewAll: "استكشاف كافة المخططات"
            },
            aiInnovation: {
              title: "مدعوم بذكاء",
              subtitle: "الخوارزميات",
              desc: "تقوم شبكاتنا العصبية المتقدمة بتحليل وتضخيم سردك المهني بدقة رياضية متناهية.",
              featureATS: "سيادة أنظمة ATS",
              featureATSDesc: "تغلغل في كل الفلاتر الآلية بدقة هندسية.",
              featureKeywords: "الكلمات المفتاحية العصبية",
              featureKeywordsDesc: "تحسين دلالي استراتيجي مخصص لمسارك المهني.",
              featureTone: "الفصاحة المطلقة",
              featureToneDesc: "صياغة مهنية رصينة تترك أثراً مليئاً بالسلطة والثقة."
            },
            ctaFinal: {
              title: "ابدأ ثورتك المهنية الآن",
              subtitle: "انضم إلى النخبة من المحترفين الذين يستخدمون سيفيو لفرض سيطرتهم على أدوار أحلامهم.",
              button: "تهيئة التميز"
            }
          },
          dashboard: {
            title: "ملفاتي المهنية",
            welcome: "أهلاً بك في فضاء إنجازاتك",
            subtitle: "أدر حضورك المهني وخطط لنموك الوظيفي القادم بكل سهولة.",
            stats: {
              totalResumes: "إجمالي الملفات",
              lastModified: "آخر تحديث",
              completed: "ملفات مكتملة"
            },
            myDocuments: "وثائقي الخاصة",
            searchPlaceholder: "ابحث عن ملف مهني...",
            untitledDocument: "مستند جديد",
            editDocument: "تعديل المستند",
            noResults: "لا توجد نتائج مطابقة لبحثك",
            noResumesTitle: "خطوتك الأولى نحو القمة",
            tryDifferentSearch: "يرجى تعديل معايير البحث للعثور على ما ترغب به.",
            noResumesSubtitle: "لم تبدأ بعد في بناء قصص نجاحك. ابدأ الآن باستخدام قالب استثنائي.",
            getStarted: "ابنِ سيرتك الأولى الآن",
            totalResumesCount: "إجمالي السير",
            profileStrength: "مستوى الملف الشخصي",
            viewsThisWeek: "التفاعل هذا الأسبوع",
            createNew: "إضافة سيرة ذاتية جديدة",
            pickDesign: "اختر تصميماً يليق بمستواك",
            created: "تاريخ البدء",
            lastModification: "تاريخ آخر تحديث",
            currentStatus: "الحالة الحالية",
            draft: "قيد التحضير",
            ready: "جاهز للمشاركة",
            published: "تم النشر",
            launchEditor: "فتح مساحة الإبداع",
            chooseTemplate: "اختر قالباً متميزاً",
            selectDesignDesc: "انتقِ أسلوب التصميم الذي يعكس هويتك لتبدأ رحلتك نحو التميز.",
            cancel: "إلغاء الإجراء",
            startCreating: "بدء العمل",
            rename: "تغيير المسمى",
            delete: "حذف نهائي",
            deleteConfirm: "هل تؤكد رغبتك في حذف هذا الملف نهائياً؟",
            justNow: "منذ لحظات",
            minsAgo: "دقيقة",
            hoursAgo: "ساعة",
            daysAgo: "يوم",
            templates: {
              modern: "الحداثة الاحترافية",
              modernDesc: "أناقة عصرية للأعمال",
              arabicPro: "العربي المتكامل",
              arabicProDesc: "محسن ومصمم خصيصاً للغة العربية",
              executive: "القيادي التنفيذي",
              executiveDesc: "هيبة مؤسسية رسمية",
              minimal: "البساطة الأنيقة",
              minimalDesc: "تركيز فائق على المحتوى",
              creative: "الرؤية الإبداعية",
              creativeDesc: "تصميم شبكي ملهم",
              academic: "الأكاديميك الرفيع",
              academicDesc: "تنسيق شامل للمسارات العلمية",
              techStartup: "رائد التقنية",
              techStartupDesc: "عصري ورشيق",
              legalEagle: "المعيار القانوني",
              legalEagleDesc: "رسمي وموثوق",
              medicalCore: "النخبة الطبية",
              medicalCoreDesc: "منظم ونقي"
            }
          },
          auth: {
            login: {
              title: "مرحباً بعودتك",
              subtitle: "أو",
              signupLink: "أنشئ حساباً مجانياً",
              emailLabel: "البريد الإلكتروني",
              passwordLabel: "كلمة المرور",
              forgotPassword: "نسيت كلمة المرور؟",
              rememberMe: "تذكرني",
              submit: "تسجيل الدخول",
              orContinueWith: "أو المتابعة باستخدام"
            },
            signup: {
              title: "انضم إلى الصفوة",
              subtitle: "لديك حساب بالفعل؟",
              loginLink: "سجل دخولك هنا",
              nameLabel: "الاسم الكامل",
              emailLabel: "البريد الإلكتروني",
              passwordLabel: "كلمة المرور",
              confirmPasswordLabel: "تأكيد كلمة المرور",
              passwordTip: "8 أحرف على الأقل",
              termsText: "أوافق على",
              termsLink: "الشروط",
              and: "و",
              privacyLink: "سياسة الخصوصية",
              submit: "إنشاء حساب",
              orContinueWith: "أو المتابعة باستخدام",
              footerTip: "بالتسجيل، ستحصل على وصول إلى جميع القوالب والمميزات المجانية.",
              googleError: "فشل تسجيل الدخول بجوجل. حاول مرة أخرى.",
              passwordMismatch: "كلمات المرور غير متطابقة"
            }
          },
          editor: {
            navbar: {
              backToDashboard: "العودة للوحة القيادة",
              collapseSidebar: "طي القائمة الجانبية",
              expandSidebar: "توسيع القائمة الجانبية",
              editorAlpha: "مساحة العمل (الإصدار التجريبي)",
              draftingResume: "جاري صيانة مسودة الملف",
              liveSync: "المزامنة اللحظية مفعلة",
              saving: "جاري حفظ التغييرات...",
              saved: "تم الحفظ بأمان",
              save: "حفظ الآن",
              reorderSections: "إعادة ترتيب الأقسام",
              share: "مشاركة الرابط",
              exportDocx: "تصدير بصيغة Word",
              exportPdf: "تصدير بصيغة PDF",
              profileDetails: "تفاصيل الحساب المهني",
              billingPlan: "الاشتراك والفوترة",
              signOut: "خروج من الجلسة"
            },
            sidebar: {
              personal: "البيانات الأساسية",
              design: "الهوية البصرية",
              experience: "المسار المهني",
              education: "المؤهلات العلمية",
              skills: "الكفاءات والمهارات",
              projects: "المبادرات والمشاريع",
              languages: "اللغات المتقنة",
              certifications: "الشهادات والاعتمادات",
              awards: "الأوسمة والجوائز",
              volunteer: "المساهمات التطوعية",
              references: "المزكون والمراجع",
              custom: "أقسام مخصصة",
              sectionInProgress: "جاري بناء هذا القسم...",
              completeDetails: "يرجى ملء التفاصيل لضمان قوة ملفك المهني.",
              quickFind: "بحث سريع عن حقل..."
            },
            certifications: {
              title: "الشهادات",
              add: "إضافة شهادة",
              fields: {
                name: "اسم الشهادة",
                issuer: "الجهة المانحة",
                date: "تاريخ الإصدار",
                link: "رابط التحقق"
              }
            },
            awards: {
              title: "الجوائز والتقديرات",
              add: "إضافة جائزة",
              fields: {
                title: "عنوان الجائزة",
                issuer: "الجهة المانحة",
                date: "تاريخ الحصول عليها",
                description: "الوصف"
              }
            },
            volunteer: {
              title: "العمل التطوعي",
              add: "إضافة خبرة تطوعية",
              fields: {
                organization: "المنظمة",
                role: "الدور",
                startDate: "تاريخ البدء",
                endDate: "تاريخ الانتهاء",
                description: "الوصف"
              }
            },
            references: {
              title: "المراجع",
              add: "إضافة مرجع",
              fields: {
                name: "اسم المرجع",
                role: "المسمى الوظيفي / الدور",
                company: "الشركة",
                email: "البريد الإلكتروني",
                phone: "رقم الهاتف"
              }
            },
            custom: {
              title: "أقسام مخصصة",
              add: "إضافة قسم جديد",
              fields: {
                title: "عنوان القسم",
                content: "محتوى القسم"
              }
            },
            personal: {
              photo: {
                change: "تحديث الصورة",
                upload: "رفع صورة مهنية"
              },
              sections: {
                basic: "بيانات الهوية",
                contact: "قنوات التواصل",
                location: "الموقع الجغرافي",
                social: "التواجد الإلكتروني"
              },
              fields: {
                fullname: "الاسم الرباعي الكامل",
                jobTitle: "المسمى الوظيفي المستهدف",
                email: "البريد الإلكتروني المهني",
                phone: "رقم التواصل الشخصي",
                address: "محل الإقامة",
                city: "المدينة",
                country: "الدولة / البلد",
                nationality: "الجنسية",
                dob: "تاريخ الميلاد",
                gender: "الجنس / النوع",
                drivingLicense: "رخصة القيادة",
                militaryStatus: "الموقف التجنيدي",
                linkedin: "رابط لينكد إن",
                website: "الموقع الشخصي / المعرض",
                github: "حساب جيت هاب",
                twitter: "حساب X / تويتر"
              },
              placeholders: {
                fullname: "مثال: عبد الرحمن محمد العلوي",
                jobTitle: "مثال: كبير مهندسي البرمجيات",
                email: "name@domain.com",
                phone: "+966 XX XXX XXXX",
                address: "شارع التخصصي، الرياض",
                city: "الرياض",
                country: "المملكة العربية السعودية",
                nationality: "سعودي",
                dob: "15 يناير 1990",
                gender: "اختر النوع",
                drivingLicense: "مثال: رخصة قيادة عمومي",
                militaryStatus: "مثال: معفى نظاماً",
                linkedin: "linkedin.com/in/username",
                website: "www.portfolio.me",
                github: "github.com/username",
                twitter: "@username"
              },
              summary: {
                title: "نبذة مهنية تعريفية",
                improve: "تعزيز احترافي بالذكاء الاصطناعي",
                refining: "جاري الصياغة والتحسين...",
                chars: "حرف",
                recommendation: "المستحسن: ما بين 150 إلى 400 حرف",
                placeholder: "اكتب نبذة مهنية مقنعة تتراوح بين جملتين إلى أربع جمل...",
                alertEnterJobTitle: "يرجى تحديد مسمّاك الوظيفي أولاً لضمان دقة صياغة الذكاء الاصطناعي!",
                alertAiFailed: "تعذر تحليل البيانات بالذكاء الاصطناعي حالياً. يرجى المحاولة لاحقاً."
              }
            },
            experience: {
              title: "الخبرة العمليّة",
              add: "إضافة خبرة",
              current: "أعمل هنا حالياً",
              sections: {
                role: "تفاصيل الدور",
                location: "الموقع والنوع",
                time: "الفترة الزمنية"
              },
              fields: {
                jobTitle: "المسمى الوظيفي",
                company: "الشركة / المؤسسة",
                location: "الموقع",
                workType: "نوع العمل",
                startDate: "تاريخ البدء",
                endDate: "تاريخ الانتهاء",
                description: "الوصف / الإنجازات الرئيسية"
              },
              placeholders: {
                jobTitle: "مثلاً: مهندس برمجيات أول",
                company: "مثلاً: جوجل",
                location: "مثلاً: عن بعد / دبي",
                startDate: "شهر / سنة",
                endDate: "شهر / سنة",
                description: "صف مسؤولياتك وتأثيرك بالتفصيل..."
              },
              types: {
                select: "اختر النوع",
                fulltime: "دوام كامل",
                parttime: "دوام جزئي",
                contract: "عقد",
                freelance: "عمل حر",
                internship: "تدريب"
              },
              ai: {
                button: "تحسين الإنجازات بالذكاء الاصطناعي",
                generating: "جاري التوليد...",
                alertEnterJobTitle: "يرجى إدخال المسمى الوظيفي لهذا الدور أولاً!",
                alertFailed: "فشل إنشاء الذكاء الاصطناعي."
              }
            },
            education: {
              title: "التعليم",
              add: "إضافة تعليم",
              record: "سجل",
              sections: {
                academic: "تفاصيل الدراسة",
                location: "الموقع والنجاح",
                timeline: "الجدول الزمني"
              },
              fields: {
                institution: "المؤسسة / المدرسة",
                degree: "الدرجة / المؤهل",
                location: "الموقع",
                gpa: "المعدل / النتيجة",
                startDate: "تاريخ البدء",
                endDate: "تاريخ الانتهاء (أو المتوقع)"
              },
              placeholders: {
                institution: "مثلاً: جامعة الملك سعود",
                degree: "مثلاً: بكالوريوس علوم الحاسب",
                location: "مثلاً: الرياض، السعودية",
                gpa: "مثلاً: 4.5/5.0",
                startDate: "شهر / سنة",
                endDate: "شهر / سنة"
              }
            },
            skills: {
              title: "المهارات",
              add: "إضافة مهارة",
              placeholder: "أضف مهارة (مثلاً: ريأكت، إدارة المشاريع...)",
              noSkills: "لم يتم إضافة مهارات بعد",
              levels: {
                basic: "مبتدئ",
                intermediate: "متوسط",
                advanced: "متقدم",
                expert: "خبير"
              }
            },
            projects: {
              title: "المشاريع",
              add: "إضافة مشروع جديد",
              sections: {
                details: "تفاصيل المشروع"
              },
              fields: {
                title: "عنوان المشروع",
                link: "رابط المشروع / URL",
                description: "وصف المشروع"
              },
              placeholders: {
                title: "مثلاً: منصة تجارة إلكترونية",
                link: "مثلاً: https://github.com/...",
                description: "صف بإيجاز ما قمت ببنائه..."
              }
            },
            languages: {
              title: "اللغات",
              add: "إضافة لغة",
              placeholder: "اللغة (مثلاً: الإنجليزية)",
              levels: {
                select: "اختر المستوى",
                native: "اللغة الأم",
                fluent: "طلاقة",
                advanced: "متقدم",
                intermediate: "متوسط",
                basic: "مبتدئ"
              }
            }
          },
            explore: {
              title: "اكتشف آفاق التميز",
              description: "تصفح مكتبتنا المختارة من التصاميم التي صاغها خبراء التوظيف لمساعدتك في الحصول على وظيفة أحلامك.",
              search: "ابحث عن قوالب...",
              categories: {
                all: "جميع التصاميم",
                professional: "احترافي رسمي",
                creative: "إبداعي عصري",
                simple: "بسيط ومركز",
                academic: "أكاديمي متكامل",
                "tech-startup": { name: "رائد التقنية", desc: "جمالية عصرية ورشيقة" },
                "legal-eagle": { name: "المعيار القانوني", desc: "رسمي وموثوق" },
                "medical-core": { name: "النخبة الطبية", desc: "منظم ونقي" }
              }
            },
            features: {
              title: "مميزات صُممت لنجاحك",
              description: "أدوات متطورة تمنحك الأفضلية في سوق العمل التنافسي.",
              items: {
                ai: "تحسين المحتوى بالذكاء الاصطناعي",
                templates: "قوالب متوافقة مع أنظمة ATS",
                sharing: "مشاركة مهنية بلمسة واحدة",
                export: "تصدير PDF بجودة الطباعة"
              }
            },
            pricing: {
              title: "خطط اشتراك مرنة",
              description: "اختر المسار الذي يناسب طموحاتك المهنية.",
              plans: {
                free: "الباقة المجانية",
                pro: "الباقة الاحترافية",
                agency: "باقة المؤسسات"
              }
            },
            templates: {
              title: "مكتبة القوالب العالمية",
              description: "اختر من بين عشرات القوالب المصممة بدقة لتعكس هويتك المهنية بوضوح وأناقة ونجاح.",
              search: "البحث عن قوالب...",
              useTemplate: "استخدم هذا القالب",
              categories: {
                all: "جميع الأنماط",
                professional: "احترافي",
                creative: "إبداعي",
                simple: "بسيط",
                regional: "إقليمي"
              }
            },
            profile: {
              title: "إعدادات المنصة",
              subtitle: "أدِر هويتك المهنية وقم بتأمين حسابك بأعلى المعايير.",
              backToDashboard: "العودة للوحة القيادة",
              saveSuccess: "تم تحديث الإعدادات بنجاح",
              editProfile: "تطوير الملف الشخصي",
              googleLogin: "مزامنة جوجل",
              shareProfile: "مشاركة الملف المهني",
              linkCopied: "تم نسخ الرابط المهني!",
              totalResumes: "إجمالي السير الذاتية",
              profileViews: "زيارات الملف",
              appDownloads: "مرات التحميل",
              daysPremium: "أيام العضوية المميزة",
              appearance: "واجهة المستخدم",
              language: "تفضيلات اللغة",
              personalSettings: "الإعدادات الذاتية",
              personalDetails: "البيانات الشخصية",
              personalDetailsDesc: "أدِر اسمك، بريدك الإلكتروني، ودورك الوظيفي العام.",
              notifications: "التنبيهات والإشعارات",
              notificationsDesc: "خصص كيفية تلقي التحديثات والتنبيهات الهامة.",
              privacy: "الخصوصية والأمان",
              privacyDesc: "إدارة كلمات المرور وتفعيل المصادقة الثنائية.",
              billing: "الاشتراك والفوترة",
              billingDesc: "تابع تفاصيل اشتراكك واستعرض سجل الفواتير.",
              publicProfile: "الملف المهني العام",
              publicProfileDesc: "ملفك الحالي خاص. فقط من يملك الرابط يمكنه استعراض معرض أعمالك.",
              criticalActions: "إجراءات إدارية هامة",
              signOut: "تسجيل الخروج",
              signOutDesc: "إنهاء الجلسة الحالية والخروج بأمان.",
              deleteAccount: "حذف الحساب نهائياً",
              deleteAccountDesc: "سيتم حذف حسابك وكافة بياناتك بشكل غير قابل للاسترجاع.",
              tabs: {
                personal: "البيانات",
                notifications: "الإشعارات",
                security: "الأمان",
                billing: "الاشتراك"
              },
              personal: {
                identity: "مركز الهوية الرقمية",
                identityDesc: "بياناتك المهنية الأساسية وتواجدك الرقمي.",
                appearance: "مظهر الواجهة",
                appearanceDesc: "خصص التجربة البصرية لمنصة سيفيو.",
                theme: {
                  title: "الوضع الليلي",
                  desc: "التبديل بين الوضع الفاتح والداكن."
                },
                email: "البريد المهني الأساسي",
                phone: "رقم التواصل الشخصي",
                fullName: "الاسم رباعي بالكامل",
                update: "تحديث البيانات الشخصية",
                avatars: {
                  title: "اختر هويتك البصرية (Avatar)",
                  upload: "رفع صورة شخصية",
                  remove: "إزالة الصورة"
                }
              },
              notificationsList: {
                email: {
                  label: "إشعارات البريد الإلكتروني",
                  desc: "اشترك في النشرات البريدية، تحديثات الحساب، والعروض الحصرية."
                },
                tips: {
                  label: "نصائح النجاح المهني",
                  desc: "رؤى دورية حول كيفية رفع تقييم سيرتك الذاتية وتواجدك."
                },
                security: {
                  label: "تنبيهات الأمان",
                  desc: "إخطارات فورية عند تسجيل دخول جديد أو أي نشاط غير معتاد."
                }
              },
              security: {
                title: "درع الحماية والأمان",
                desc: "ضمان بقاء بياناتك وأعمالك محمية بخصوصية تامة.",
                twoFactor: {
                  title: "المصادقة الثنائية (2FA)",
                  desc: "إضافة طبقة حماية إضافية لحسابك المهني.",
                  off: "غير مفعلة"
                },
                sessions: {
                  title: "الجلسات النشطة",
                  desc: "أنت مسجل الدخول حالياً من هذا الجهاز.",
                  terminate: "إنهاء الجلسات من الأجهزة الأخرى"
                },
                alerts: {
                  deleteConfirm: "هل أنت متأكد تماماً من رغبتك في حذف الحساب؟ هذا الإجراء سيؤدي لفقدان كافة البيانات نهائياً.",
                  googleSuccess: "تمت مزامنة الحساب عبر جوجل بنجاح!",
                  googleFail: "تعذرت المزامنة، يرجى المحاولة مرة أخرى.",
                  googleError: "خطأ في الاتصال بجوجل"
                },
                twoFactor: {
                  active: "2FA مفعلة",
                  on: "المصادقة الثنائية نشطة الآن",
                  secure: "حساب مؤمن تماماً"
                }
              },
              billingDetails: {
                title: "بوابة العضوية",
                desc: "إدارة تفاصيل اشتراكك المهني والمزايا النشطة.",
                planTitle: "الباقة النشطة حالياً",
                monthly: "اشتراك شهري",
                manage: "إدارة الفواتير",
                membershipPro: "العضوية الاحترافية (PRO)",
                membershipFree: "حساب البدء المجاني",
                remainingDays: "الوصول المميز المتبقي: {{days}} يوم",
                upgradePrompt: "قم بالترقية لفتح آفاق غير محدودة",
                usage: {
                  title: "استهلاك الموارد",
                  resumes: "سير ذاتية منشأة",
                  ai: "استخدام طاقة الذكاء الاصطناعي"
                },
                hero: {
                  status: "حالة الاشتراك",
                  premiumTitle: "عالم سيفيو اللامحدود",
                  upgradeTitle: "ارتقِ إلى سيفيو برو",
                  premiumDesc: "تتمتع الآن بوصول كامل لكافة القوالب، ميزات الذكاء الاصطناعي، وتحميل ملفات PDF عالية الجودة. اشتراكك نشط وبحالة ممتازة.",
                  upgradeDesc: "احصل على عدد لا نهائي من السير الذاتية، قوالب حصرية، ومساعدة ذكية في الكتابة. الخيار الأمثل للمحترفين الطموحين.",
                  remainingPeriod: "الفترة المتبقية",
                  accessSuffix: "من الخدمات المتميزة",
                  manageBtn: "تعديل تفاصيل الاشتراك",
                  viewDetailsBtn: "استعراض الخطط والأسعار"
                }
              }
            },
          coverLetters: {
            title: "رسائل التغطية",
            subtitle: "قصص إنجازاتك الشخصية بصيغة سردية.",
            createNew: "إضافة رسالة جديدة",
            pickTemplate: "اختر أسلوب الكتابة",
            startWriting: "بدء صياغة القصة",
            lastEdited: "آخر تعديل",
            empty: "لم يتم العثور على رسائل. ابدأ بصياغة تحفتك المهنية الأولى.",
            cancel: "إلغاء الأمر",
            writeSuccess: "بداية ملهمة! لنقم الآن بتحسين المحتوى.",
            professional: "احترافية رسمية",
            myLetters: "أرشيف رسائلي",
            searchPlaceholder: "بحث بالعنوان أو اسم الشركة...",
            untitledLetter: "رسالة جديدة",
            editLetter: "تعديل محتوى الرسالة",
            noResults: "لم يتم العثور على نتائج مطابقة",
            noLettersTitle: "عزز فرصك في القبول",
            noLettersSubtitle: "لم تبدأ بعد في صياغة خطابات التغطية. ابدأ الآن بلمسة احترافية.",
            getStarted: "أنشئ خطابك الأول",
            tryDifferentSearch: "يرجى تعديل نص البحث للمحاولة مرة أخرى."
          },
          letterEditor: {
            saveDraft: "حفظ المسودة",
            saving: "جاري المزامنة والحفظ...",
            exporting: "جاري تصدير الملف...",
            word: "وورد (Word)",
            pdf: "بي دي إف (PDF)",
            recipientInfo: "بيانات جهة الاستلام",
            companyLabel: "اسم الشركة / المؤسسة",
            companyPlaceholder: "مثال: شركة سيفيو العالمية",
            contactLabel: "اسم المسؤول (إن وُجد)",
            contactPlaceholder: "مثال: أ/ خالد العلي",
            jobLabel: "الدور الوظيفي المستهدف",
            jobPlaceholder: "مثال: مدير تطوير أعمال",
            at: "في",
            subject: "بشأن: طلب انضمام لوظيفة",
            sincerely: "وتقبلوا منا فائق التقدير والاحترام،",
            contentTitle: "سرد القصة والمحتوى",
            aiAssist: "صياغة ذكية بالذكاء الاصطناعي",
            bodyLabel: "متن خطاب التغطية",
            bodyPlaceholder: "ابدأ في كتابة تفاصيل رسالتك المهنية...",
            proTip: "نصيحة الخبراء: سلط الضوء على إنجازاتك التي تلامس متطلبات الوظيفة!",
            alertEnterDetails: "يرجى تحديد الشركة والمسمى الوظيفي أولاً لضمان دقة الصياغة!",
            generating: "جاري الابتكار والصياغة...",
            livePreview: "معاينة فورية",
            to: "إليه:",
            re: "الموضوع:",
            senderTitle: "مقدم الطلب"
          },
          privacy: {
            title: "حماية الخصوصية الرقمية",
            subtitle: "نحن نضع خصوصية بيانتك المهنية في مقدمة أولوياتنا الاستراتيجية.",
            lastUpdated: "آخر تحديث: مارس 2026",
            sections: [
              { title: "1. جمع البيانات", content: "نحن نجمع فقط المعلومات الجوهرية اللازمة لبناء هويتك المهنية، بما في ذلك بيانات الاتصال، والمسار الوظيفي، والمؤهلات العلمية، لغرض وحيد وهو صياغة سيرتك الذاتية." },
              { title: "2. سيادة البيانات", content: "تحتفظ بملكية بياناتك بنسبة 100%. سيفيو لا تقوم ببيع أو تأجير أو توزيع معلوماتك الشخصية لأي جهات توظيف خارجية دون إذن صريح منك." },
              { title: "3. أمن المعلومات", content: "يتم حماية بياناتك الحساسة عبر بروتوكولات تشفير عالمية. تم تصميم محرك الذكاء الاصطناعي لدينا لضمان سرية مسوداتك وأعمالك." }
            ]
          },
          terms: {
            title: "شروط الاستخدام المهني",
            subtitle: "من خلال تفعيل حسابك في سيفيو، فإنك توافق على هذه البروتوكولات الاحترافية.",
            lastUpdated: "آخر تحديث: مارس 2026",
            sections: [
              { title: "1. الاستخدام المصرح به", content: "يتعين على المستخدمين تقديم معلومات مهنية دقيقة وصادقة. يُحظر استخدام المنصة لإنتاج وثائق مضللة أو استخدام أدوات الجمع الآلي للبيانات." },
              { title: "2. مدارات الاشتراك", content: "يتم تحديد الوصول للمميزات النخبوية بناءً على باقة الاشتراك المختارة. الرسوم المدفوعة غير قابلة للاسترداد بمجرد تفعيل الفترة المميزة." },
              { title: "3. الملكية الفكرية", content: "بينما تملك أنت محتوى سيرتك الذاتية، تظل أطر التصميم وخوارزميات الذكاء الاصطناعي ملكية فكرية خاصة لشركة سيفيو العالمية." }
            ]
          },
          subscription: {
            title: "الاشتراك",
            planSuffix: "خطة",
            free: "مجانية",
            securedStatus: "حالة مؤمنة",
            activePremiumTitle: "اشتراكك المميز مفعل الآن",
            unlockProTitle: "أطلق العنان لقوة سيفيو برو",
            activePremiumDesc: "شكرًا لكونك عضوًا مميزًا. لديك وصول كامل إلى جميع القوالب الاحترافية ومساعدي الكتابة بالذكاء الاصطناعي وتصدير ملفات PDF عالية الدقة.",
            unlockProDesc: "انتقل بمسيرتك المهنية إلى المستوى التالي مع سير ذاتية غير محدودة وقوالب مميزة وميزات ذكاء اصطناعي متقدمة.",
            features: {
              unlimitedCvs: "سير ذاتية احترافية غير محدودة",
              aiContent: "إنشاء محتوى متقدم بالذكاء الاصطناعي",
              pdfExport: "تصدير PDF عالي الدقة",
              prioritySupport: "دعم فني ذو أولوية"
            },
            remainingPeriod: "الفترة المتبقية",
            daysLeft: "أيام متبقية من المميز",
            daysSuffix: "يوم",
            renewPlan: "تجديد / تمديد الخطة",
            startJourney: "ابدأ رحلتك",
            upgradePromo: "احصل على 7 أيام من الوصول المميز مع أي خطة احترافية تبدأ اليوم.",
            upgradeNow: "ترقية الآن",
            usage: {
              title: "استخدام الحساب",
              activeResumes: "السير الذاتية النشطة",
              aiAssistancy: "مساعدة الذكاء الاصطناعي",
              requests: "طلبات",
              profileAccess: "الوصول للملف الشخصي",
              views: "مشاهدات",
              usageNote: "يتم إعادة تعيين استخدامك في كل دورة فوترة. يتمتع المستخدمون المميزون بحدود معدل مريحة لميزات الذكاء الاصطناعي."
            },
            billing: {
              title: "سجل الفواتير",
              downloadAll: "تحميل الكل",
              transactionId: "رقم المعاملة",
              date: "التاريخ",
              amount: "المبلغ",
              status: "الحالة",
              noTransactions: "لم يتم العثور على معاملات أخيرة",
              activeMethod: "طريقة الدفع النشطة",
              managedByProvider: "تدار عبر مزود الدفع",
              viewPlans: "عرض الخطط التفصيلية"
            },
            help: {
              title: "هل لديك أسئلة حول خطتك؟",
              desc: "فريق الدعم لدينا هنا لمساعدتك في الفواتير أو الترقيات أو أي مشكلات فنية. بصفتك مستخدمًا {{status}}، لديك وصول إلى الدعم {{priority}}.",
              premium: "مميز",
              standard: "عادي",
              priority: "ذو الأولوية",
              normal: "العادي"
            }
          }
        }
      },
      fr: {
        translation: {
          common: {
            getStarted: "Commencer",
            signIn: "Se Connecter",
            features: "Fonctionnalités",
            pricing: "Tarification",
            explore: "Explorer",
            privacy: "Politique de Confidentialité",
            terms: "Conditions d'Utilisation",
            footer: {
              tagline: "Redéfinir l'identité professionnelle avec une IA avancée et un design de classe mondiale.",
              product: "Produit",
              company: "Compagnie",
              language: "Langue",
              rights: "© 2026 Civio Global. Tous droits réservés."
            }
          },
          home: {
            heroTitle: "CRÉEZ VOTRE",
            heroTitleAccent: "SENSATIONNELLE",
            heroTitleSub: "CARRIÈRE.",
            heroDesc: "Le créateur de CV IA de nouvelle génération qui vous aide à décrocher le job de vos rêves avec des designs premium optimisés pour l'ATS.",
            revolution: "L'avenir des CV",
            startDesigning: "Commencer Concevoir",
            viewDemo: "Voir la démo",
            editorInterface: "Interface de l'éditeur",
            atsScore: "Score ATS",
            futureForce: "Approuvé par la main-d'œuvre du futur chez",
            engineered: "Conçu pour des",
            results: "Résultats",
            detailDesc: "Nous avons affiné chaque pixel et chaque interaction de manière obsessionnelle pour garantir que votre première impression soit tout sauf extraordinaire.",
            features: {
              typography: {
                title: "Typographie Premium",
                desc: "Associations de polices curatées conçues pour une lisibilité maximale et un impact professionnel."
              },
              ai: {
                title: "Optimisation de l'IA",
                desc: "Suggestions intelligentes et amélioration du contenu pour battre les bots et impressionner les humains."
              },
              standards: {
                title: "Normes Globales",
                desc: "Modèles basés sur les normes de recrutement de pointe et les tendances de design modernes."
              }
            },
            pricing: {
              title: "Choisissez votre",
              subtitle: "Niveau de succès",
              mostPopular: "Le plus populaire",
              perMonth: "/mois",
              starter: {
                plan: "Starter",
                features: ["1 CV optimisé par l'IA", "Modèles essentiels", "Partage de lien public", "Exportation PDF de base"]
              },
              pro: {
                plan: "Professionnel",
                features: ["CV illimités", "Tous les modèles premium", "Support IA prioritaire", "Personnalisation avancée", "Exportations sans marque blanche"]
              },
              agency: {
                plan: "Agence",
                features: ["Tableau de bord multi-utilisateurs", "Kits de marque personnalisés", "Exportation de contenu en masse", "Gestionnaire dédié", "Collaboration d'équipe"]
              }
            }
          },
          dashboard: {
            title: "Mes CV",
            totalResumes: "Total des CV",
            profileStrength: "Force du profil",
            viewsThisWeek: "Vues cette semaine",
            createNew: "Nouveau CV",
            pickDesign: "Choisir un design",
            created: "Créé",
            lastModification: "Dernière modification",
            currentStatus: "Statut",
            draft: "Brouillon",
            ready: "Prêt",
            published: "Publié",
            launchEditor: "Ouvrir l'éditeur",
            chooseTemplate: "Choisir un modèle",
            selectDesignDesc: "Sélectionnez un style pour commencer.",
            cancel: "Annuler",
            startCreating: "Commencer",
            rename: "Renommer",
            delete: "Supprimer",
            deleteConfirm: "Supprimer ce CV ?",
            justNow: "À l'instant",
            minsAgo: "m",
            hoursAgo: "h",
            daysAgo: "j",
            templates: {
              modern: "Modern Pro",
              modernDesc: "Épuré & Professionnel",
              arabicPro: "Arabic Pro",
              arabicProDesc: "Élégant RTL",
              executive: "Executive",
              executiveDesc: "Standard Corporate",
              minimal: "Minimaliste",
              minimalDesc: "Simple & Propre",
              creative: "Créatif",
              creativeDesc: "Design Créatif",
              academic: "Académique",
              academicDesc: "Style Académique Complet",
              sectionInProgress: "Section building in progress..."
            }
          },
          auth: {
            login: {
              title: "Bon retour",
              subtitle: "ou",
              signupLink: "Créer un compte gratuit",
              emailLabel: "Adresse e-mail",
              passwordLabel: "Mot de passe",
              forgotPassword: "Mot de passe oublié ?",
              rememberMe: "Se souvenir de moi",
              submit: "Se connecter",
              orContinueWith: "Ou continuer avec"
            },
            signup: {
              title: "Rejoignez l'élite",
              subtitle: "Vous avez déjà un compte ?",
              loginLink: "Connectez-vous ici",
              nameLabel: "Nom complet",
              emailLabel: "Adresse e-mail",
              passwordLabel: "Mot de passe",
              confirmPasswordLabel: "Confirmer le mot de passe",
              passwordTip: "Au moins 8 caractères",
              termsText: "J'accepte les",
              termsLink: "Conditions",
              and: "et la",
              privacyLink: "Politique de confidentialité",
              submit: "Créer un compte",
              orContinueWith: "Ou continuer avec",
              footerTip: "En vous inscrivant, vous accédez à tous les modèles et fonctionnalités gratuits.",
              googleError: "Échec de la connexion Google. Réessayez.",
              passwordMismatch: "Les mots de passe ne correspondent pas"
            }
          },
          editor: {
            navbar: {
              backToDashboard: "Retour au tableau de bord",
              collapseSidebar: "Réduire la barre latérale",
              expandSidebar: "Agrandir la barre latérale",
              editorAlpha: "Éditeur Alpha",
              draftingResume: "Rédaction du CV",
              liveSync: "Synchronisation en direct active",
              saving: "Enregistrement...",
              saved: "Enregistré",
              save: "Enregistrer",
              share: "Partager",
              exportDocx: "Exporter DOCX",
              exportPdf: "Exporter PDF",
              profileDetails: "Détails du profil",
              billingPlan: "Facturation et Plan",
              signOut: "Se déconnecter"
            },
            sidebar: {
              personal: "Personnel",
              design: "Design",
              experience: "Expérience",
              education: "Éducation",
              skills: "Compétences",
              projects: "Projets",
              languages: "Langues",
              certifications: "Certifications",
              awards: "Prix",
              volunteer: "Bénévolat",
              references: "Références",
              custom: "Sections personnalisées",
              sectionInProgress: "Construction de la section en cours...",
              completeDetails: "Complétez vos coordonnées pour élaborer un CV de haut niveau.",
              quickFind: "Champ de recherche rapide..."
            },
            certifications: {
              title: "Certifications",
              add: "Ajouter une certification",
              fields: {
                name: "Nom de la certification",
                issuer: "Organisme émetteur",
                date: "Date d'émission",
                link: "Lien de vérification"
              }
            },
            awards: {
              title: "Prix et distinctions",
              add: "Ajouter un prix",
              fields: {
                title: "Titre du prix",
                issuer: "Émetteur",
                date: "Date de réception",
                description: "Description"
              }
            },
            volunteer: {
              title: "Bénévolat",
              add: "Ajouter une expérience de bénévolat",
              fields: {
                organization: "Organisation",
                role: "Rôle",
                startDate: "Date de début",
                endDate: "Date de fin",
                description: "Description"
              }
            },
            references: {
              title: "Références",
              add: "Ajouter une référence",
              fields: {
                name: "Nom de la référence",
                role: "Titre / Rôle",
                company: "Entreprise",
                email: "Email",
                phone: "Téléphone"
              }
            },
            custom: {
              title: "Sections personnalisées",
              add: "Ajouter une nouvelle section",
              fields: {
                title: "Titre de la section",
                content: "Contenu de la section"
              }
            },
            personal: {
              photo: {
                change: "Changer la photo",
                upload: "Télécharger une photo"
              },
              sections: {
                basic: "Identité de base",
                contact: "Canaux de contact",
                location: "Emplacement et identité",
                social: "Profils sociaux"
              },
              fields: {
                fullname: "Nom complet",
                jobTitle: "Titre professionnel",
                email: "Adresse e-mail",
                phone: "Numéro de téléphone",
                address: "Adresse",
                city: "Ville",
                country: "Pays",
                nationality: "Nationalité",
                dob: "Date de naissance",
                gender: "Genre",
                drivingLicense: "Permis de conduire",
                militaryStatus: "Statut militaire",
                linkedin: "LinkedIn",
                website: "Portfolio",
                github: "GitHub",
                twitter: "Twitter / X"
              },
              placeholders: {
                fullname: "p. ex. Jean Dupont",
                jobTitle: "p. ex. Ingénieur Logiciel Senior",
                email: "jean@example.com",
                phone: "+33 1 00 00 00 00",
                address: "p. ex. 123 Rue de Rivoli",
                city: "Paris",
                country: "France",
                nationality: "Française",
                dob: "15 Jan 1995",
                gender: "Homme / Femme",
                drivingLicense: "p. ex. Permis B",
                militaryStatus: "p. ex. Effectué / Exempté",
                linkedin: "linkedin.com/in/...",
                website: "monportfolio.fr",
                github: "github.com/...",
                twitter: "@nomdutilisateur"
              },
              summary: {
                title: "Résumé professionnel",
                improve: "Améliorer par l'IA",
                refining: "Affinement...",
                chars: "caractères",
                recommendation: "Recommandé : 150-400 caractères",
                placeholder: "Un résumé professionnel convaincant de 2 à 4 phrases...",
                alertEnterJobTitle: "Veuillez d'abord saisir un titre de poste pour que l'IA connaisse votre profession !",
                alertAiFailed: "La génération par l'IA a échoué. Consultez la console pour plus de détails."
              }
            },
            experience: {
              title: "Expérience",
              add: "Ajouter une expérience",
              current: "Je travaille actuellement ici",
              sections: {
                role: "Identité du rôle",
                location: "Emplacement et type",
                time: "Période"
              },
              fields: {
                jobTitle: "Titre du poste",
                company: "Entreprise / Organisation",
                location: "Emplacement",
                workType: "Type de travail",
                startDate: "Date de début",
                endDate: "Date de fin",
                description: "Description / Principales réalisations"
              },
              placeholders: {
                jobTitle: "p. ex. Ingénieur Logiciel Senior",
                company: "p. ex. Google, Inc.",
                location: "p. ex. Télétravail / Paris",
                startDate: "MM / AAAA",
                endDate: "MM / AAAA",
                description: "Détaillez vos responsabilités et votre impact..."
              },
              types: {
                select: "Sélectionner le type",
                fulltime: "Temps plein",
                parttime: "Temps partiel",
                contract: "Contrat",
                freelance: "Freelance",
                internship: "Stage"
              },
              ai: {
                button: "Améliorer les réalisations par l'IA",
                generating: "Génération...",
                alertEnterJobTitle: "Veuillez d'abord saisir un titre de poste pour ce rôle !",
                alertFailed: "La génération par l'IA a échoué."
              }
            },
            education: {
              title: "Éducation",
              add: "Ajouter une formation",
              record: "Enregistrement",
              sections: {
                academic: "Identité académique",
                location: "Localisation et réussite",
                timeline: "Chronologie"
              },
              fields: {
                institution: "Institution / École",
                degree: "Diplôme / Qualification",
                location: "Emplacement",
                gpa: "Moyenne / Résultat",
                startDate: "Date de début",
                endDate: "Date de fin (ou prévue)"
              },
              placeholders: {
                institution: "p. ex. Université de la Sorbonne",
                degree: "p. ex. Master en Informatique",
                location: "p. ex. Paris, France",
                gpa: "p. ex. 16/20",
                startDate: "MM / AAAA",
                endDate: "MM / AAAA"
              }
            },
            skills: {
              title: "Compétences",
              add: "Ajouter une compétence",
              placeholder: "Ajouter une compétence (ex: React, Gestion de projet...)",
              noSkills: "Aucune compétence ajoutée pour le moment",
              levels: {
                basic: "Débutant",
                intermediate: "Intermédiaire",
                advanced: "Avancé",
                expert: "Expert"
              }
            },
            projects: {
              title: "Projets",
              add: "Ajouter un nouveau projet",
              sections: {
                details: "Détails du projet"
              },
              fields: {
                title: "Titre du projet",
                link: "Lien du projet / URL",
                description: "Description du projet"
              },
              placeholders: {
                title: "par ex. Plateforme de commerce électronique",
                link: "par ex. https://github.com/...",
                description: "Décrivez brièvement ce que vous avez construit..."
              }
            },
            languages: {
              title: "Langues",
              add: "Ajouter une langue",
              placeholder: "Langue (ex : Anglais)",
              levels: {
                select: "Choisir le niveau",
                native: "Langue maternelle",
                fluent: "Courant",
                advanced: "Avancé",
                intermediate: "Intermédiaire",
                basic: "Débutant"
              }
            }
          },
          explore: {
            heroTitle: "EXPLOREZ NOTRE",
            heroTitleAccent: "ÉCOSYSTÈME DESIGN",
            heroDesc: "Découvrez des modèles haute performance et des services d'accélération de carrière conçus pour le professionnel moderne.",
            searchPlaceholder: "Rechercher des modèles ou services...",
            tabs: {
              templates: "Modèles",
              services: "Services"
            },
            getStarted: "Commencer",
            templates: {
              modern: { name: "Modern Pro", desc: "Design Épuré & Professionnel" },
              executive: { name: "Executive Corporate", desc: "Style Standard de Haut Niveau" },
              creative: { name: "Creative Vision", desc: "Grille Audacieuse & Impactante" },
              "arabic-pro": { name: "Arabic Pro", desc: "Élégant & Optimisé RTL" },
              minimal: { name: "Minimalist Clean", desc: "Simple & Efficace" },
              academic: { name: "Academic Scholar", desc: "Focus Détails Complets" }
            },
            services: [
              { title: "Génération de contenu IA", desc: "Des descriptions parfaites en quelques secondes." },
              { title: "Optimisation ATS", desc: "Passez chaque filtrage automatisé." },
              { title: "Révision de CV", desc: "Avis d'experts sur votre parcours." }
            ]
          },
          features: {
            heroTag: "L'Innovation d'abord",
            heroTitle: "CONÇU POUR LA",
            heroTitleAccent: "PERFECTION.",
            heroDesc: "Nous avons combiné une IA avancée avec un design de classe mondiale pour garantir que votre histoire professionnelle se démarque.",
            item1: { title: "Intelligence IA", desc: "Des suggestions contextuelles qui affinent votre récit professionnel et soulignent vos plus grandes victoires." },
            item2: { title: "Sécurité Globale", desc: "Vos données sont cryptées et protégées par des protocoles de sécurité de pointe. Vous possédez vos données à 100%." },
            item3: { title: "Design Premium", desc: "Des mises en page parfaites conçues par des experts pour passer les bots ATS et impressionner les recruteurs." },
            item4: { title: "Multi-langue", desc: "Support complet pour le RTL et les normes internationales. Construisez votre carrière mondiale sans limites." },
            realtime: {
              title: "PRÉCISION",
              accent: "EN DIRECT.",
              item1: { t: "Layouts Adaptatifs", d: "Votre contenu s'adapte instantanément sur tous les modèles sans se casser." },
              item2: { t: "Sync en Direct", d: "Chaque caractère tapé est sauvegardé et synchronisé sur tous vos appareils en temps réel." },
              item3: { t: "Aperçu Interactif", d: "Voyez exactement à quoi ressemble votre CV sur papier pendant que vous le construisez." }
            },
            optimizeScore: "Optimisation du score...",
            cta: {
              title: "Prêt à révolutionner votre carrière ?",
              button: "Initialiser le succès"
            }
          },
          pricing: {
            heroTag: "Potentiel Illimité",
            heroTitle: "CHOISISSEZ VOTRE",
            heroTitleAccent: "ORBITE.",
            heroDesc: "Des plans flexibles conçus pour évoluer avec vos ambitions professionnelles. Du premier emploi au poste de direction.",
            starter: { title: "Starter", subtitle: "Pour viser les étoiles" },
            pro: { title: "Professionnel", subtitle: "Pour maîtriser la galaxie" },
            agency: { title: "Agence", subtitle: "Pour une dominance universelle" },
            faqTitle: "Questions Fréquemment Posées",
            faq1Q: "Puis-je annuler à tout moment ?",
            faq1A: "Oui, vous pouvez annuler ou rétrograder votre abonnement à tout moment depuis vos paramètres de facturation.",
            faq2A: "Notre plan Agence inclut des kits de marque personnalisés et des options avancées de personnalisation PDF."
          },
          templates: {
            title: "Bibliothèque de Modèles",
            designLibrary: "Bibliothèque de Design",
            subtitle: "Trouvez votre mise en page dynamique idéale.",
            perfect: "idéale",
            description: "Une collection curatée de modèles de CV haute performance conçus pour la clarté, le style et le succès.",
            search: "Rechercher des modèles...",
            useTemplate: "Utiliser le modèle",
            categories: {
              all: "Tous les Styles",
              professional: "Professionnel",
              creative: "Créatif",
              simple: "Minimaliste",
              regional: "Régional"
            }
          },
          profile: {
            title: "Paramètres",
            subtitle: "Gérez votre identité professionnelle et la sécurité de votre compte.",
            backToDashboard: "Retour au tableau de bord",
            saveSuccess: "Paramètres enregistrés avec succès",
            tabs: {
              personal: "Infos Personnelles",
              notifications: "Notifications",
              security: "Sécurité",
              billing: "Succès & Facturation"
            },
            personal: {
              identity: "Centre d'Identité",
              identityDesc: "Vos détails professionnels de base et votre présence numérique.",
              appearance: "Apparence de l'Interface",
              appearanceDesc: "Personnalisez l'apparence de Civio pour vous.",
              theme: {
                title: "Mode Sombre",
                desc: "Basculez entre les thèmes clair et sombre."
              },
              email: "E-mail Principal",
              phone: "Téléphone de Contact",
              fullName: "Nom Complet",
              update: "Mettre à jour l'Identité",
              avatars: {
                title: "Choisir un Avatar",
                upload: "Télécharger une Photo",
                remove: "Supprimer la Photo"
              }
            },
            security: {
              title: "Bouclier de Sécurité",
              desc: "Assurez-vous que vos données restent protégées et privées.",
              twoFactor: {
                title: "Protection 2FA",
                desc: "Ajoutez une couche de sécurité supplémentaire à votre compte.",
                off: "Inactif"
              },
              sessions: {
                title: "Sessions Actives",
                desc: "Vous êtes actuellement connecté sur cet appareil.",
                terminate: "Déconnecter les autres sessions"
              }
            },
            billing: {
              title: "Accès Orbital",
              desc: "Gérez votre abonnement professionnel et vos fonctionnalités.",
              planTitle: "Orbite Actuelle",
              monthly: "Mensuel",
              manage: "Gérer la Facturation",
              usage: {
                title: "Ressources & Énergie",
                resumes: "CV Construits",
                ai: "Utilisation de l'IA"
              }
            }
          },
          coverLetters: {
            title: "Lettres de Motivation",
            subtitle: "Vos histoires personnelles de succès.",
            createNew: "Créer une Lettre",
            pickTemplate: "Sélectionner un style de base",
            startWriting: "Initialiser l'histoire",
            lastEdited: "Dernière modification",
            empty: "Aucune histoire trouvée. Commencez votre premier chef-d'œuvre.",
            cancel: "Annuler",
            writeSuccess: "Bon début ! Maintenant, affinez votre histoire."
          },
          letterEditor: {
            saveDraft: "Enregistrer le brouillon",
            saving: "Enregistrement...",
            exporting: "Exportation...",
            word: "Word",
            pdf: "PDF",
            recipientInfo: "Informations sur le destinataire",
            companyLabel: "Nom de l'entreprise",
            companyPlaceholder: "p. ex. Google Cloud",
            contactLabel: "Nom du contact",
            contactPlaceholder: "p. ex. Jean Dupont",
            jobLabel: "Rôle du poste",
            jobPlaceholder: "p. ex. Chef de Produit",
            at: "chez",
            subject: "Objet : Candidature pour le poste de",
            sincerely: "Cordialement,",
            contentTitle: "Contenu & Histoire",
            aiAssist: "Assist IA",
            bodyLabel: "Le corps de votre lettre",
            bodyPlaceholder: "Écrivez votre histoire persuasive ici...",
            proTip: "CONSEIL : Concentrez-vous sur ce que vous pouvez apporter à l'entreprise, pas seulement sur ce qu'elle peut vous donner.",
            livePreview: "Aperçu en direct"
          },
          privacy: {
            title: "Gouvernance de la Confidentialité",
            lastUpdated: "Dernière Époque : Mars 2026",
            intro: "NOUS VALORISONS LA CONFIDENTIALITÉ DE VOS DONNÉES AVANT TOUT.",
            s1: { title: "1. Acquisition de Données", text: "Nous ne collectons que les données nécessaires pour vous offrir une expérience de création de CV de classe mondiale." },
            s2: { title: "2. Souveraineté", text: "Vous conservez 100% de la propriété de vos données professionnelles. Nous ne vendons pas vos informations à des tiers." }
          },
          terms: {
            title: "Conditions d'Engagement",
            lastUpdated: "Dernière Époque : Mars 2026",
            intro: "EN INITIALISANT CIVIO, VOUS ACCEPTEZ CES PROTOCOLES.",
            s1: { title: "1. Usage Équitable", text: "Les utilisateurs sont censés fournir des informations professionnelles précises et respecter la propriété intellectuelle." },
            s2: { title: "2. Limites du Service", text: "Le niveau d'accès est déterminé par votre orbite d'abonnement choisie." }
          }
        }
      }
    }
  });

export const syncTranslations = (map) => {
  if (!map) return;
  Object.keys(map).forEach(lng => {
    i18n.addResourceBundle(lng, 'translation', map[lng], true, true);
  });
};

export default i18n;
