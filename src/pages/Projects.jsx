import { motion } from 'framer-motion';
import contentData from '../data/content.json';
import ProjectCard from '../components/ProjectCard';

const Projects = () => {
    const projects = contentData.projects;

    return (
        <div className="pt-24 pb-20 container mx-auto px-4">
            <div className="text-center mb-16 px-4">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h1>
                <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
                    A showcase of real-world cloud infrastructures and DevOps pipelines implemented for clients across the globe.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <ProjectCard project={project} />
                    </motion.div>
                ))}
            </div>

            <div className="mt-20 p-8 rounded-2xl bg-gradient-to-r from-[var(--blue-secondary)] to-[var(--blue-primary)] text-center text-white">
                <h2 className="text-2xl font-bold mb-4">Need a Cloud Architect?</h2>
                <p className="mb-6 opacity-90">I'm currently available for freelance projects and consulting.</p>
                <a href="/contact" className="inline-block bg-white text-[var(--blue-primary)] px-6 py-3 rounded-lg font-bold hover:bg-opacity-90 transition-all">
                    Hire Me
                </a>
            </div>
        </div>
    );
};

export default Projects;
