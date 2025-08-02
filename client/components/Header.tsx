import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-4 group">
            {/* New Modern Icon Design */}
            <div className="relative">
              {/* Hexagonal base with gradient */}
              <div className="w-11 h-11 relative">
                {/* Animated hexagon background */}
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 via-red-500 to-pink-500 rounded-2xl transform rotate-12 group-hover:rotate-45 transition-transform duration-500 opacity-90 shadow-lg"></div>
                <div className="absolute inset-0 bg-gradient-to-bl from-cyan-400 via-blue-500 to-purple-600 rounded-2xl transform -rotate-12 group-hover:-rotate-45 transition-transform duration-500 opacity-80 shadow-lg"></div>

                {/* Center icon container */}
                <div className="relative w-full h-full bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl flex items-center justify-center border border-white/10 shadow-inner">
                  {/* Minimalist "S" icon */}
                  <div className="text-white font-black text-lg group-hover:scale-110 transition-transform duration-300">
                    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
                      <path d="M9 4c-4.42 0-8 3.58-8 8s3.58 8 8 8c1.85 0 3.55-.63 4.9-1.69L12 16.5c-.74.74-1.76 1.21-2.9 1.21-2.34 0-4.21-1.87-4.21-4.21S6.76 9.29 9.1 9.29c1.14 0 2.16.47 2.9 1.21L14 8.6C12.65 7.43 10.95 6.8 9 6.8zm6 8c0 4.42-3.58 8-8 8v-2c3.31 0 6-2.69 6-6s-2.69-6-6-6V4c4.42 0 8 3.58 8 8z"/>
                    </svg>
                  </div>

                  {/* Pulsing dots */}
                  <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-1 left-1 w-1 h-1 bg-blue-400 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
                </div>
              </div>
            </div>

            {/* Stylish "Stayhub" text design */}
            <div className="relative">
              <div className="relative flex items-baseline">
                {/* "Stay" with elegant serif styling */}
                <span className="relative font-serif font-light text-3xl italic transform group-hover:skew-y-1 transition-transform duration-500">
                  <span className="bg-gradient-to-r from-orange-600 via-red-500 to-rose-600 bg-clip-text text-transparent group-hover:from-orange-400 group-hover:via-red-400 group-hover:to-rose-400 transition-all duration-500 drop-shadow-lg">
                    Stay
                  </span>
                  {/* Elegant flourish */}
                  <div className="absolute -top-2 -right-1 w-2 h-0.5 bg-gradient-to-r from-orange-400 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform rotate-45"></div>
                </span>

                {/* "hub" with modern sans-serif */}
                <span className="relative font-sans font-black text-2xl lowercase tracking-wider ml-1 transform group-hover:-skew-y-1 transition-transform duration-500">
                  <span className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-900 bg-clip-text text-transparent group-hover:from-pink-600 group-hover:via-purple-500 group-hover:to-indigo-600 transition-all duration-500">
                    hub
                  </span>
                  {/* Modern dot accent */}
                  <div className="absolute -top-1 -right-2 w-1.5 h-1.5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-500"></div>
                </span>
              </div>

              {/* Decorative elements */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Elegant swoosh line */}
                <div className="absolute top-1/2 left-0 w-0 h-px bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 group-hover:w-full transition-all duration-700 ease-out opacity-30"></div>

                {/* Typography sparkles */}
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-1000">
                  <div className="absolute top-0 left-8 w-1 h-1 bg-yellow-400 rounded-full animate-twinkle" style={{animationDelay: '0.2s'}}></div>
                  <div className="absolute -top-1 right-4 w-0.5 h-0.5 bg-orange-400 rounded-full animate-twinkle" style={{animationDelay: '0.6s'}}></div>
                  <div className="absolute bottom-0 left-12 w-0.5 h-0.5 bg-pink-400 rounded-full animate-twinkle" style={{animationDelay: '1s'}}></div>
                </div>

                {/* Subtle text glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 via-red-500/5 to-pink-500/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-110"></div>
              </div>
            </div>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
              Home
            </Link>
            <Link to="/hotels" className="text-muted-foreground hover:text-foreground transition-colors">
              Hotels
            </Link>
            <Link to="/travel" className="text-muted-foreground hover:text-foreground transition-colors">
              Travel
            </Link>
            <Link to="/movies" className="text-muted-foreground hover:text-foreground transition-colors">
              Movies
            </Link>
            <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" asChild>
              <Link to="/login">Login</Link>
            </Button>
            <Button size="sm" asChild>
              <Link to="/register">Sign up</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
