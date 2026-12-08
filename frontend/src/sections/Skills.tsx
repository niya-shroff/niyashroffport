import { Brain, Code2, Compass, Database, Wrench } from 'lucide-react';
import { skillGroups } from '../data/skills';

const iconMap = {
  'ai-agentic': Brain,
  product: Compass,
  'languages-frameworks': Code2,
  'data-infra': Database,
} as const;

const accentBorderMap = {
  coral: 'border-coral/25 hover:border-coral/50',
  lavender: 'border-lavender/35 hover:border-lavender/60',
  skyBlue: 'border-skyBlue/35 hover:border-skyBlue/60',
  mint: 'border-mint/35 hover:border-mint/60',
} as const;

const accentPillMap = {
  coral: 'bg-coral/10 text-ink dark:text-coral border-coral/20',
  lavender: 'bg-lavender/20 text-ink dark:text-lavender border-lavender/30',
  skyBlue: 'bg-skyBlue/20 text-ink dark:text-skyBlue border-skyBlue/30',
  mint: 'bg-mint/25 text-ink dark:text-mint border-mint/30',
} as const;

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-transparent relative border-t border-black/5 dark:border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-coral font-mono text-xs uppercase tracking-widest mb-2">
                <Wrench size={14} />
                <span>Capabilities</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-ink dark:text-white tracking-tight">
                AI Systems, Product &amp; Engineering Stack
              </h2>
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md">
              Focused on agentic AI product development, multi-agent orchestration, retrieval architecture, and full-stack delivery.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {skillGroups.map((group) => {
              const Icon = iconMap[group.id as keyof typeof iconMap] || Brain;
              return (
                <div
                  key={group.id}
                  className={`card p-8 bg-white/75 dark:bg-[#1A2333]/75 border transition-all duration-300 ${accentBorderMap[group.accent]}`}
                >
                  <div className="flex items-start gap-4 mb-5">
                    <div className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 text-ink dark:text-white shrink-0">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-bold text-ink dark:text-white">
                        {group.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        {group.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className={`px-3 py-1 rounded-lg border text-xs font-sans font-medium ${accentPillMap[group.accent]}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
