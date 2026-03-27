import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx';
import { saveAs } from 'file-saver';

// Helper to remove html tags if any exist in the description fields
const stripHtml = (html) => {
    if (!html) return '';
    const temp = document.createElement('div');
    temp.innerHTML = html;
    return temp.textContent || temp.innerText || '';
};

export const generateResumeDocx = async (resume) => {
    const {
        fullname, job_title, email, phone, city, country, linkedin, github, website, 
        summary, experiences = [], education = [], skills = [], projects = []
    } = resume;

    // Build contact info string
    const contacts = [
        email, phone, 
        (city || country) ? `${city ? city + ', ' : ''}${country || ''}` : '',
        linkedin, github, website
    ].filter(Boolean).join(' | ');

    // Contact paragraph
    const contactParagraphs = [
        new Paragraph({
            text: fullname || 'Your Name',
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 }
        }),
        new Paragraph({
            text: job_title || 'Professional Title',
            heading: HeadingLevel.HEADING_2,
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 }
        }),
        new Paragraph({
            text: contacts,
            alignment: AlignmentType.CENTER,
            spacing: { after: 300 }
        })
    ];

    // Summary section
    const summarySections = [];
    if (summary) {
        summarySections.push(
            new Paragraph({
                text: 'SUMMARY',
                heading: HeadingLevel.HEADING_3,
                spacing: { before: 200, after: 100 },
                border: { bottom: { color: 'auto', space: 1, value: 'single', size: 6 } }
            }),
            new Paragraph({
                text: stripHtml(summary),
                spacing: { after: 200 }
            })
        );
    }

    // Experience section
    const expSections = [];
    if (experiences.length > 0) {
        expSections.push(
            new Paragraph({
                text: 'PROFESSIONAL EXPERIENCE',
                heading: HeadingLevel.HEADING_3,
                spacing: { before: 200, after: 100 },
                border: { bottom: { color: 'auto', space: 1, value: 'single', size: 6 } }
            })
        );
        experiences.forEach(exp => {
            expSections.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: exp.jobtitle || 'Job Title', bold: true }),
                        new TextRun({ text: ` | ${exp.company || 'Company'}`, italics: true }),
                    ],
                    spacing: { before: 100 }
                }),
                new Paragraph({
                    text: `${exp.start_date || 'Start'} - ${exp.current ? 'Present' : (exp.end_date || 'End')} | ${exp.location || 'Location'}`,
                    spacing: { after: 50 }
                }),
                new Paragraph({
                    text: stripHtml(exp.description),
                    spacing: { after: 150 }
                })
            );
        });
    }

    // Education section
    const eduSections = [];
    if (education.length > 0) {
        eduSections.push(
            new Paragraph({
                text: 'EDUCATION',
                heading: HeadingLevel.HEADING_3,
                spacing: { before: 200, after: 100 },
                border: { bottom: { color: 'auto', space: 1, value: 'single', size: 6 } }
            })
        );
        education.forEach(edu => {
            eduSections.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: edu.degree || 'Degree', bold: true }),
                        new TextRun({ text: ` | ${edu.institution || 'Institution'}`, italics: true }),
                    ],
                    spacing: { before: 100 }
                }),
                new Paragraph({
                    text: `${edu.start_date || 'Start'} - ${edu.end_date || 'End'} | ${edu.location || 'Location'}` + (edu.gpa ? ` | GPA: ${edu.gpa}` : ''),
                    spacing: { after: 50 }
                }),
                new Paragraph({
                    text: stripHtml(edu.description),
                    spacing: { after: 150 }
                })
            );
        });
    }

    // Skills section
    const skillSections = [];
    if (skills.length > 0) {
        skillSections.push(
            new Paragraph({
                text: 'SKILLS',
                heading: HeadingLevel.HEADING_3,
                spacing: { before: 200, after: 100 },
                border: { bottom: { color: 'auto', space: 1, value: 'single', size: 6 } }
            })
        );
        const skillString = skills.map(s => s.name).join(', ');
        skillSections.push(
            new Paragraph({
                text: skillString,
                spacing: { after: 200 }
            })
        );
    }

    const doc = new Document({
        sections: [{
            properties: {},
            children: [
                ...contactParagraphs,
                ...summarySections,
                ...expSections,
                ...eduSections,
                ...skillSections
            ]
        }]
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `${fullname?.replace(/\s+/g, '_') || 'My'}_CV.docx`);
};
