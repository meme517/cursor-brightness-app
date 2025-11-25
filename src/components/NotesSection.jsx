import { useState } from 'react';

const notes = [
    {
        title: 'QT Global Software',
        description: `Role: Frontend Consultant

Duration: 2024

Built showcase pages mirroring QT Global’s secure enterprise solutions and highlighted their flagship case studies.

0 visits this session`,
        details: [
            'Mapped QT Global’s existing enterprise collateral into a design system built with Tailwind, making it easy for stakeholders to reuse hero layouts and solution cards.',
            'Crafted narrative-driven case study pages that spotlight security, governance, and data residency—key buying signals for QT’s regulated clients.',
            'Optimized scroll cues and call-to-action spacing so the secure solutions message remains visible on all breakpoints, reinforcing trust on first visit.'
        ]
    },
    {
        title: 'wiredIn Ltd',
        description: `Role: UI Engineer

Duration: 2024

Crafted concept layouts for wiredIn’s bespoke software lab, focusing on bold typography and rapid navigation.

0 visits this session`,
        details: [
            'Built a “lab journal” navigation model that groups prototypes by sprint goal, so clients can jump to what changed since the last review in under two clicks.',
            'Leaned on expressive typography, high-contrast gradients, and micro-animations to echo wiredIn’s fearless R&D culture.',
            'Partnered with UX research to define interaction states that keep performance snappy even when showcasing media-heavy experiments.'
        ]
    }
];

const NotesSection = () => {
    const [activeNote, setActiveNote] = useState(null);

    const handleReadMore = (note) => {
        setActiveNote(note);
        requestAnimationFrame(() => {
            document.getElementById('note-details')?.scrollIntoView({ behavior: 'smooth' });
        });
    };

    return (
        <section id="notes" className="py-20 px-10 text-gray-900 dark:text-gray-100">
            <div className="container mx-auto">
                <h2 className="text-4xl font-bold text-center mb-16">Notes</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    {notes.map((note) => (
                        <div
                            key={note.title}
                            className="bg-white bg-opacity-10 dark:bg-slate-800/80 p-6 rounded-lg shadow-lg"
                        >
                            <h3 className="text-2xl font-semibold mb-4">{note.title}</h3>
                            <p className="mb-4 whitespace-pre-line">{note.description}</p>
                            <button
                                onClick={() => handleReadMore(note)}
                                className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500 transition-colors"
                            >
                                Read More
                            </button>
                        </div>
                    ))}
                </div>

                <div
                    id="note-details"
                    className="mt-16 bg-white bg-opacity-20 dark:bg-slate-900/70 p-8 rounded-xl shadow-xl"
                >
                    {activeNote ? (
                        <>
                            <p className="text-sm uppercase tracking-wide text-yellow-200 mb-2">
                                Deep Dive
                            </p>
                            <h3 className="text-3xl font-bold mb-6">
                                {activeNote.title} — Engagement Notes
                            </h3>
                            <div className="space-y-4">
                                {activeNote.details.map((detail) => (
                                    <p key={detail} className="leading-relaxed">
                                        {detail}
                                    </p>
                                ))}
                            </div>
                        </>
                    ) : (
                        <p className="text-lg text-center">
                            Select “Read More” on any note to see the full engagement breakdown.
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default NotesSection;

