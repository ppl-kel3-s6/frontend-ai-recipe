import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

// ── Scroll Reveal Hook ────────────────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = ref.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return ref;
}

// ═════════════════════════════════════════════════════════════════════════════
export default function LandingPage() {
  const location    = useLocation();
  const sectionRef  = useScrollReveal();

  // Handle hash anchor setelah navigate dari halaman lain
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location.hash]);

  return (
    <div ref={sectionRef} className="font-['Source_Sans_3'] overflow-x-hidden">
      <style>{`
        .reveal {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.7s cubic-bezier(.4,0,.2,1), transform 0.7s cubic-bezier(.4,0,.2,1);
        }
        .reveal-visible .reveal {
          opacity: 1;
          transform: translateY(0);
        }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }
        .reveal-delay-4 { transition-delay: 0.4s; }
        .hero-grain {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-16px); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.4; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        .float-anim { animation: float 5s ease-in-out infinite; }
        .pulse-ring { animation: pulse-ring 2s ease-out infinite; }
        .recipe-card:hover .recipe-img { transform: scale(1.08); }
        .recipe-card:hover { transform: translateY(-6px); }
        .tag-chip { backdrop-filter: blur(8px); }
      `}</style>

      <Navbar />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#3D2B1F] via-[#5C3A25] to-[#7A4A30]">
        {/* Grain overlay */}
        <div className="hero-grain absolute inset-0 pointer-events-none" />

        {/* Decorative blobs */}
        <div className="absolute top-20 -left-32 w-96 h-96 rounded-full bg-[#E07A5F] opacity-20 blur-3xl" />
        <div className="absolute bottom-10 -right-32 w-80 h-80 rounded-full bg-[#F2CC8F] opacity-20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#81B29A] opacity-10 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center pt-24 pb-16">
          {/* Left — Text */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#81B29A] pulse-ring inline-block" />
              <span className="text-white/80 text-xs font-semibold tracking-wider uppercase">AI-Powered Cooking</span>
            </div>

            <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Cook Smarter,{" "}
              <span className="text-[#F2CC8F] italic">Not Harder</span>
            </h1>

            <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-10 max-w-lg mx-auto md:mx-0">
              Snap a photo of your ingredients and let AI craft personalized, delicious recipes just for you — no more staring at an empty fridge.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Link
                to="/register"
                className="px-8 py-4 bg-[#E07A5F] text-white font-bold rounded-2xl text-base shadow-xl hover:bg-[#c9695a] hover:shadow-[0_0_30px_rgba(224,122,95,0.5)] transition-all duration-300 flex items-center gap-2"
              >
                Get Started Free
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <button
                onClick={() => document.getElementById("recipes")?.scrollIntoView({ behavior: "smooth" })}
                className="px-8 py-4 border-2 border-white/30 text-white font-bold rounded-2xl text-base backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
              >
                Browse Recipes
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 justify-center md:justify-start mt-12">
              {[
                { val: "10K+", label: "Recipes" },
                { val: "50K+", label: "Happy Users" },
                { val: "4.9★", label: "Rating" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="text-white font-['Playfair_Display'] text-2xl font-bold">{s.val}</p>
                  <p className="text-white/50 text-xs uppercase tracking-wider">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Hero Visual */}
          <div className="relative hidden md:flex items-center justify-center">
            {/* Outer ring */}
            <div className="absolute w-[420px] h-[420px] rounded-full border border-white/10" />
            <div className="absolute w-[340px] h-[340px] rounded-full border border-white/10" />

            {/* Main food card */}
            <div className="float-anim relative z-10 w-80 rounded-3xl overflow-hidden shadow-2xl border border-white/20">
              <img
                src="https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=80"
                alt="Featured Recipe"
                className="w-full h-64 object-cover"
              />
              <div className="bg-white/10 backdrop-blur-xl border-t border-white/20 p-5">
                <p className="text-white font-['Playfair_Display'] font-bold text-lg">Creamy Mushroom Pasta</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-white/70 text-xs">25 min • 420 kcal</span>
                </div>
              </div>
            </div>

            <div className="absolute bottom-8 -left-6 bg-[#81B29A] text-white text-xs font-bold px-3 py-2 rounded-xl shadow-lg float-anim" style={{ animationDelay: "0.8s" }}>
              ✓ Ingredients Detected
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="bg-[#2C2C2C] text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10">
            {/* Brand */}
            <div className="max-w-xs">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🍽️</span>
                <span className="font-['Playfair_Display'] font-bold text-xl">
                  AI<span className="text-[#E07A5F]">Recipe</span>
                </span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed">
                Turning your pantry ingredients into extraordinary meals with the magic of AI.
              </p>
            </div>

            {/* Links */}
            <div className="flex gap-16">
              <div>
                <p className="font-semibold text-sm mb-4 text-white/80">Product</p>
                <ul className="space-y-2 text-sm text-white/50">
                  <li><button onClick={() => document.getElementById("recipes")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-white transition-colors">Recipes</button></li>
                  <li><button onClick={() => document.getElementById("team")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-white transition-colors">Meet the Team</button></li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-sm mb-4 text-white/80">Account</p>
                <ul className="space-y-2 text-sm text-white/50">
                  <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
                  <li><Link to="/register" className="hover:text-white transition-colors">Register</Link></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/30 text-xs">© 2025 AIRecipe. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
