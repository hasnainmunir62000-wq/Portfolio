import { motion } from 'framer-motion'

const projects = [
  {
    title: 'The Silent Voice of AI',
    subtitle: 'Deepfake Audio, Copyright, and Voice Misappropriation',
    description: 'Analyzed structured and unstructured datasets related to AI-generated media using comparative analysis and trend modeling to identify misuse patterns.',
    highlights: [
      'Evaluated real-world cases involving AI-generated audio',
      'Mapped patterns of misuse, enforcement gaps, and economic impact',
      'Assessed technical mitigation strategies (AI detection, blockchain verification)',
    ],
    gradient: 'from-accent-cyan/20 to-accent-violet/20',
    borderColor: 'border-accent-cyan/30',
  },
  {
    title: 'Deepfakes and Digital Person',
    subtitle: 'Privacy and Digital Transformation',
    description: 'Studied AI-generated media through legal, ethical, and socio-technical lenses to understand emerging risks in digital ecosystems.',
    highlights: [
      'Evaluated AI adoption effects on trust and platform governance',
      'Analyzed regulatory compliance in social media and digital marketplaces',
      'Developed policy recommendations balancing innovation and privacy',
    ],
    gradient: 'from-accent-violet/20 to-accent-emerald/20',
    borderColor: 'border-accent-violet/30',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-content">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl sm:text-5xl text-white mb-16"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <a
                href="#"
                className={`block h-full p-8 rounded-2xl bg-gradient-to-br ${project.gradient} border ${project.borderColor} 
                  hover:scale-[1.02] hover:shadow-2xl hover:shadow-accent-cyan/10 transition-all duration-300`}
              >
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-accent-cyan transition-colors">
                  {project.title}
                </h3>
                <p className="text-accent-cyan/90 text-sm mb-4">{project.subtitle}</p>
                <p className="text-surface-300 text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="text-sm text-surface-400 flex items-start gap-2">
                      <span className="text-accent-cyan mt-1">→</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
