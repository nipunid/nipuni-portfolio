const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-blue-900 section-padding pt-32 overflow-hidden">
      {/* Large abstract graphic element - more prominent */}
      <div className="absolute bottom-0 left-0 right-0 h-2/5 overflow-hidden pointer-events-none">
        <svg 
          viewBox="0 0 1200 600" 
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          {/* Main curved shape */}
          <path
            d="M0,600 Q200,300 600,400 T1200,300 L1200,600 L0,600 Z"
            fill="url(#gradient1)"
            className="opacity-30"
          />
          {/* Secondary shape */}
          <path
            d="M0,600 Q400,200 800,300 T1200,200 L1200,600 L0,600 Z"
            fill="url(#gradient2)"
            className="opacity-20"
          />
          {/* Accent shape */}
          <path
            d="M0,600 Q300,100 700,250 T1200,150 L1200,600 L0,600 Z"
            fill="url(#gradient3)"
            className="opacity-15"
          />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e40af" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#1e40af" />
            </linearGradient>
            <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e40af" />
              <stop offset="100%" stopColor="#000000" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="container-custom text-center relative z-10">
        <div className="max-w-5xl mx-auto fade-in-up">
          <div className="mb-12">
            <span className="inline-block px-5 py-2.5 bg-white/20 backdrop-blur-sm text-white text-xs font-medium uppercase tracking-[0.2em] border-2 border-white/30 rounded-full">
              Software Engineer
            </span>
          </div>
          
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold text-white mb-12 leading-[0.9] tracking-tight drop-shadow-lg">
            Hi, I'm<br />
            <span className="italic font-normal text-white">Nipuni Dilukshika</span>
          </h1>
          
          <p className="text-3xl md:text-4xl lg:text-5xl text-white mb-12 font-light tracking-tight drop-shadow-md">
            Software Engineer
          </p>
          
          <p className="text-xl md:text-2xl text-white/90 mb-20 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-sm">
            A highly motivated and proficient software developer with substantial expertise in the complete 
            software development lifecycle. Specialized in mobile and web application development using 
            Flutter, React, and modern technologies.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-20">
            <a
              href="#contact"
              className="px-12 py-4 bg-white text-blue-900 font-medium uppercase tracking-widest text-xs hover:bg-gray-100 transition-all duration-300 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="px-12 py-4 bg-transparent text-white border-2 border-white font-medium uppercase tracking-widest text-xs hover:bg-white hover:text-blue-900 transition-all duration-300 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              View My Work
            </a>
          </div>
          
          <div className="flex justify-center space-x-10">
            <a
              href="https://github.com/nipunid"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 flex items-center justify-center bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-all duration-300 border-2 border-white/50 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110"
              aria-label="GitHub"
            >
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/nipud/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 flex items-center justify-center bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-all duration-300 border-2 border-white/50 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110"
              aria-label="LinkedIn"
            >
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
