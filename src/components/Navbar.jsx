import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated }         = useAuth();
  const location                    = useLocation();
  const navigate                    = useNavigate();
  const isLanding                   = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tutup mobile menu saat route berubah
  useEffect(() => setMobileOpen(false), [location.pathname]);

  const scrollTo = (id) => {
    setMobileOpen(false);
    if (isLanding) {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${id}`);
    }
  };

  const navTextClass = isLanding && !scrolled
    ? "text-white hover:text-[#F2CC8F]"
    : "text-[#2C2C2C] hover:text-[#E07A5F]";

  const logoTextClass = isLanding && !scrolled ? "text-white" : "text-[#2C2C2C]";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isLanding
          ? "bg-white/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-2xl">🍽️</span>
          <span className={`font-['Playfair_Display'] font-bold text-xl transition-colors duration-300 ${logoTextClass}`}>
            AI<span className="text-[#E07A5F]">Recipe</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollTo("recipes")}
            className={`font-['Source_Sans_3'] font-semibold text-sm transition-all duration-200 relative group ${navTextClass}`}
          >
            Recipes
            <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#E07A5F] transition-all duration-300 group-hover:w-full rounded-full" />
          </button>
          <button
            onClick={() => scrollTo("team")}
            className={`font-['Source_Sans_3'] font-semibold text-sm transition-all duration-200 relative group ${navTextClass}`}
          >
            Meet the Team
            <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#E07A5F] transition-all duration-300 group-hover:w-full rounded-full" />
          </button>
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <Link
              to="/pantry"
              className="px-5 py-2 bg-[#E07A5F] text-white rounded-xl text-sm font-semibold hover:bg-[#c9695a] transition-all duration-200 shadow-md hover:shadow-lg"
            >
              My Pantry →
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className={`px-5 py-2 text-sm font-semibold rounded-xl transition-all duration-200 border-2 ${
                  isLanding && !scrolled
                    ? "border-white text-white hover:bg-white hover:text-[#E07A5F]"
                    : "border-[#E07A5F] text-[#E07A5F] hover:bg-[#E07A5F] hover:text-white"
                }`}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-5 py-2 bg-[#E07A5F] text-white rounded-xl text-sm font-semibold hover:bg-[#c9695a] transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 rounded-lg"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span className={`block h-0.5 w-full transition-all duration-300 ${
              scrolled || !isLanding ? "bg-[#2C2C2C]" : "bg-white"
            } ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 transition-all duration-300 ${
              scrolled || !isLanding ? "bg-[#2C2C2C]" : "bg-white"
            } ${mobileOpen ? "opacity-0 w-0" : "w-full"}`} />
            <span className={`block h-0.5 w-full transition-all duration-300 ${
              scrolled || !isLanding ? "bg-[#2C2C2C]" : "bg-white"
            } ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${
        mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
      } bg-white/95 backdrop-blur-md`}>
        <div className="px-6 py-4 flex flex-col gap-4 border-t border-gray-100">
          <button onClick={() => scrollTo("recipes")} className="text-left text-[#2C2C2C] font-semibold text-sm hover:text-[#E07A5F]">
            Recipes
          </button>
          <button onClick={() => scrollTo("team")} className="text-left text-[#2C2C2C] font-semibold text-sm hover:text-[#E07A5F]">
            Meet the Team
          </button>
          <hr className="border-gray-100" />
          <Link to="/login" className="text-center py-2 border-2 border-[#E07A5F] text-[#E07A5F] rounded-xl text-sm font-semibold">
            Login
          </Link>
          <Link to="/register" className="text-center py-2 bg-[#E07A5F] text-white rounded-xl text-sm font-semibold">
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
}
