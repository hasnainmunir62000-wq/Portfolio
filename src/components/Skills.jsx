import { motion } from 'framer-motion'

const skillCategories = [
  {
    title: 'Programming',
    skills: ['Python', 'SQL'],
    level: 85,
    color: 'accent-cyan',
  },
  {
    title: 'Data Analysis',
    skills: ['Data Cleaning', 'Data Visualization', 'Statistical Analysis', 'KPI Reporting'],
    level: 90,
    color: 'accent-emerald',
  },
  {
    title: 'Business Intelligence',
    skills: ['Power BI', 'Dashboard Development'],
    level: 88,
    color: 'accent-violet',
  },
  {
    title: 'Analytics Tools',
    skills: ['R Studio', 'Excel', 'Workflow Automation'],
    level: 82,
    color: 'accent-amber',
  },
  {
    title: 'Concepts',
    skills: ['Predictive Modeling', 'Performance Metrics', 'Trend Analysis'],
    level: 85,
    color: 'accent-cyan',
  },
]

const colorMap = {
  'accent-cyan': 'bg-accent-cyan',
  'accent-emerald': 'bg-accent-emerald',
  'accent-violet': 'bg-accent-violet',
  'accent-amber': 'bg-accent-amber',
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-content">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl sm:text-5xl text-white mb-16"
        >
          Skills
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="p-6 rounded-2xl bg-surface-900/50 border border-surface-800 hover:border-surface-700 transition-colors"
            >
              <h3 className="text-lg font-semibold text-white mb-4">{category.title}</h3>
              
              {/* Animated progress bar */}
              <div className="h-2 bg-surface-800 rounded-full overflow-hidden mb-4">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${category.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className={`h-full rounded-full ${colorMap[category.color]}`}
                />
              </div>
              <p className="text-sm text-surface-500 mb-4">{category.level}%</p>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs rounded-full bg-surface-800 text-surface-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
