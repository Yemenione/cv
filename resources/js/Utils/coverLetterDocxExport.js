import { Document, Packer, Paragraph, TextRun, AlignmentType } from 'docx';
import { saveAs } from 'file-saver';

export const generateCoverLetterDocx = async (letter, user) => {
    const doc = new Document({
        sections: [{
            properties: {},
            children: [
                new Paragraph({
                    text: user?.fullname || user?.name || 'Your Name',
                    alignment: AlignmentType.LEFT,
                    spacing: { after: 100 }
                }),
                new Paragraph({
                    text: `${user?.email || 'email@example.com'} | ${user?.phone || ''}`,
                    alignment: AlignmentType.LEFT,
                    spacing: { after: 400 }
                }),
                new Paragraph({
                    text: letter.updated_at ? new Date(letter.updated_at).toLocaleDateString() : new Date().toLocaleDateString(),
                    alignment: AlignmentType.LEFT,
                    spacing: { after: 400 }
                }),
                new Paragraph({
                    text: `${letter.recipient_name || 'Hiring Manager'}`,
                    alignment: AlignmentType.LEFT
                }),
                new Paragraph({
                    text: `${letter.job_title ? letter.job_title + ' - ' : ''}${letter.company_name || 'Company'}`,
                    alignment: AlignmentType.LEFT,
                    spacing: { after: 400 }
                }),
                new Paragraph({
                    text: `Re: Application for ${letter.job_title || 'the position'}`,
                    bold: true,
                    alignment: AlignmentType.LEFT,
                    spacing: { after: 400 }
                }),
                ...(letter.body || '').split('\n').filter(p => p.trim()).map(paragraph => (
                    new Paragraph({
                        text: paragraph.trim(),
                        spacing: { after: 200 }
                    })
                )),
                new Paragraph({
                    text: 'Sincerely,',
                    spacing: { before: 400, after: 200 }
                }),
                new Paragraph({
                    text: user?.fullname || user?.name || 'Your Name',
                })
            ]
        }]
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `${letter.title?.replace(/\s+/g, '_') || 'Cover_Letter'}.docx`);
};
