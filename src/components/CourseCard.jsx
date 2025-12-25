import { PlayCircle, Award, Star, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const CourseCard = ({ course, type }) => {
    const isYoutube = type === 'youtube';

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="card h-full flex flex-col overflow-hidden group"
        >
            <div className="relative overflow-hidden aspect-video rounded-lg mb-4">
                <img
                    src={isYoutube ? course.thumbnail : course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <a
                        href={course.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary flex items-center gap-2 transform scale-90 group-hover:scale-100 transition-transform"
                    >
                        {isYoutube ? <PlayCircle size={20} /> : <ExternalLink size={20} />}
                        {isYoutube ? 'Watch Now' : 'View Course'}
                    </a>
                </div>
                {isYoutube && (
                    <div className="absolute bottom-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                        <Youtube size={12} /> YouTube
                    </div>
                )}
                {!isYoutube && (
                    <div className="absolute bottom-2 right-2 bg-purple-600 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                        <Award size={12} /> Udemy
                    </div>
                )}
            </div>

            <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg leading-tight group-hover:text-[var(--primary)] transition-colors line-clamp-2">
                        {course.title}
                    </h3>
                </div>

                <p className="text-[var(--text-secondary)] text-sm mb-4 line-clamp-2 flex-grow">
                    {course.description}
                </p>

                <div className="mt-auto space-y-3">
                    <div className="flex flex-wrap gap-2">
                        {course.tags.map(tag => (
                            <span key={tag} className="text-xs px-2 py-1 rounded-full bg-[var(--bg-color)] border border-[var(--border-color)] text-[var(--text-primary)]">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="flex items-center justify-between text-xs text-[var(--text-secondary)] border-t border-[var(--border-color)] pt-3">
                        <span>{course.instructor}</span>
                        {!isYoutube && (
                            <div className="flex items-center gap-1 text-yellow-400">
                                <Star size={12} fill="currentColor" />
                                <span>{course.rating}</span>
                                <span className="text-[var(--text-primary)] font-bold ml-2">{course.price}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default CourseCard;
