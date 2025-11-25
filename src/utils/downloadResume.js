import { Document, Packer, Paragraph, TextRun } from 'docx';
import { resumeContent } from '../data/resumeContent';

const createTitle = () =>
    new Paragraph({
        children: [
            new TextRun({
                text: 'TETERO NSANZE Arnold - Resume',
                bold: true,
                size: 32,
                font: 'Arial',
            }),
        ],
        alignment: 'center',
    });

const createSectionHeading = (text) =>
    new Paragraph({
        children: [
            new TextRun({
                text,
                bold: true,
                size: 28,
                font: 'Arial',
            }),
        ],
    });

const createParagraph = (text, options = {}) =>
    new Paragraph({
        children: [
            new TextRun({
                text,
                size: options.size ?? 24,
                font: 'Arial',
                bold: options.bold ?? false,
            }),
        ],
    });

export const downloadResume = async () => {
    try {
        const children = [
            createTitle(),
            new Paragraph({ children: [] }),
            createSectionHeading('Personal Information'),
            createParagraph('Full Name: TETERO NSANZE Arnold'),
            createParagraph('Email: uwedhiane@gmail.com'),
            createParagraph('Phone: 0788479975'),
            createParagraph('Location: Muhanga, Rwanda'),
            new Paragraph({ children: [] }),
            createSectionHeading('Profile Summary'),
            createParagraph(
                'TETERO NSANZE Arnold is a dedicated and results-driven Software Developer with strong experience in building modern, responsive, and user-focused applications. Skilled in React.js, TailwindCSS, JavaScript, Node.js, and database systems, Arnold delivers clean, efficient, and scalable code while maintaining a strong focus on UI/UX, performance, and best engineering practices.'
            ),
            createParagraph(
                'With a passion for problem-solving and continuous learning, he enjoys transforming ideas into fully functional digital solutions and collaborating with teams to create impactful software. Arnold is committed to delivering high-quality work, improving user experience, and growing as a full-stack developer within innovative environments.'
            ),
            new Paragraph({ children: [] }),
            createSectionHeading('Skills'),
            createParagraph('Technical Skills (Software Developer)', { bold: true, size: 26 }),
            createParagraph('Frontend Development', { bold: true }),
            createParagraph(
                '• React.js • TailwindCSS • JavaScript (ES6+) • HTML5 / CSS3 • Responsive Web Design • UI/UX Design Principles • Redux / Context API • Framer Motion (animations)'
            ),
            createParagraph('Backend Development', { bold: true }),
            createParagraph('• Node.js • Express.js • REST API Development • Authentication & Authorization (JWT, OAuth)'),
            createParagraph('Database Technologies', { bold: true }),
            createParagraph('• MongoDB • MySQL • Firebase (Basic)'),
            createParagraph('Tools & Dev Practices', { bold: true }),
            createParagraph('• Git & GitHub • VS Code • Postman • Agile Development • API Documentation • Debugging & Testing • Deployment (Vercel, Netlify, Render)'),
            createParagraph('Other Technical Skills', { bold: true }),
            createParagraph('• JSON & API Integration • Basic Cloud Concepts (AWS/Azure/GCP) • Version Control • Modular & Clean Code Writing • Problem-solving & Algorithmic Thinking'),
            createParagraph('Soft Skills', { bold: true, size: 26 }),
            createParagraph(
                '• Strong Communication • Team Collaboration • Critical Thinking • Time Management • Fast Learner • Attention to Detail • Creativity in Designing User Interfaces • Adaptability & Continuous Learning'
            ),
            new Paragraph({ children: [] }),
            createSectionHeading('Work Experience'),
            createParagraph('Company Name: MTN SERVICES'),
            createParagraph('Role: Fullstack Developer'),
            createParagraph('Duration: 3 years'),
            new Paragraph({ children: [] }),
            createSectionHeading('Education'),
            createParagraph('School / University: ECOLE TECHNIQUE ST KIZITO'),
            createParagraph('Qualification: Advanced Level (A-Level) Graduate – Combination: SOFTWARE DEVELOPER'),
            createParagraph('High School Diploma with focus on ICT / Computer Science'),
            createParagraph('Year: 2023-2026'),
            new Paragraph({ children: [] }),
            createSectionHeading('Projects'),
            createParagraph('Project Name: MTN Models'),
            new Paragraph({ children: [] }),
            createSectionHeading('Contact Links'),
            createParagraph('GitHub: MEME 5117'),
        ];

        const doc = new Document({
            sections: [
                {
                    properties: {},
                    children,
                },
            ],
        });

        const blob = await Packer.toBlob(doc);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'TETERO_NSANZE_Resume.docx';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    } catch (error) {
        console.error('Error generating document:', error);
        const blob = new Blob([resumeContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'TETERO_NSANZE_Resume.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
};

