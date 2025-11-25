const AboutSection = ({ skills }) => (
    <section id="about" className="py-20 px-10 text-gray-900 dark:text-gray-100 bg-white/10 dark:bg-transparent">
        <div className="container mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16">About Me</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="text-center">
                    <img
                        src="/assets/profile.jpg"
                        alt="Profile"
                        className="w-64 h-64 rounded-full mx-auto mb-6 shadow-2xl object-cover"
                    />
                    <h3 className="text-3xl font-semibold mb-2">TETERO NSANZE</h3>
                    <p className="text-xl">Full-Stack Developer</p>
                </div>
                <div className="space-y-6">
                    <div className="bg-white bg-opacity-10 dark:bg-slate-800/80 p-6 rounded-lg shadow-lg">
                        <h4 className="text-2xl font-semibold mb-2">Personal Info</h4>
                        <p>
                            <strong>Full Name:</strong> TETERO NSANZE
                        </p>
                        <p>
                            <strong>Experience:</strong> 5+ years
                        </p>
                        <p>
                            <strong>Education:</strong> Software Engineer
                        </p>
                        <p>
                            <strong>Hobbies:</strong> Coding, Gaming, Photography
                        </p>
                    </div>
                    <div className="bg-white bg-opacity-10 dark:bg-slate-800/80 p-6 rounded-lg shadow-lg">
                        <h4 className="text-2xl font-semibold mb-4">Skills</h4>
                        <div className="grid grid-cols-2 gap-4">
                            {skills.map((skill, index) => {
                                const IconComponent = skill.icon;
                                return (
                                    <div
                                        key={skill.name}
                                        className="bg-white bg-opacity-20 dark:bg-slate-900/60 p-4 rounded-lg hover:bg-opacity-30 dark:hover:bg-opacity-80 transition-all duration-300 flex flex-col items-center justify-center space-y-3"
                                    >
                                        <IconComponent className={`text-6xl mb-2 ${skill.color}`} />
                                        <h5 className="font-semibold">{skill.name}</h5>
                                        <div className="w-full bg-white/30 dark:bg-slate-800/70 rounded-full h-3 overflow-hidden">
                                            <div
                                                className="h-full rounded-full bg-gradient-to-r from-yellow-300 via-pink-400 to-red-400 transition-[width] duration-500"
                                                style={{ width: `${skill.level}%` }}
                                            />
                                        </div>
                                        <span className="text-sm font-semibold text-white/80 dark:text-yellow-100">{skill.level}%</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default AboutSection;

