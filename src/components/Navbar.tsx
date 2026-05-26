import { ArrowUpRight } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-8 lg:px-16 py-3 flex items-center justify-between">
      <div className="flex items-center">
        {/* Placeholder for Logo image (h-12 w-12) */}
        <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center">
          <span className="text-black font-bold font-heading italic text-xl">S</span>
        </div>
      </div>
      
      <div className="hidden md:flex items-center liquid-glass rounded-full px-1.5 py-1">
        {['Home', 'Services', 'Work', 'Process', 'Pricing'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="px-3 py-2 text-sm font-medium text-foreground/90 font-body hover:text-white transition-colors"
          >
            {item}
          </a>
        ))}
        <a
          href="#start"
          className="ml-2 bg-white text-black rounded-full px-3.5 py-1.5 text-sm font-medium flex items-center gap-1 hover:bg-gray-200 transition-colors"
        >
          Get Started
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </nav>
  );
}
