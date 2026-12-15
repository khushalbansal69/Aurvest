import { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowLeft, Clock } from 'lucide-react';

// ============================================================================
// CUSTOM SVG BRAND MARKS
// ============================================================================

function AurvestMonogram({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="2"
        stroke="url(#aurvestGoldStroke)"
        strokeWidth="1.25"
      />
      <path
        d="M20 7.5L30.5 31H26.4L23.7 24.6H16.3L13.6 31H9.5L20 7.5ZM22.4 21.4L20 15.4L17.6 21.4H22.4Z"
        fill="url(#aurvestGoldFill)"
      />
      <path
        d="M12.5 29.5L20 26.2L27.5 29.5"
        stroke="#D4AF37"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <defs>
        <linearGradient id="aurvestGoldStroke" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E8C868" />
          <stop offset="0.5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#8C6D23" />
        </linearGradient>
        <linearGradient id="aurvestGoldFill" x1="10" y1="7" x2="30" y2="31" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F3DC92" />
          <stop offset="0.55" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#9E7C28" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function DirectorMonogram({ initials }) {
  return (
    <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="absolute inset-0"
      >
        <rect x="1" y="1" width="62" height="62" rx="2" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1" />
        <rect x="5" y="5" width="54" height="54" rx="1" stroke="#D4AF37" strokeOpacity="0.2" strokeWidth="1" />
        <path d="M1 12V1H12" stroke="#E8C868" strokeWidth="1.5" />
        <path d="M63 52V63H52" stroke="#E8C868" strokeWidth="1.5" />
      </svg>
      <span className="font-serif text-2xl font-semibold tracking-wider text-[#E8C868]">
        {initials}
      </span>
    </div>
  );
}

// ============================================================================
// HASH ROUTING HOOK
// ============================================================================

function useHashRoute() {
  const get = () => (window.location.hash === '#open-account' ? 'open-account' : 'home');
  const [route, setRoute] = useState(get);

  useEffect(() => {
    const onHash = () => {
      const next = get();
      setRoute(next);
      if (next === 'open-account' || !window.location.hash || window.location.hash === '#') {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (route === 'home' && window.location.hash && window.location.hash !== '#') {
      const targetId = window.location.hash.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [route]);

  return route;
}

// ============================================================================
// LAYOUT COMPONENTS
// ============================================================================

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-[#070709]/92 backdrop-blur-md border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3 group">
          <AurvestMonogram size={34} />
          <div className="leading-none">
            <div className="font-serif text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#E8C868]">
              AURVEST
            </div>
            <div className="text-[10px] tracking-wider text-[#B39652] mt-0.5">
              Established 2008
            </div>
          </div>
        </a>

        <div className="flex items-center gap-6">
          <nav aria-label="Primary navigation" className="hidden sm:flex items-center gap-6">
            <a
              href="#leadership"
              className="text-sm text-[#EFE0B9] hover:text-[#E8C868] transition-colors duration-200"
            >
              Leadership
            </a>
          </nav>

          <a
            href="#open-account"
            className="px-4 sm:px-5 py-2.5 bg-[#D4AF37] hover:bg-[#E8C868] text-[#070709] font-semibold text-xs sm:text-sm rounded-sm transition-colors duration-200"
          >
            Open Account
          </a>
        </div>
      </div>
    </header>
  );
}

const CURRENT_YEAR = new Date().getFullYear();

function SiteFooter() {
  return (
    <footer className="bg-[#050507] py-10 sm:py-12 border-t border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <AurvestMonogram size={32} />
          <div>
            <div className="font-serif text-xl font-bold tracking-[0.14em] text-[#E8C868]">
              AURVEST
            </div>
            <div className="text-xs text-[#B39652]">
              Established 2008
            </div>
          </div>
        </div>

        <div className="text-xs text-[#B39652]">
          © {CURRENT_YEAR} Aurvest Global. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// PAGES
// ============================================================================

function HomePage() {
  return (
    <>
      {/* HERO INTRODUCTION */}
      <section
        id="home"
        className="relative overflow-hidden border-b border-[#D4AF37]/15 min-h-[70vh] flex items-center"
      >
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full opacity-[0.07] blur-3xl"
          style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center relative">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm border border-[#D4AF37]/35 bg-[#0E0E12] text-xs font-medium text-[#D4AF37] mb-6">
            <Clock className="w-3.5 h-3.5" />
            <span>Established 2008</span>
          </div>

          <div className="text-xs font-mono uppercase tracking-[0.22em] text-[#D4AF37] mb-3">
            Launching Soon
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#E8C868] leading-[1.08] tracking-tight mb-6">
            Aurvest Global is Coming Soon.
          </h1>

          <p className="text-base sm:text-lg text-[#EFE0B9] leading-relaxed max-w-2xl mx-auto mb-10">
            We are building a modern, transparent broking and investment platform for Indian investors. Our full experience is on its way — stay tuned for the launch.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#open-account"
              className="px-6 py-3.5 bg-[#D4AF37] hover:bg-[#E8C868] text-[#070709] font-semibold text-sm rounded-sm transition-colors duration-200 inline-flex items-center gap-2"
            >
              <span>Open Account</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#leadership"
              className="px-6 py-3.5 bg-transparent hover:bg-[#D4AF37]/10 text-[#E8C868] border border-[#D4AF37]/45 hover:border-[#E8C868] font-medium text-sm rounded-sm transition-colors duration-200"
            >
              Meet the Leadership
            </a>
          </div>
        </div>
      </section>

      {/* BOARD OF DIRECTORS / LEADERSHIP */}
      <section id="leadership" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-medium uppercase tracking-wider text-[#D4AF37] mb-2">
              Leadership
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#E8C868] mb-3">
              Board of Directors
            </h2>
            <p className="text-sm sm:text-base text-[#EFE0B9] leading-relaxed">
              Guiding Aurvest&apos;s vision, governance and client-first approach since 2008.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <article className="bg-[#0E0E12] border border-[#D4AF37]/25 hover:border-[#D4AF37]/50 rounded-sm p-7 sm:p-9 transition-colors duration-200">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-start gap-5">
                  <DirectorMonogram initials="DB" />
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#E8C868]">
                      Dinkar Bansal
                    </h3>
                    <div className="text-xs font-medium text-[#D4AF37] mt-1">
                      Director · Chartered Accountant (CA)
                    </div>
                  </div>
                </div>
                <span className="shrink-0 px-2.5 py-1 text-[11px] font-mono font-semibold text-[#E8C868] bg-[#070709] border border-[#D4AF37]/40 rounded-sm">
                  CA
                </span>
              </div>
              <p className="text-sm text-[#EFE0B9] leading-relaxed">
                A Chartered Accountant who provides strategic stewardship across finance, risk governance and long-term growth. He champions prudent financial management and the disciplined frameworks Aurvest is built on.
              </p>
            </article>

            <article className="bg-[#0E0E12] border border-[#D4AF37]/25 hover:border-[#D4AF37]/50 rounded-sm p-7 sm:p-9 transition-colors duration-200">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-start gap-5">
                  <DirectorMonogram initials="MB" />
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#E8C868]">
                      Monika Bansal
                    </h3>
                    <div className="text-xs font-medium text-[#D4AF37] mt-1">
                      Director · MCA (Master of Computer Applications)
                    </div>
                  </div>
                </div>
                <span className="shrink-0 px-2.5 py-1 text-[11px] font-mono font-semibold text-[#E8C868] bg-[#070709] border border-[#D4AF37]/40 rounded-sm">
                  MCA
                </span>
              </div>
              <p className="text-sm text-[#EFE0B9] leading-relaxed">
                Holding a Master of Computer Applications, she oversees governance, technology and operational excellence, anchoring Aurvest&apos;s commitment to transparency, service precision and reliable digital infrastructure.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

function ComingSoonPage() {
  return (
    <section className="relative overflow-hidden min-h-[75vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full opacity-[0.06] blur-3xl"
        style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-xl bg-[#0E0E12] border border-[#D4AF37]/30 rounded-sm p-8 sm:p-12 text-center shadow-2xl">
        <div className="flex justify-center mb-6">
          <AurvestMonogram size={64} />
        </div>

        <div className="inline-flex items-center px-3.5 py-1 rounded-sm border border-[#D4AF37]/35 bg-[#070709] text-xs font-mono uppercase tracking-wider text-[#D4AF37] mb-5">
          Account Opening
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#E8C868] mb-4">
          Coming Soon
        </h1>

        <p className="text-sm sm:text-base text-[#EFE0B9] leading-relaxed mb-8">
          Online account opening for Aurvest Global is not available yet. We&apos;re working on it and will be launching shortly. Thank you for your interest!
        </p>

        <a
          href="#"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4AF37] hover:bg-[#E8C868] text-[#070709] font-semibold text-sm rounded-sm transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </a>
      </div>
    </section>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  const route = useHashRoute();

  return (
    <div className="min-h-screen flex flex-col bg-[#070709] text-[#EFE0B9] font-sans antialiased selection:bg-[#D4AF37]/30 selection:text-[#E8C868]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');

        :root {
          --font-serif: 'Cormorant Garamond', Georgia, serif;
          --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          --font-mono: 'JetBrains Mono', monospace;
        }

        html {
          scroll-behavior: smooth;
          background-color: #070709;
        }

        .font-serif { font-family: var(--font-serif); }
        .font-sans { font-family: var(--font-sans); }
        .font-mono { font-family: var(--font-mono); }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
        }
      `}</style>

      <SiteHeader />

      <main className="flex-1">
        {route === 'open-account' ? <ComingSoonPage /> : <HomePage />}
      </main>

      <SiteFooter />
    </div>
  );
}
