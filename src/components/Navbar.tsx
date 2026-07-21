import { BRAND } from "@/config/brand";

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-background/75 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <span className="text-white/90 font-medium tracking-tight">
            {BRAND.NAME}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs font-semibold text-white/80 border border-white/10 tracking-widest uppercase">
            {BRAND.PRODUCT}
          </span>
        </div>

        {/* Links */}
        <nav className="hidden md:flex space-x-8 text-sm font-medium text-white/60">
          <a href="#overview" className="hover:text-white transition-colors">
            Overview
          </a>
          <a href="#precision" className="hover:text-white transition-colors">
            Precision
          </a>
          <a href="#telemetry" className="hover:text-white transition-colors">
            Telemetry
          </a>
          <a href="#specs" className="hover:text-white transition-colors">
            Specs
          </a>
        </nav>

        {/* CTA */}
        <div>
          <button className="relative px-5 py-2 text-sm font-medium rounded-full overflow-hidden group">
            {/* Gradient background / border effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan to-green p-[1px] rounded-full">
              <div className="absolute inset-0 bg-black rounded-full transition-colors group-hover:bg-black/50" />
            </div>
            <span className="relative text-white group-hover:text-white transition-colors flex items-center shadow-[0_0_15px_rgba(0,229,255,0.5)]">
              Request Demo
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
