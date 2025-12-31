import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx';
import { saveAs } from 'file-saver';
import type { CvProfile } from './types';

export function generateAndDownloadDoc(profile: CvProfile) {
    const doc = new Document({
        sections: [{
            properties: {},
            children: [
                new Paragraph({
                    children: [new TextRun({ text: profile.fullName, bold: true, size: 48 })],
                    alignment: AlignmentType.CENTER,
                }),
                new Paragraph({
                    children: [new TextRun({ text: profile.headline, size: 24, italics: true })],
                    alignment: AlignmentType.CENTER,
                }),
                 new Paragraph({
                    text: `${profile.location || ''} | ${profile.email} | ${profile.phone || ''}`,
                    alignment: AlignmentType.CENTER,
                    style: "Hyperlink"
                }),

                new Paragraph({ text: '', spacing: { after: 200 } }), // Spacer

                // Summary
                new Paragraph({
                    children: [new TextRun({ text: 'Professional Summary', bold: true, allCaps: true, size: 24 })],
                    heading: HeadingLevel.HEADING_2,
                    border: { bottom: { color: "auto", space: 1, value: "single", size: 6 } },
                    spacing: { after: 200 },
                }),
                new Paragraph({ text: profile.summary }),

                new Paragraph({ text: '', spacing: { after: 200 } }), // Spacer

                // Skills
                new Paragraph({
                    children: [new TextRun({ text: 'Skills', bold: true, allCaps: true, size: 24 })],
                    heading: HeadingLevel.HEADING_2,
                    border: { bottom: { color: "auto", space: 1, value: "single", size: 6 } },
                    spacing: { after: 200 },
                }),
                new Paragraph({
                    text: profile.skills.map(skill => skill.value).join(' • '),
                }),
                
                new Paragraph({ text: '', spacing: { after: 200 } }), // Spacer

                // Experience
                new Paragraph({
                    children: [new TextRun({ text: 'Experience', bold: true, allCaps: true, size: 24 })],
                    heading: HeadingLevel.HEADING_2,
                    border: { bottom: { color: "auto", space: 1, value: "single", size: 6 } },
                     spacing: { after: 200 },
                }),
                ...profile.experience.flatMap(exp => [
                    new Paragraph({
                        children: [
                            new TextRun({ text: exp.role, bold: true, size: 22 }),
                            new TextRun({ text: ` | ${exp.company}`, size: 22 }),
                        ],
                         spacing: { after: 100 },
                    }),
                    new Paragraph({
                        children: [new TextRun({ text: `${exp.start} - ${exp.end}`, italics: true, color: "555555" })],
                        spacing: { after: 100 },
                    }),
                    ...exp.bullets.map(bullet => new Paragraph({
                        text: bullet.value,
                        bullet: { level: 0 },
                    })),
                    new Paragraph({ text: '', spacing: { after: 150 } }), // Spacer between entries
                ]),
                
                 new Paragraph({ text: '', spacing: { after: 200 } }), // Spacer

                // Education
                new Paragraph({
                    children: [new TextRun({ text: 'Education', bold: true, allCaps: true, size: 24 })],
                    heading: HeadingLevel.HEADING_2,
                    border: { bottom: { color: "auto", space: 1, value: "single", size: 6 } },
                    spacing: { after: 200 },
                }),
                ...profile.education.map(edu => 
                    new Paragraph({
                        children: [
                            new TextRun({ text: edu.degree, bold: true, size: 22 }),
                            new TextRun({ text: ` - ${edu.school}, ${edu.endYear}`, size: 22 }),
                        ]
                    })
                )
            ],
        }],
    });

    Packer.toBlob(doc).then(blob => {
        saveAs(blob, `${profile.fullName.replace(/\s/g, '_')}_CV.docx`);
    });
}
