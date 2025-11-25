import { useState } from 'react';
import {
    FaInstagram,
    FaFacebook,
    FaGithub,
    FaLinkedin,
    FaBriefcase,
    FaUser,
    FaEnvelope,
    FaCommentDots,
} from 'react-icons/fa';

const formFields = [
    {
        label: 'Name',
        type: 'text',
        name: 'name',
        placeholder: 'Enter your full name',
        icon: FaUser,
    },
    {
        label: 'Email',
        type: 'email',
        name: 'email',
        placeholder: 'Enter your email address',
        icon: FaEnvelope,
    },
];

const ContactSection = ({ onDownloadResume }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState({ type: null, message: '' });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus({ type: null, message: '' });

        try {
            const BASIN_ENDPOINT = import.meta.env.VITE_BASIN_ENDPOINT || 'YOUR_BASIN_ENDPOINT';

            if (BASIN_ENDPOINT === 'YOUR_BASIN_ENDPOINT') {
                throw new Error('Contact endpoint is not configured yet. Please set VITE_BASIN_ENDPOINT in your .env file.');
            }

            const response = await fetch(BASIN_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result?.error || 'Failed to deliver your message. Please try again later.');
            }

            setSubmitStatus({
                type: 'success',
                message: 'Message sent successfully! I will get back to you soon.',
            });
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            console.error('Error sending email:', error);
            const errorMessage =
                error?.text ||
                error?.message ||
                'Failed to send message. Please try again or contact me directly at uwedhiane@gmail.com';
            setSubmitStatus({
                type: 'error',
                message: errorMessage,
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-20 px-6 md:px-10">
            <div className="container mx-auto max-w-3xl">
                <h2 className="text-4xl font-bold text-center mb-16">Contact Me</h2>
                <div className="rounded-3xl bg-white/10 dark:bg-slate-900/60 shadow-2xl backdrop-blur-lg border border-white/20 dark:border-slate-800/70 p-8">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {formFields.map(({ label, type, name, placeholder, icon: Icon }) => (
                            <div key={label}>
                                <label className="text-xs uppercase tracking-[0.4em] text-white/70 dark:text-slate-300">
                                    {label}
                                </label>
                                <div className="relative mt-3 group">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-200 dark:text-pink-300 group-focus-within:text-yellow-200 transition-colors">
                                        <Icon className="text-xl" />
                                    </span>
                                    <input
                                        type={type}
                                        name={name}
                                        value={formData[name]}
                                        onChange={handleChange}
                                        placeholder={placeholder}
                                        required
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/80 text-gray-900 placeholder-gray-500 dark:bg-slate-800/80 dark:text-white dark:placeholder-slate-400 border border-transparent focus:border-yellow-300 focus:ring-4 focus:ring-yellow-200/50 dark:focus:ring-yellow-400/30 transition-all duration-300"
                                    />
                                </div>
                            </div>
                        ))}
                        <div>
                            <label className="text-xs uppercase tracking-[0.4em] text-white/70 dark:text-slate-300">
                                Message
                            </label>
                            <div className="relative mt-3 group">
                                <span className="absolute left-4 top-6 text-pink-200 dark:text-pink-300 group-focus-within:text-yellow-200 transition-colors">
                                    <FaCommentDots className="text-xl" />
                                </span>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    placeholder="Tell me a bit about your project or idea..."
                                    required
                                    className="w-full pl-12 pr-4 py-4 rounded-2xl resize-none bg-white/80 text-gray-900 placeholder-gray-500 dark:bg-slate-800/80 dark:text-white dark:placeholder-slate-400 border border-transparent focus:border-yellow-300 focus:ring-4 focus:ring-yellow-200/50 dark:focus:ring-yellow-400/30 transition-all duration-300"
                                ></textarea>
                            </div>
                        </div>
                        {submitStatus.message && (
                            <div
                                className={`p-4 rounded-2xl ${submitStatus.type === 'success'
                                    ? 'bg-green-500/20 text-green-200 border border-green-500/30'
                                    : 'bg-red-500/20 text-red-200 border border-red-500/30'
                                    }`}
                            >
                                {submitStatus.message}
                            </div>
                        )}
                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-4  bg-white/80 letter-spacing-wide rounded-2xl font-semibold text-lg  text-black shadow-lg  transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                        </div>
                    </form>
                </div>
                <div className="flex justify-center space-x-6 mt-12 text-3xl">
                    <a href="#" className="hover:text-yellow-400 transition-colors">
                        <FaInstagram />
                    </a>
                    <a href="#" className="hover:text-yellow-400 transition-colors">
                        <FaFacebook />
                    </a>
                    <a href="#" className="hover:text-yellow-400 transition-colors">
                        <FaGithub />
                    </a>
                    <a href="#" className="hover:text-yellow-400 transition-colors">
                        <FaLinkedin />
                    </a>
                    <a href="#" className="hover:text-yellow-400 transition-colors">
                        <FaBriefcase />
                    </a>
                </div>
                <div className="text-center mt-8">
                    <button
                        onClick={onDownloadResume}
                        className="bg-black dark:bg-slate-900 hover:bg-gray-800 dark:hover:bg-slate-800 px-6 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl flex items-center mx-auto font-bold tracking-wide text-white"
                    >
                        <span className="mr-2" role="img" aria-label="document">
                            📄
                        </span>
                        Download Resume
                    </button>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;

