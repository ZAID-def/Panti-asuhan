import { Users, Target, Eye, Award, Heart, CheckCircle } from 'lucide-react';

const team = [
  { name: 'Ibu Sari Dewi', role: 'Ketua Yayasan', emoji: '👩‍💼' },
  { name: 'Bpk. Ahmad Fauzi', role: 'Koordinator Pendidikan', emoji: '👨‍🏫' },
  { name: 'Ibu Rina Kusuma', role: 'Koordinator Kesehatan', emoji: '👩‍⚕️' },
  { name: 'Bpk. Dedi Santoso', role: 'Bendahara', emoji: '👨‍💻' },
];

const values = [
  { icon: Heart, title: 'Kasih Sayang', desc: 'Setiap anak mendapat perhatian penuh seperti keluarga sendiri.' },
  { icon: Award, title: 'Integritas', desc: 'Pengelolaan transparan dan bertanggung jawab kepada publik.' },
  { icon: Users, title: 'Kebersamaan', desc: 'Membangun komunitas yang saling peduli dan mendukung.' },
  { icon: Target, title: 'Fokus Masa Depan', desc: 'Mendidik anak untuk siap menghadapi tantangan kehidupan.' },
];

const milestones = [
  { year: '2005', title: 'Pendirian Yayasan', desc: 'Didirikan dengan 5 anak asuh pertama oleh Ibu Sari Dewi.' },
  { year: '2008', title: 'Gedung Baru', desc: 'Pembangunan gedung permanen dengan kapasitas 30 anak.' },
  { year: '2012', title: 'Program Beasiswa', desc: 'Meluncurkan program beasiswa hingga perguruan tinggi.' },
  { year: '2018', title: 'Akreditasi Nasional', desc: 'Mendapat penghargaan lembaga sosial terbaik provinsi.' },
  { year: '2024', title: 'Ekspansi Digital', desc: 'Peluncuran platform donasi online & transparansi keuangan.' },
];

export default function About() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="py-20 bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-900 relative overflow-hidden">
        <div className="ornament w-80 h-80 bg-emerald-400 -top-20 -right-20" />
        <div className="ornament w-56 h-56 bg-teal-400 bottom-0 -left-10" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <p className="text-emerald-400 font-semibold text-sm uppercase tracking-widest mb-3">Siapa Kami</p>
          <h1 className="font-display text-5xl lg:text-6xl font-black text-white mb-5">Tentang Kami</h1>
          <p className="text-emerald-100/75 text-lg leading-relaxed max-w-2xl mx-auto">
            Selama hampir dua dekade, kami telah menjadi rumah bagi ratusan anak yatim piatu yang membutuhkan kasih sayang dan harapan.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-3">Kisah Kami</p>
              <h2 className="section-title mb-5">Bermula dari<br />Sebuah Kepedulian</h2>
              <div className="divider mb-6" style={{ margin: '0 0 1.5rem 0' }}></div>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Panti Asuhan Dapur yatim indonesia lahir pada tahun 200X dari rasa kepedulian mendalam seorang ibu bernama Sari Dewi, yang melihat banyak anak-anak yatim piatu di sekitarnya hidup tanpa arah dan harapan.
                </p>
                <p>
                  Dengan modal sederhana dan tekad yang kuat, beliau membuka pintu rumahnya untuk 5 anak pertama. Kini, hampir dua dekade kemudian, kami telah merawat dan mendidik lebih dari 400 anak, 87 di antaranya saat ini tinggal bersama kami.
                </p>
                <p>
                  Kami percaya bahwa setiap anak, tanpa terkecuali, berhak mendapatkan kasih sayang, pendidikan berkualitas, dan kesempatan untuk meraih mimpi mereka.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                {[
                  { n: '87+', l: 'Anak Diasuh' },
                  { n: '400+', l: 'Alumni' },
                  { n: '19', l: 'Tahun Berdiri' },
                ].map(({ n, l }) => (
                  <div key={l} className="stat-card px-6 py-4 flex-1 min-w-28">
                    <div className="text-2xl font-black text-emerald-700">{n}</div>
                    <div className="text-xs text-slate-500 font-medium">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="glass-card rounded-3xl p-8 text-center">
                <div className="text-9xl mb-6">🏡</div>
                <h3 className="font-display text-2xl font-bold text-emerald-900 mb-3">Rumah Dapur yatim indonesia</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  Beralamat di Jl. Kasih Sayang No. 12, tempat ini bukan sekadar bangunan — ini adalah rumah penuh cinta.
                </p>
                <div className="grid grid-cols-2 gap-3 text-left">
                  {[
                    '✅ Terdaftar Resmi Kemsos',
                    '✅ Akreditasi A Nasional',
                    '✅ Laporan Keuangan Terbuka',
                    '✅ Program Beasiswa S1',
                  ].map(item => (
                    <div key={item} className="text-xs text-slate-600 font-medium">{item}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-3">Arah & Tujuan</p>
            <h2 className="section-title">Visi & Misi</h2>
            <div className="divider"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Visi */}
            <div className="rounded-3xl p-8 bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xl shadow-emerald-300/30">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Eye size={22} />
                </div>
                <h3 className="font-display text-2xl font-bold">Visi</h3>
              </div>
              <p className="text-white/90 leading-relaxed">
                Menjadi lembaga pengasuhan anak terpercaya yang melahirkan generasi berkarakter, mandiri, dan berkontribusi positif bagi masyarakat Indonesia.
              </p>
            </div>
            {/* Misi */}
            <div className="rounded-3xl p-8 bg-gradient-to-br from-slate-50 to-emerald-50 border border-emerald-100 shadow-xl shadow-emerald-100/30">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
                  <Target size={22} className="text-emerald-600" />
                </div>
                <h3 className="font-display text-2xl font-bold text-emerald-900">Misi</h3>
              </div>
              <ul className="space-y-3">
                {[
                  'Memberikan pengasuhan penuh kasih sayang',
                  'Menyediakan pendidikan berkualitas',
                  'Mengembangkan keterampilan & bakat anak',
                  'Mengelola donasi dengan transparan',
                ].map(m => (
                  <li key={m} className="flex items-start gap-3 text-slate-600 text-sm">
                    <CheckCircle size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-3">Landasan Kami</p>
            <h2 className="section-title">Nilai-Nilai Kami</h2>
            <div className="divider"></div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card card-hover rounded-2xl p-6 text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-200/50">
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="font-bold text-emerald-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-3">Perjalanan Kami</p>
            <h2 className="section-title">Tonggak Sejarah</h2>
            <div className="divider"></div>
          </div>
          <div className="space-y-8">
            {milestones.map(({ year, title, desc }) => (
              <div key={year} className="timeline-item">
                <div className="timeline-dot" />
                <div className="glass-card rounded-2xl p-5 ml-4">
                  <span className="inline-block bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
                    {year}
                  </span>
                  <h3 className="font-bold text-emerald-900 mb-1">{title}</h3>
                  <p className="text-slate-500 text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-3">Orang-Orang Hebat</p>
            <h2 className="section-title">Tim Pengurus</h2>
            <div className="divider"></div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {team.map(({ name, role, emoji }) => (
              <div key={name} className="glass-card card-hover rounded-2xl p-6 text-center">
                <div className="text-6xl mb-4">{emoji}</div>
                <h3 className="font-bold text-emerald-900 text-sm mb-1">{name}</h3>
                <p className="text-slate-500 text-xs">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
