import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';

const navLinks = [
  { path: '/', label: 'Beranda' },
  { path: '/tentang', label: 'Tentang' },
  { path: '/kegiatan', label: 'Kegiatan' },
  { path: '/donasi', label: 'Donasi' },
  { path: '/transparansi', label: 'Transparansi' },
  { path: '/kontak', label: 'Kontak' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-emerald-100/50 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-300/30 group-hover:scale-110 transition-transform">
              <Heart size={20} className="text-white fill-white" />
            </div>
            <div className="leading-tight">
              <span className="block font-display text-lg font-bold text-emerald-900">Panti Asuhan</span>
              <span className="block text-xs font-semibold text-emerald-600 tracking-wider uppercase">Dapur yatim indonesia</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link text-sm font-semibold pb-1 ${
                  location.pathname === link.path
                    ? 'active text-emerald-700'
                    : scrolled ? 'text-emerald-950' : 'text-emerald-950'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/donasi">
              <button className="btn-primary text-sm py-2.5 px-5">
                <Heart size={15} className="fill-white" /> Donasi Sekarang
              </button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 transition-colors"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white/95 backdrop-blur-xl mt-2 mx-4 rounded-2xl shadow-xl p-4 border border-emerald-100">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`block py-3 px-4 rounded-xl text-sm font-semibold transition-all mb-1 ${
                location.pathname === link.path
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'
                  : 'text-emerald-900 hover:bg-emerald-50'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/donasi" className="block mt-2">
            <button className="btn-primary w-full justify-center text-sm">
              <Heart size={15} className="fill-white" /> Donasi Sekarang
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
