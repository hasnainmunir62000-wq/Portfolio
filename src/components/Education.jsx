import { motion } from 'framer-motion'

const education = [
  {
    degree: 'M.S. Business Analytics and A.I.',
    school: 'University of Texas at Dallas',
    period: 'Aug 2025 – May 2027',
    description: 'Graduate program focused on data-driven decision making, machine learning, and AI applications in business.',
  },
  {
    degree: 'Bachelor of Law',
    school: 'Lahore University of Management Sciences',
    period: 'Sep 2018 – May 2023',
    description: 'Comprehensive legal education providing foundation in regulatory analysis and compliance.',
  },
]

export default function Education() {
  return (
    <section id="education" className="section-padding relative">
      <div className="max-w-content">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl sm:text-5xl text-white mb-16"
        >
          Education
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((item, index) => (
            <motion.div
              key={item.school}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-surface-900/50 border border-surface-800 hover:border-accent-cyan/30 transition-colors group"
            >
              <p className="text-accent-cyan text-sm font-mono mb-2">{item.period}</p>
              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-accent-cyan transition-colors">
                {item.degree}
              </h3>
              <p className="text-surface-400 font-medium mb-4">{item.school}</p>
              <p className="text-surface-500 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
