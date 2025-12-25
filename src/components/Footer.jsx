import { Github, Twitter, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[var(--card-bg)] border-t border-[var(--border-color)] pt-12 pb-8 mt-20">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-xl font-bold mb-4 text-gradient">DevOpsPro</h3>
                        <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                            Empowering developers and operations teams with world-class cloud & DevOps training. From beginners to mastery.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                            <li><a href="#" className="hover:text-[var(--primary)]">Documentation</a></li>
                            <li><a href="#" className="hover:text-[var(--primary)]">Cheatsheets</a></li>
                            <li><a href="#" className="hover:text-[var(--primary)]">Community</a></li>
                            <li><a href="#" className="hover:text-[var(--primary)]">Blog</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                            <li><a href="#" className="hover:text-[var(--primary)]">About Us</a></li>
                            <li><a href="#" className="hover:text-[var(--primary)]">Careers</a></li>
                            <li><a href="#" className="hover:text-[var(--primary)]">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-[var(--primary)]">Terms of Service</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Connect</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors">
                                <Github size={20} />
                            </a>
                            <a href="#" className="text-[var(--text-secondary)] hover:text-[#1DA1F2] transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="text-[var(--text-secondary)] hover:text-[#0A66C2] transition-colors">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="text-[var(--text-secondary)] hover:text-[#FF0000] transition-colors">
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-[var(--border-color)] pt-8 text-center text-sm text-[var(--text-secondary)]">
                    <p>&copy; {new Date().getFullYear()} DevOpsPro. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
