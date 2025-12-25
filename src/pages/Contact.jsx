import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const Contact = () => {
    return (
        <div className="pt-24 pb-20 container mx-auto px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto"
            >
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in <span className="text-gradient">Touch</span></h1>
                    <p className="text-[var(--text-secondary)] text-lg">Have a project in mind or want to collaborate?</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 text-[var(--text-secondary)]">
                                    <div className="w-10 h-10 rounded-full bg-[var(--card-bg)] flex items-center justify-center text-[var(--primary)]">
                                        <Mail size={20} />
                                    </div>
                                    <span>hello@devopspro.com</span>
                                </div>
                                <div className="flex items-center gap-4 text-[var(--text-secondary)]">
                                    <div className="w-10 h-10 rounded-full bg-[var(--card-bg)] flex items-center justify-center text-[var(--primary)]">
                                        <Phone size={20} />
                                    </div>
                                    <span>+1 (555) 123-4567</span>
                                </div>
                                <div className="flex items-center gap-4 text-[var(--text-secondary)]">
                                    <div className="w-10 h-10 rounded-full bg-[var(--card-bg)] flex items-center justify-center text-[var(--primary)]">
                                        <MapPin size={20} />
                                    </div>
                                    <span>San Francisco, CA</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[var(--card-bg)] p-6 rounded-xl border border-[var(--border-color)]">
                            <h4 className="font-bold mb-2 text-[var(--primary)]">Current Status</h4>
                            <p className="text-sm text-[var(--text-secondary)] flex items-center gap-2">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                Open to freelance opportunities
                            </p>
                        </div>
                    </div>

                    {/* Form */}
                    <form className="space-y-6 bg-[var(--card-bg)] p-8 rounded-2xl border border-[var(--border-color)]">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-[var(--text-secondary)]">First Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:border-[var(--primary)] focus:outline-none transition-colors"
                                    placeholder="John"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-[var(--text-secondary)]">Last Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:border-[var(--primary)] focus:outline-none transition-colors"
                                    placeholder="Doe"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-[var(--text-secondary)]">Email Address</label>
                            <input
                                type="email"
                                className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:border-[var(--primary)] focus:outline-none transition-colors"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-[var(--text-secondary)]">Message</label>
                            <textarea
                                rows={4}
                                className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:border-[var(--primary)] focus:outline-none transition-colors resize-none"
                                placeholder="Tell us about your project..."
                            />
                        </div>

                        <button className="w-full btn btn-primary flex items-center justify-center gap-2">
                            Send Message <Send size={18} />
                        </button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default Contact;
