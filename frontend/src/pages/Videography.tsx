import { Video, Camera, Instagram, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';

const Videography = () => {
    return (
        <div className="min-h-screen pt-28 pb-16 bg-transparent relative overflow-hidden">
            <SEO
                title="Videography & Film | Niya Shroff (@niya.shots)"
                description="Travel videography, cinematic edits, and visual storytelling by Niya Shroff (@niya.shots), filmed with DJI Osmo Pocket 3, Fujifilm X-T30 III, and Panasonic Lumix G85."
                path="/videography"
            />

            <div className="container mx-auto px-6 relative z-10 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6 mt-4">
                        <div className="inline-flex items-center gap-3 bg-pink/20 px-4 py-1.5 rounded-lg border border-pink/15">
                            <Video className="text-coral" size={16} />
                            <span className="text-sm font-serif text-gray-900 dark:text-white font-semibold tracking-wide">Motion &amp; Edits</span>
                        </div>

                        <div className="flex items-center gap-4">
                            <a
                                href="https://www.instagram.com/niya.shots/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-coral transition-colors"
                            >
                                <Instagram size={14} /> @niya.shots
                            </a>
                            <Link
                                to="/photography"
                                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-coral transition-colors"
                            >
                                <Camera size={14} /> Photography Gallery
                            </Link>
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-ink dark:text-white mb-4 tracking-tight">
                        Video Storytelling &amp; Film
                    </h1>

                    <p className="font-serif italic text-slate-600 dark:text-slate-400 text-lg mb-8 max-w-2xl">
                        Cinematic travel videography, music-driven pacing, and documenting places, people, and experiences in motion.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    <div className="card p-8 bg-white/80 dark:bg-[#1D1A22]/80 border border-black/5 dark:border-white/5">
                        <span className="mono-accent block mb-3">Creative Direction</span>
                        <h2 className="text-2xl font-serif font-bold text-ink dark:text-white mb-3">
                            Capturing life&apos;s moments and memories
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                            My video work focuses on short-form travel films, atmospheric cityscapes, and music-synced edits, combining handheld motion with quiet, observant framing.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-2.5 py-1 rounded-md bg-coral/10 text-ink dark:text-coral text-xs font-mono">DJI Osmo Pocket 3</span>
                            <span className="px-2.5 py-1 rounded-md bg-lavender/20 text-ink dark:text-lavender text-xs font-mono">Fujifilm X-T30 III</span>
                            <span className="px-2.5 py-1 rounded-md bg-skyBlue/20 text-ink dark:text-skyBlue text-xs font-mono">Panasonic Lumix G85</span>
                        </div>
                    </div>

                    <div className="card p-8 bg-white/80 dark:bg-[#1D1A22]/80 border border-black/5 dark:border-white/5 flex flex-col justify-between">
                        <div>
                            <span className="mono-accent bg-pink/30 dark:bg-pink/10 px-2 py-0.5 rounded text-ink dark:text-pink inline-block mb-3">
                                In Production
                            </span>
                            <h2 className="text-2xl font-serif font-bold text-ink dark:text-white mb-3">
                                Travel Reels &amp; Short Films
                            </h2>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                                Curated video edits are being prepared for this archive. In the meantime, you can follow recent visual work on Instagram or explore the still photography collection.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            <a
                                href="https://www.instagram.com/niya.shots/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary"
                            >
                                Follow @niya.shots
                                <ArrowRight size={14} />
                            </a>
                            <Link to="/photography" className="btn-secondary">
                                Browse Stills
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Videography;
