import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export function FeaturesChess() {
  return (
    <section className="w-full py-24 md:py-32 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col items-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center mb-24 text-center"
      >
        <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-6">
          Capabilities
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic tracking-tight leading-[0.9] text-white">
          Pro features. Zero complexity.
        </h2>
      </motion.div>

      <div className="flex flex-col gap-24 md:gap-32 w-full">
        {/* Row 1 */}
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 flex flex-col items-start text-left"
          >
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading italic tracking-tight text-white mb-6">
              Designed to convert. Built to perform.
            </h3>
            <p className="text-white/60 font-body font-light text-sm md:text-base leading-relaxed mb-8 max-w-md">
              Every pixel is intentional. Our AI studies what works across thousands of top sites&mdash;then builds yours to outperform them all.
            </p>
            <button className="liquid-glass-strong rounded-full px-5 py-2.5 flex items-center gap-2 text-white font-body font-medium transition-transform hover:scale-105 active:scale-95">
              Learn more
            </button>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex-1 w-full max-w-xl"
          >
            <div className="liquid-glass rounded-2xl overflow-hidden p-1">
              <img 
                src="https://motionsites.ai/assets/hero-finlytic-preview-CV9g0FHP.gif" 
                alt="Feature Preview 1" 
                className="w-full rounded-2xl object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Row 2 */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-12 lg:gap-24 w-full">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 flex flex-col items-start text-left md:items-start md:text-left"
          >
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading italic tracking-tight text-white mb-6">
              It gets smarter. Automatically.
            </h3>
            <p className="text-white/60 font-body font-light text-sm md:text-base leading-relaxed mb-8 max-w-md">
              Your site evolves on its own. AI monitors every click, scroll, and conversion&mdash;then optimizes in real time. No manual updates. Ever.
            </p>
            <button className="liquid-glass-strong rounded-full px-5 py-2.5 flex items-center gap-2 text-white font-body font-medium transition-transform hover:scale-105 active:scale-95">
              See how it works
            </button>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex-1 w-full max-w-xl"
          >
            <div className="liquid-glass rounded-2xl overflow-hidden p-1">
              <img 
                src="https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif" 
                alt="Feature Preview 2" 
                className="w-full rounded-2xl object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
