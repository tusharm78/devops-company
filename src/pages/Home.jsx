import { Link } from 'react-router-dom';
import { ArrowRight, Code, Cloud, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-20 left-20 w-72 h-72 bg-[var(--primary)] rounded-full mix-blend-multiply opacity-10 filter blur-[100px] animate-blob"></div>
                    <div className="absolute top-40 right-20 w-72 h-72 bg-[var(--accent)] rounded-full mix-blend-multiply opacity-10 filter blur-[100px] animate-blob animation-delay-2000"></div>
                </div>

                <div className="container mx-auto px-4 z-10 text-center relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                            Master <span className="text-gradient">DevOps</span> & <span className="text-gradient">Cloud</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-[var(--text-secondary)] mb-8 max-w-3xl mx-auto leading-relaxed">
                            From zero to hero. Practical, hands-on training for the modern cloud engineer.
                            Docker, Kubernetes, AWS, Terraform, and more.
                        </p>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                            <Link to="/courses" className="btn btn-primary flex items-center gap-2">
                                Start Learning <ArrowRight size={20} />
                            </Link>
                            <Link to="/projects" className="btn bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-[var(--primary)] text-[var(--text-primary)]">
                                View Portfolio
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features/Stats Section */}
            <section className="py-20 bg-[var(--card-bg)]/30 border-y border-[var(--border-color)]">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        {[
                            { icon: <Cloud size={40} />, title: "Cloud Native", desc: "Specialized in AWS, Azure & GCP" },
                            { icon: <Terminal size={40} />, title: "Automation", desc: "Infrastructure as Code & CI/CD Pipelines" },
                            { icon: <Code size={40} />, title: "Microservices", desc: "Containerization & Orchestration mastery" }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.2 }}
                                className="p-6 rounded-lg bg-[var(--bg-color)] border border-[var(--border-color)] hover:border-[var(--primary)] transition-colors"
                            >
                                <div className="text-[var(--primary)] mb-4 flex justify-center">{item.icon}</div>
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className="text-[var(--text-secondary)]">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
