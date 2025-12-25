import { Briefcase, Layers, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const ProjectCard = ({ project }) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="card flex flex-col h-full group"
        >
            <div className="relative h-48 mb-4 overflow-hidden rounded-lg">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--card-bg)] via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 p-4">
                    <span className="text-xs font-bold text-[var(--primary)] bg-[var(--bg-color)] px-2 py-1 rounded uppercase tracking-wider mb-2 inline-block">
                        {project.client}
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-[var(--primary)] transition-colors">
                        {project.title}
                    </h3>
                </div>
            </div>

            <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)] mb-3">
                    <Briefcase size={16} />
                    <span>{project.role}</span>
                </div>

                <p className="text-[var(--text-secondary)] text-sm mb-4 flex-grow">
                    {project.description}
                </p>

                <div className="space-y-4 mt-auto">
                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map(tech => (
                            <span key={tech} className="text-xs px-2 py-1 bg-[var(--bg-color)] rounded text-[var(--primary)] font-medium">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
