import { HlsVideo } from './HlsVideo';

export function CtaFooter() {
  return (
    <section className="relative w-full overflow-hidden flex flex-col justify-between pt-32 min-h-[600px]">
      <HlsVideo
        src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        loop
        muted
        playsInline
      />
      
      <div className="absolute top-0 w-full h-[200px] bg-gradient-to-b from-black to-transparent pointer-events-none z-0" />
      <div className="absolute bottom-0 w-full h-[200px] bg-gradient-to-t from-black to-transparent pointer-events-none z-0" />
      
      <div className="relative z-10 flex-grow flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto w-full">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading italic leading-[0.85] text-white mb-6">
          Your next website starts here.
        </h2>
        <p className="text-white/60 font-body font-light text-sm md:text-base max-w-lg mb-10">
          Book a free strategy call. See what AI-powered design can do. No commitment, no pressure. Just possibilities.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button className="liquid-glass-strong rounded-full px-6 py-3 text-white font-body font-medium transition-transform hover:scale-105 active:scale-95">
            Book a Call
          </button>
          <button className="bg-white text-black rounded-full px-6 py-3 font-body font-medium hover:bg-gray-200 transition-colors">
            View Pricing
          </button>
        </div>
      </div>

      <div className="relative z-10 w-full px-6 lg:px-12 pb-6 mt-32">
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white/40 text-xs font-body">
            &copy; 2026 Studio. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-white/40 hover:text-white text-xs font-body transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
