import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-content">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-6">
              About Me
            </h2>
            <div className="space-y-4 text-surface-400 leading-relaxed">
              <p>
                I'm a Business Analytics & AI graduate student at UT Dallas, with a unique foundation in law from LUMS. 
                This combination allows me to approach data with both analytical rigor and a deep understanding of 
                regulatory and ethical implications.
              </p>
              <p>
                My work centers on turning complex datasets into clear, actionable insights—whether that's optimizing 
                content performance through listener analytics, driving community growth with SQL and Power BI, or 
                exploring the intersection of AI, deepfakes, and digital rights.
              </p>
              <p>
                I thrive at the intersection of data, strategy, and innovation—where numbers meet narrative and 
                insights drive impact.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              <div className="w-72 sm:w-80 aspect-[3/4] rounded-2xl overflow-hidden ring-1 ring-surface-700/80 shadow-2xl shadow-black/40">
                <img
                  src="/1718258344247.jpeg"
                  alt="Hasnain Munir"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -inset-4 rounded-[1.5rem] border border-surface-600/40 -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
