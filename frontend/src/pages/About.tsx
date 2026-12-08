import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Camera, Compass, PenTool, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import SEO from '../components/common/SEO';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const pillars = [
    {
      title: 'AI & Product',
      description:
        'Defining strategy, orchestration, and evaluation frameworks for multi-agent experiences and permission-aware enterprise AI workflows.',
      accent: 'border-coral/30 bg-coral/5',
    },
    {
      title: 'Engineering',
      description:
        'Full-stack software foundation in Python, FastAPI, React, TypeScript, Java, and data/vector systems including MongoDB, Snowflake, and Qdrant.',
      accent: 'border-skyBlue/40 bg-skyBlue/10',
    },
    {
      title: 'Creativity',
      description:
        'Travel photography and cinematic videography under @niya.shots, capturing cities, landscapes, people, and music-driven edits.',
      accent: 'border-lavender/40 bg-lavender/15',
    },
    {
      title: 'Curiosity',
      description:
        'Building side projects like VibeMap and Touchless Control, writing, and exploring new places and ideas.',
      accent: 'border-mint/40 bg-mint/15',
    },
  ];

  return (
    <div className="min-h-screen pt-28 pb-20 bg-transparent relative overflow-hidden">
      <SEO
        title="About | Niya Shroff - AI Product Manager & Software Engineer"
        description="Learn about Niya Shroff: AI Product Manager at JPMorganChase in CIB Global Payments, former Software Engineer in AWM Private Bank, UMass Amherst CS & Economics alumna, and travel photographer (@niya.shots)."
        path="/about"
        type="profile"
      />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-14"
          >
            <div className="inline-flex items-center gap-2.5 bg-lavender/30 dark:bg-lavender/10 px-4 py-1.5 rounded-lg border border-lavender/20 mb-6 mt-4">
              <BookOpen className="text-ink dark:text-lavender" size={16} />
              <span className="font-serif text-sm font-semibold text-ink dark:text-white">About</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-ink dark:text-white mb-6 tracking-tight leading-tight">
              Technically grounded product thinking, shaped by engineering and visual storytelling.
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              I&apos;m Niya Shroff, an AI Product Manager and former full-stack Software Engineer at JPMorganChase in New York City, with a dual degree in Computer Science and Economics from the University of Massachusetts Amherst.
            </p>
          </motion.div>

          {/* Narrative Card */}
          <section className="card-notebook p-8 md:p-10 bg-white/80 dark:bg-[#1A2333]/80 mb-14">
            <h2 className="text-2xl font-serif font-bold text-ink dark:text-white mb-5">
              From Software Engineering to AI Product Management
            </h2>
            <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed text-base">
              <p>
                I started my career as a full-stack Software Engineer in Asset &amp; Wealth Management (AWM) Private Bank at JPMorganChase, where I built React and FastAPI platforms, integrated LangGraph agents into CRM workflows, and automated complex financial reporting pipelines.
              </p>
              <p>
                In September 2026, I transitioned into an Associate-level AI Product Manager role within Corporate &amp; Investment Bank (CIB) Global Payments. Today, I focus on building agentic AI capabilities within JPMorgan Access, defining multi-agent orchestration, permission-aware tool integrations, evaluation frameworks, and retrieval strategies across MongoDB and Snowflake.
              </p>
              <p>
                Working across both engineering and product lets me bridge what is technically possible with what genuinely helps users, translating retrieval latency, context limits, and agent reliability into clear, trustworthy product experiences.
              </p>
            </div>
          </section>

          {/* Four Pillars */}
          <section className="mb-14" aria-labelledby="pillars-heading">
            <div className="flex items-center gap-2 mb-6">
              <Compass size={18} className="text-coral" />
              <h2 id="pillars-heading" className="text-2xl font-serif font-bold text-ink dark:text-white">
                Where My Work &amp; Interests Meet
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className={`card p-6 border ${pillar.accent} bg-white/75 dark:bg-[#1A2333]/75`}
                >
                  <h3 className="text-lg font-serif font-bold text-ink dark:text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Creative Studio & Writing */}
          <div className="grid md:grid-cols-2 gap-6 mb-14">
            <section className="card p-7 bg-white/80 dark:bg-[#1A2333]/80 border border-black/5 dark:border-white/5">
              <div className="flex items-center gap-2 text-coral font-mono text-xs uppercase tracking-widest mb-3">
                <Camera size={14} />
                <span>Creative Direction</span>
              </div>
              <h2 className="text-xl font-serif font-bold text-ink dark:text-white mb-3">
                Photography &amp; Film (@niya.shots)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Outside of product and engineering, I document places, people, and memories through travel photography and cinematic short-form edits. I shoot on a Fujifilm X-T30 III, DJI Osmo Pocket 3, and Panasonic Lumix G85.
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-serif">
                <Link to="/photography" className="text-coral font-semibold hover:underline inline-flex items-center gap-1">
                  Explore gallery <ArrowRight size={14} />
                </Link>
                <Link to="/videography" className="text-slate-600 dark:text-slate-300 hover:text-coral inline-flex items-center gap-1">
                  Videography <ArrowRight size={14} />
                </Link>
              </div>
            </section>

            <section className="card p-7 bg-white/80 dark:bg-[#1A2333]/80 border border-black/5 dark:border-white/5">
              <div className="flex items-center gap-2 text-coral font-mono text-xs uppercase tracking-widest mb-3">
                <PenTool size={14} />
                <span>Writing &amp; Curiosity</span>
              </div>
              <h2 className="text-xl font-serif font-bold text-ink dark:text-white mb-3">
                Essays, Poetry &amp; Side Projects
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                I enjoy exploring ideas through writing on Substack, poetry, and building hands-on experiments at the intersection of AI, music, and human-computer interaction.
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-serif">
                <Link to="/writing" className="text-coral font-semibold hover:underline inline-flex items-center gap-1">
                  Read writing <ArrowRight size={14} />
                </Link>
                <Link to="/projects" className="text-slate-600 dark:text-slate-300 hover:text-coral inline-flex items-center gap-1">
                  View projects <ArrowRight size={14} />
                </Link>
              </div>
            </section>
          </div>

          {/* Explore Further */}
          <section className="card p-7 bg-white/70 dark:bg-[#1A2333]/70 border border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Sparkles className="text-coral shrink-0" size={20} />
              <div>
                <h2 className="font-serif font-bold text-ink dark:text-white text-lg">
                  Explore Projects &amp; Experience
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Dive into VibeMap, Touchless Control, or my work at JPMorganChase.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/technical" className="btn-primary">Projects</Link>
              <Link to="/contact" className="btn-secondary">Contact</Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
