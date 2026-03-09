import { motion } from 'framer-motion'

const experiences = [
  {
    role: 'Student Assistant',
    company: 'ArtSciLab at UTD',
    period: 'Feb 2026 – Present',
    highlights: [
      'Analyzed podcast listener engagement and distribution metrics to identify audience behavior trends',
      'Developed KPI tracking dashboards for audience retention, channel growth, and content reach',
      'Generated data-driven insights to improve content strategy and audience targeting',
    ],
    accent: 'cyan',
  },
  {
    role: 'Community Growth & Marketing Analyst',
    company: 'Solarium',
    period: 'Sep 2023 – Dec 2024',
    highlights: [
      'Drove 22% quarterly community growth through SQL and Power BI analysis',
      'Built marketing and product analytics dashboards for campaign performance and user adoption',
      'Reduced reported platform issues by 80% through customer usage insights',
    ],
    accent: 'emerald',
  },
  {
    role: 'Legal Associate',
    company: 'Akhtar Javaid Law Associates',
    period: 'May 2023 – Aug 2023',
    highlights: [
      'Represented 8+ major banking institutions across multiple courts with 100% favorable resolution',
      'Conducted legal research and drafted pleadings for banking law and financial dispute cases',
    ],
    accent: 'violet',
  },
  {
    role: 'Legal Intern',
    company: 'Mandviwalla & Zafar',
    period: 'Jun 2022 – Aug 2022',
    highlights: [
      'Supported senior partners in constitutional and consumer law cases',
      'Drafted formal responses to legal notices and assisted in court documentation',
    ],
    accent: 'amber',
  },
]

const accentColors = {
  cyan: 'from-accent-cyan/20 to-accent-cyan/5 border-accent-cyan/30',
  emerald: 'from-accent-emerald/20 to-accent-emerald/5 border-accent-emerald/30',
  violet: 'from-accent-violet/20 to-accent-violet/5 border-accent-violet/30',
  amber: 'from-accent-amber/20 to-accent-amber/5 border-accent-amber/30',
}

const accentText = {
  cyan: 'text-accent-cyan',
  emerald: 'text-accent-emerald',
  violet: 'text-accent-violet',
  amber: 'text-accent-amber',
}

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-content">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl sm:text-5xl text-white mb-16"
        >
          Experience
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[11px] top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan/50 via-accent-violet/50 to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5 }}
                className="relative pl-12"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 w-3 h-3 rounded-full bg-surface-950 border-2 border-accent-cyan -translate-x-1/2 z-10 top-2" />

                <div
                  className={`p-6 rounded-2xl bg-gradient-to-br border ${accentColors[exp.accent]} hover:border-opacity-50 transition-colors`}
                >
                  <p className={`text-sm font-mono ${accentText[exp.accent]} mb-2`}>{exp.period}</p>
                  <h3 className="text-xl font-semibold text-white mb-1">{exp.role}</h3>
                  <p className="text-surface-400 mb-4">{exp.company}</p>
                  <ul className="space-y-2 text-sm text-surface-300">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex gap-2">
                        <span className={`${accentText[exp.accent]} shrink-0`}>•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
