import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, BookOpen, Star, ChevronRight, ArrowRight, HandHeart } from 'lucide-react';

const stats = [
  { icon: Users, label: 'Anak Diasuh', value: 87, suffix: '+' },
  { icon: Heart, label: 'Donatur Aktif', value: 1240, suffix: '+' },
  { icon: BookOpen, label: 'Tahun Beroperasi', value: 19, suffix: '' },
  { icon: Star, label: 'Anak Lulus Pendidikan', value: 340, suffix: '+' },
];

const activities = [
  { title: 'Belajar Bersama', desc: 'Program belajar harian dengan guru sukarelawan', icon: '📚', color: 'from-blue-50 to-indigo-50', border: 'border-blue-100' },
  { title: 'Kegiatan Seni', desc: 'Mengembangkan bakat seni lukis, musik, dan tari', icon: '🎨', color: 'from-pink-50 to-rose-50', border: 'border-pink-100' },
  { title: 'Olahraga Rutin', desc: 'Kegiatan olahraga setiap pagi untuk kesehatan', icon: '⚽', color: 'from-green-50 to-emerald-50', border: 'border-green-100' },
  { title: 'Pelatihan Keterampilan', desc: 'Pelatihan keterampilan untuk persiapan masa depan', icon: '🔧', color: 'from-emerald-50 to-teal-50', border: 'border-emerald-100' },
];

function CountUp({ end, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = Date.now();
          const timer = setInterval(() => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress === 1) clearInterval(timer);
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count.toLocaleString('id-ID')}</span>;
}

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen hero-gradient flex items-center overflow-hidden">
        {/* Ornaments */}
        <div className="ornament w-96 h-96 bg-emerald-400 top-20 -right-20" />
        <div className="ornament w-72 h-72 bg-teal-500 bottom-20 -left-10" />
        <div className="ornament w-48 h-48 bg-green-300 top-1/2 left-1/2" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div className="animate-fadeInUp">
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 rounded-full px-4 py-2 mb-6">
                <Heart size={14} className="text-emerald-400 fill-emerald-400" />
                <span className="text-emerald-300 text-sm font-semibold">Bersama Membangun Masa Depan</span>
              </div>

              <h1 className="font-display text-5xl lg:text-7xl font-black text-white leading-tight mb-6">
                Cahaya
                <span className="block text-transparent bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text">
                  Kasih
                </span>
                untuk Mereka
              </h1>

              <p className="text-emerald-100/80 text-lg leading-relaxed mb-10 max-w-lg">
                Setiap anak berhak mendapatkan kasih sayang, pendidikan, dan masa depan yang cerah.
                Bersama Anda, kami hadir untuk mereka yang membutuhkan.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/donasi">
                  <button className="btn-primary text-base px-8 py-4">
                    <HandHeart size={18} /> Donasi Sekarang
                  </button>
                </Link>
                <Link to="/tentang">
                  <button className="btn-outline border-emerald-400 text-emerald-300 text-base px-8 py-4 hover:bg-emerald-400 hover:text-white">
                    Kenali Kami <ArrowRight size={16} />
                  </button>
                </Link>
              </div>

              {/* Mini Stats */}
              <div className="flex gap-8 mt-12">
                {[{ n: '87+', l: 'Anak Diasuh' }, { n: '19', l: 'Tahun Berdiri' }, { n: '1.2K+', l: 'Donatur' }].map(({ n, l }) => (
                  <div key={l}>
                    <div className="text-2xl font-black text-white">{n}</div>
                    <div className="text-xs text-emerald-300/70 font-medium">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Illustration Card */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative animate-float">
                {/* Main Card */}
                <div className="glass-card rounded-3xl p-8 w-80 bg-white/10 border-white/20 shadow-2xl">
                  <div className="text-center mb-6">
                    <div className="text-8xl mb-3">🏠</div>
                    <h3 className="font-display text-xl font-bold text-white">Rumah Kami</h3>
                    <p className="text-emerald-200/70 text-sm mt-1">Tempat cinta & harapan tumbuh</p>
                  </div>
                  <div className="space-y-3">
                    {['📚 Pendidikan Berkualitas', '❤️ Penuh Kasih Sayang', '🌟 Masa Depan Cerah'].map(item => (
                      <div key={item} className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                        <span className="text-sm text-white font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating badges */}
                <div className="absolute -top-6 -right-6 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl p-4 shadow-xl shadow-teal-500/30">
                  <div className="text-2xl font-black text-white">87</div>
                  <div className="text-xs text-white/80 font-medium">Anak</div>
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl">
                  <div className="text-2xl font-black text-emerald-600">19th</div>
                  <div className="text-xs text-slate-500 font-medium">Melayani</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 80L1440 80L1440 30C1200 70 960 10 720 40C480 70 240 10 0 30L0 80Z" fill="#fdf8f0" />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-3">Dampak Nyata</p>
            <h2 className="section-title">Angka yang Berbicara</h2>
            <div className="divider"></div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map(({ icon: Icon, label, value, suffix }) => (
              <div key={label} className="stat-card card-hover">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-300/30">
                  <Icon size={24} className="text-white" />
                </div>
                <div className="text-4xl font-black text-emerald-800 mb-1">
                  <CountUp end={value} />{suffix}
                </div>
                <div className="text-sm font-semibold text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-3">Kehidupan Sehari-hari</p>
            <h2 className="section-title">Kegiatan Kami</h2>
            <div className="divider"></div>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">Kami memastikan setiap hari penuh dengan kegiatan bermakna untuk tumbuh kembang anak.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {activities.map(({ title, desc, icon, color, border }) => (
              <div key={title} className={`card-hover rounded-2xl p-6 bg-gradient-to-br ${color} border ${border}`}>
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="font-bold text-emerald-900 text-base mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/kegiatan">
              <button className="btn-outline">
                Lihat Semua Kegiatan <ChevronRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-900 to-teal-800 relative overflow-hidden">
        <div className="ornament w-80 h-80 bg-emerald-400 -top-20 -right-20" />
        <div className="ornament w-60 h-60 bg-teal-300 -bottom-10 -left-10" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="text-6xl mb-6">🤲</div>
          <h2 className="font-display text-4xl lg:text-5xl font-black text-white mb-5 leading-tight">
            Jadilah Bagian dari<br />
            <span className="text-emerald-300">Perubahan Nyata</span>
          </h2>
          <p className="text-emerald-100/80 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Donasi Anda, sebesar apapun, membawa perbedaan besar bagi kehidupan anak-anak kami.
            Bersama, kita bisa memberi mereka masa depan yang lebih cerah.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/donasi">
              <button className="btn-primary text-base px-10 py-4">
                <Heart size={18} className="fill-white" /> Donasi Sekarang
              </button>
            </Link>
            <Link to="/transparansi">
              <button className="btn-outline border-emerald-300 text-emerald-200 text-base px-10 py-4 hover:bg-emerald-300 hover:text-emerald-900">
                Lihat Laporan Dana
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
