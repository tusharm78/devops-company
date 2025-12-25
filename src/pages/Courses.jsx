import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import contentData from '../data/content.json';
import CourseCard from '../components/CourseCard';

const Courses = () => {
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        // Flatten and tag data
        const youtubeCourses = contentData.youtube.map(c => ({ ...c, type: 'youtube' }));
        const udemyCourses = contentData.udemy.map(c => ({ ...c, type: 'udemy' }));
        setCourses([...youtubeCourses, ...udemyCourses]);
    }, []);

    const filteredCourses = courses.filter(course => {
        const matchesFilter = filter === 'all' || course.type === filter;
        const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase()) ||
            course.description.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="pt-24 pb-20 container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                <div>
                    <h1 className="text-4xl font-bold mb-2">Our <span className="text-gradient">Courses</span></h1>
                    <p className="text-[var(--text-secondary)]">Explore our wide range of free and premium content.</p>
                </div>

                <div className="flex flex-col w-full md:w-auto gap-4">
                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={18} />
                        <input
                            type="text"
                            placeholder="Search courses..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full md:w-64 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg pl-10 pr-4 py-2 focus:border-[var(--primary)] focus:outline-none transition-colors"
                        />
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex bg-[var(--card-bg)] p-1 rounded-lg border border-[var(--border-color)]">
                        {['all', 'youtube', 'udemy'].map((type) => (
                            <button
                                key={type}
                                onClick={() => setFilter(type)}
                                className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-all ${filter === type ? 'bg-[var(--primary)] text-white shadow-md' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
                            >
                                {type.charAt(0).toUpperCase() + type.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {filteredCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCourses.map((course) => (
                        <CourseCard key={course.id} course={course} type={course.type} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 text-[var(--text-secondary)]">
                    <p className="text-xl">No courses found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

export default Courses;
