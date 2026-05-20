import { Link } from 'react-router-dom';
import { Heart, MapPin, Phone, Mail, Link as LinkIcon, Globe, Video, ChevronRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-900 text-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                <Heart size={18} className="text-white fill-white" />
              </div>
              <div>
                <span className="block font-display text-lg font-bold text-white">Panti Asuhan</span>
                <span className="block text-xs font-semibold text-emerald-400 tracking-wider uppercase">Dapur yatim indonesia</span>
              </div>
            </div>
            <p className="text-sm text-emerald-200/70 leading-relaxed mb-5">
              Memberikan kasih sayang, pendidikan, dan harapan bagi anak-anak yatim piatu sejak 2005.
            </p>
            <div className="flex gap-3">
              {[
                { icon: LinkIcon, href: '#', label: 'Instagram' },
                { icon: Globe, href: '#', label: 'Facebook' },
                { icon: Video, href: '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-emerald-500 flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Icon size={16} className="text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav Links */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Halaman</h4>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Beranda' },
                { to: '/tentang', label: 'Tentang Kami' },
                { to: '/kegiatan', label: 'Kegiatan' },
                { to: '/donasi', label: 'Donasi' },
                { to: '/transparansi', label: 'Transparansi' },
                { to: '/kontak', label: 'Kontak' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="flex items-center gap-2 text-sm text-emerald-200/70 hover:text-emerald-400 transition-colors group">
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Kontak</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-emerald-200/70">
                <MapPin size={16} className="text-emerald-400 mt-0.5 shrink-0" />
                <span>Jl. Kasih Sayang No. 12, Kec. Sejahtera, Kota Harapan, 12345</span>
              </li>
              <li className="flex gap-3 text-sm text-emerald-200/70">
                <Phone size={16} className="text-emerald-400 shrink-0" />
                <span>(021) 1234-5678</span>
              </li>
              <li className="flex gap-3 text-sm text-emerald-200/70">
                <Mail size={16} className="text-emerald-400 shrink-0" />
                <span>info@cahayakasih.org</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Mari Berdonasi</h4>
            <p className="text-sm text-emerald-200/70 mb-4 leading-relaxed">
              Setiap donasi Anda membawa senyum bagi anak-anak panti asuhan.
            </p>
            <Link to="/donasi">
              <button className="btn-primary text-sm w-full justify-center">
                <Heart size={15} className="fill-white" /> Donasi Sekarang
              </button>
            </Link>
            <div className="mt-5 p-4 bg-white/5 rounded-xl border border-emerald-500/20">
              <p className="text-xs text-emerald-300 font-semibold mb-1">Rekening Donasi</p>
              <p className="text-xs text-emerald-200/70">Bank BCA: 1234 5678 90</p>
              <p className="text-xs text-emerald-200/70">a.n. Yayasan Dapur yatim indonesia</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-emerald-200/50">
            © 2026 Dapur yatim indonesia. Semua Hak Dilindungi.
          </p>
          <p className="text-xs text-emerald-200/50 flex items-center gap-1">
            Dibuat dengan <Heart size={12} className="fill-emerald-400 text-emerald-400" /> untuk anak-anak Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}
