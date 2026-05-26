import { motion } from 'motion/react';
import { ArrowUpRight, Play } from 'lucide-react';
import { BlurText } from './BlurText';

export function Hero() {
  return (
    <section className="relative overflow-visible h-[1000px] w-full flex flex-col justify-start items-center">
      <video
        className="absolute top-[20%] left-0 w-full h-auto object-contain z-0"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4"
        poster="/images/hero_bg.jpeg"
        autoPlay
        loop
        muted
        playsInline
      />
      
      <div className="absolute inset-0 bg-black/5 z-0" />
      <div className="absolute bottom-0 w-full h-[300px] bg-gradient-to-b from-transparent to-black pointer-events-none z-0" />
      
      <div className="z-10 flex flex-col items-center text-center w-full max-w-4xl px-6 pt-[150px]">
        <motion.div 
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="liquid-glass rounded-full px-1 py-1 flex items-center mb-8"
        >
          <div className="bg-white text-black rounded-full px-3 py-1 text-xs font-semibold mr-3">
            New
          </div>
          <span className="text-white text-sm font-body pr-4">
            Introducing AI-powered web design.
          </span>
        </motion.div>

        <BlurText
          text="The Website Your Brand Deserves"
          delay={0.1}
          elementType="h1"
          className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-foreground leading-[0.8] max-w-2xl tracking-[-4px] mb-6"
        />

        <motion.p
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-sm md:text-base text-white font-body font-light leading-tight max-w-xl mx-auto mb-10"
        >
          Stunning design. Blazing performance. Built by AI, refined by experts. This is web design, wildly reimagined.
        </motion.p>

        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <button className="liquid-glass-strong rounded-full px-5 py-2.5 flex items-center gap-2 text-white font-body font-medium transition-transform hover:scale-105 active:scale-95">
            Get Started
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <button className="flex items-center gap-2 text-white font-body font-medium hover:text-white/80 transition-colors">
            <div className="bg-white/10 rounded-full p-2">
              <Play className="h-4 w-4 fill-current" />
            </div>
            Watch the Film
          </button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="mt-auto pb-8 pt-16 z-10 w-full flex flex-col items-center"
      >
        <div className="liquid-glass rounded-full px-4 py-1.5 mb-8">
          <span className="text-white/80 text-xs font-body tracking-wider uppercase">
            Trusted by the teams behind
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16 w-full max-w-5xl px-6">
          {['Stripe', 'Vercel', 'Linear', 'Notion', 'Figma'].map((partner) => (
            <span key={partner} className="text-2xl md:text-3xl font-heading italic text-white/50 hover:text-white transition-colors duration-300">
              {partner}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
