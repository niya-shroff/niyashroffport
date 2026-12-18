import { useState, useEffect, useMemo } from 'react';
import { Github, ExternalLink, Star, GitFork, Code, Search, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { featuredProjects } from '../data/projects';
import SEO from '../components/common/SEO';
import { sanitizeExternalUrl } from '../utils/safeUrl';

interface Repo {
    id: number;
    name: string;
    description: string;
    html_url: string;
    language: string;
    stargazers_count: number;
    forks_count: number;
    updated_at: string;
}

const TechnicalProjects = () => {
    const [projects, setProjects] = useState<Repo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedLanguage, setSelectedLanguage] = useState('All');
    const [sortBy, setSortBy] = useState('updated');

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await fetch('https://api.github.com/users/niya-shroff/repos?per_page=30');
                if (!response.ok) {
                    throw new Error('Failed to fetch repositories');
                }
                const data = await response.json();
                if (Array.isArray(data)) {
                    setProjects(data);
                }
            } catch (err) {
                setError('GitHub repository feed is temporarily unavailable.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    const languages = useMemo(() => {
        const langs = projects.map(p => p.language).filter(Boolean);
        return ['All', ...Array.from(new Set(langs))];
    }, [projects]);

    const filteredProjects = useMemo(() => {
        return projects
            .filter(project => {
                const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    (project.description && project.description.toLowerCase().includes(searchQuery.toLowerCase()));
                const matchesLanguage = selectedLanguage === 'All' || project.language === selectedLanguage;
                return matchesSearch && matchesLanguage;
            })
            .sort((a, b) => {
                if (sortBy === 'stars') return b.stargazers_count - a.stargazers_count;
                if (sortBy === 'forks') return b.forks_count - a.forks_count;
                return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
            });
    }, [projects, searchQuery, selectedLanguage, sortBy]);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen pt-28 pb-16 bg-transparent relative overflow-hidden">
            <SEO
                title="Projects | Niya Shroff - AI Systems, Computer Vision & Engineering"
                description="Selected AI and software engineering projects by Niya Shroff, including VibeMap (AI Music Discovery Engine with Qdrant & LangChain), Touchless Control (MediaPipe & WebRTC), and open-source GitHub repositories."
                path="/technical"
            />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-14"
                >
                    <div className="flex items-center gap-3 bg-skyBlue/30 dark:bg-skyBlue/10 px-5 py-2 rounded-lg border border-skyBlue/20 inline-flex mb-6 mt-4">
                        <Code className="text-ink dark:text-skyBlue" size={18} />
                        <h2 className="text-xl font-serif text-gray-900 dark:text-white font-semibold tracking-wide">Build Log</h2>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-ink dark:text-white mb-4 tracking-tight">
                        Technical &amp; AI Projects
                    </h1>

                    <p className="font-serif italic text-slate-600 dark:text-slate-400 text-lg mb-8 max-w-2xl">
                        Selected builds spanning semantic AI discovery, real-time computer vision, and full-stack software.
                    </p>
                </motion.div>

                {/* Featured Projects */}
                <section aria-labelledby="featured-projects-heading" className="mb-20">
                    <div className="flex items-center gap-2.5 mb-8">
                        <Sparkles className="text-coral" size={18} />
                        <h2 id="featured-projects-heading" className="text-2xl font-serif font-bold text-ink dark:text-white">
                            Featured Builds
                        </h2>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-6">
                        {featuredProjects.map((project) => (
                            <article
                                key={project.id}
                                className="card p-8 bg-white/80 dark:bg-[#1D1A22]/80 border border-black/5 dark:border-white/5 hover:border-coral/35 transition-all duration-300 flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 mb-4">
                                        <span className="mono-accent">{project.category}</span>
                                        <div className="flex items-center gap-3">
                                            {project.githubUrl && (
                                                <a
                                                    href={project.githubUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`${project.title} GitHub`}
                                                    className="text-slate-400 hover:text-coral transition-colors"
                                                >
                                                    <Github size={18} />
                                                </a>
                                            )}
                                            {project.liveUrl && (
                                                <a
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`${project.title} live demo`}
                                                    className="text-slate-400 hover:text-coral transition-colors"
                                                >
                                                    <ExternalLink size={18} />
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-serif font-bold text-ink dark:text-white mb-1">
                                        {project.title}
                                    </h3>
                                    <p className="font-serif italic text-sm text-coral mb-4">{project.subtitle}</p>

                                    <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-4">
                                        {project.description}
                                    </p>
                                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-5">
                                        {project.approach}
                                    </p>

                                    <ul className="space-y-1.5 mb-6">
                                        {project.highlights.map((hl) => (
                                            <li key={hl} className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-coral shrink-0"></span>
                                                <span>{hl}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-wrap gap-2 pt-4 border-t border-black/5 dark:border-white/5">
                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="bg-skyBlue/20 text-ink dark:text-skyBlue px-2.5 py-0.5 rounded text-[11px] font-sans font-medium"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Open-Source & GitHub Repositories */}
                <section aria-labelledby="github-repos-heading" className="border-t border-black/5 dark:border-white/5 pt-14">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                        <div>
                            <h2 id="github-repos-heading" className="text-2xl font-serif font-bold text-ink dark:text-white">
                                GitHub Repositories
                            </h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                                Live feed from <a href="https://github.com/niya-shroff" target="_blank" rel="noopener noreferrer" className="text-coral hover:underline">github.com/niya-shroff</a>
                            </p>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-col md:flex-row gap-4 bg-white/50 dark:bg-[#1D1A22]/50 p-4 border border-black/5 dark:border-white/5 rounded-2xl max-w-4xl relative mb-10">
                        <div className="relative flex-grow">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search repositories..."
                                aria-label="Search GitHub repositories"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-background border border-black/10 dark:border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-gray-900 dark:text-white font-sans text-sm focus:outline-none focus:border-coral transition-colors"
                            />
                        </div>

                        <div className="flex gap-4">
                            <div className="relative min-w-[140px]">
                                <select
                                    value={selectedLanguage}
                                    onChange={(e) => setSelectedLanguage(e.target.value)}
                                    aria-label="Filter by language"
                                    className="w-full bg-background border border-black/10 dark:border-white/10 rounded-xl pl-4 pr-8 py-2.5 text-gray-900 dark:text-white font-serif text-sm appearance-none focus:outline-none focus:border-coral transition-colors cursor-pointer capitalize disabled:opacity-50"
                                    disabled={languages.length <= 1}
                                >
                                    {languages.map(lang => (
                                        <option key={lang} value={lang}>{lang === 'All' ? 'All Languages' : lang}</option>
                                    ))}
                                </select>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
                            </div>

                            <div className="relative min-w-[140px]">
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    aria-label="Sort repositories"
                                    className="w-full bg-background border border-black/10 dark:border-white/10 rounded-xl pl-4 pr-8 py-2.5 text-gray-900 dark:text-white font-serif text-sm appearance-none focus:outline-none focus:border-coral transition-colors cursor-pointer"
                                >
                                    <option value="updated">Recently Updated</option>
                                    <option value="stars">Most Stars</option>
                                    <option value="forks">Most Forks</option>
                                </select>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="py-12 flex justify-center">
                            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-coral"></div>
                        </div>
                    ) : error ? (
                        <div className="py-8 text-slate-500 dark:text-slate-400 font-serif italic text-sm">
                            {error}
                        </div>
                    ) : (
                        <motion.div
                            variants={container}
                            initial="hidden"
                            animate="show"
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {filteredProjects.length > 0 ? (
                                filteredProjects.map((repo) => (
                                <motion.div
                                    key={repo.id}
                                    variants={item}
                                    layout
                                    className="card bg-white/70 dark:bg-[#1D1A22]/70 border border-black/5 dark:border-white/5 hover:border-coral/30 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group flex flex-col h-full"
                                >
                                    {(() => {
                                        const safeRepoUrl = sanitizeExternalUrl(repo.html_url);
                                        return (
                                            <>
                                                <div className="flex justify-between items-start mb-4">
                                                    <div className="p-2.5 bg-skyBlue/20 rounded-lg text-ink dark:text-white transition-colors">
                                                        <Code size={20} />
                                                    </div>
                                                    {safeRepoUrl && (
                                                        <div className="flex gap-3">
                                                            <a
                                                                href={safeRepoUrl}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                aria-label={`${repo.name} on GitHub`}
                                                                className="text-slate-400 hover:text-coral transition-colors"
                                                            >
                                                                <Github size={18} />
                                                            </a>
                                                            <a
                                                                href={safeRepoUrl}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                aria-label={`Open ${repo.name}`}
                                                                className="text-slate-400 hover:text-coral transition-colors"
                                                            >
                                                                <ExternalLink size={18} />
                                                            </a>
                                                        </div>
                                                    )}
                                                </div>

                                        <h3 className="text-xl font-serif font-bold text-ink dark:text-white mb-2 group-hover:text-coral transition-colors break-words">
                                            {repo.name}
                                        </h3>

                                        <p className="text-slate-600 dark:text-slate-400 mb-4 font-sans text-sm leading-relaxed flex-grow">
                                            {repo.description || 'Repository on GitHub.'}
                                        </p>

                                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mt-auto pt-4 border-t border-black/5 dark:border-white/5">
                                            <div className="flex items-center gap-4">
                                                {repo.language && (
                                                    <span className="flex items-center gap-1.5 bg-mint/30 text-ink dark:text-mint px-2 py-0.5 rounded text-[11px] font-serif font-medium">
                                                        {repo.language}
                                                    </span>
                                                )}
                                                <span className="flex items-center gap-1">
                                                    <Star size={12} />
                                                    {repo.stargazers_count}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <GitFork size={12} />
                                                    {repo.forks_count}
                                                </span>
                                            </div>
                                        </div>
                                            </>
                                        );
                                    })()}
                                </motion.div>
                                ))
                            ) : (
                                <div className="col-span-full text-center py-12 text-slate-500 font-serif italic">
                                    <p className="text-lg">No repositories found matching your criteria.</p>
                                </div>
                            )}
                        </motion.div>
                    )}
                </section>
            </div>
        </div>
    );
};

export default TechnicalProjects;
