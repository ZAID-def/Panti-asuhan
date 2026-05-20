import { useState, useEffect } from 'react';
import { Calendar, Tag, Search } from 'lucide-react';

const categories = ['Semua', 'Pendidikan', 'Kesehatan', 'Seni & Budaya', 'Olahraga', 'Sosial'];

const staticActivities = [
  { id: 1, title: 'Lomba Melukis Anak', category: 'Seni & Budaya', date: '2024-11-15', desc: 'Anak-anak menunjukkan bakat seni mereka dalam lomba melukis bertema alam Indonesia.', emoji: '🎨' },
  { id: 2, title: 'Kunjungan Dokter Gratis', category: 'Kesehatan', date: '2024-11-10', desc: 'Pemeriksaan kesehatan rutin oleh tim dokter sukarelawan dari RS Harapan Kita.', emoji: '🏥' },
  { id: 3, title: 'Kelas Matematika Seru', category: 'Pendidikan', date: '2024-11-05', desc: 'Metode belajar matematika menyenangkan dengan game edukatif bersama guru sukarelawan.', emoji: '📐' },
  { id: 4, title: 'Turnamen Futsal Mini', category: 'Olahraga', date: '2024-10-28', desc: 'Pertandingan futsal antar kelompok usia untuk membangun sportivitas dan kerja tim.', emoji: '⚽' },
  { id: 5, title: 'Bazar Kerajinan Tangan', category: 'Sosial', date: '2024-10-20', desc: 'Anak-anak menjual hasil kerajinan tangan mereka sendiri dalam bazar amal komunitas.', emoji: '🎁' },
  { id: 6, title: 'Pelatihan Bahasa Inggris', category: 'Pendidikan', date: '2024-10-15', desc: 'Program kelas bahasa Inggris intensif bersama relawan dari luar negeri.', emoji: '📚' },
  { id: 7, title: 'Pentas Seni Tahunan', category: 'Seni & Budaya', date: '2024-10-01', desc: 'Pertunjukan tari, musik, dan drama yang menampilkan bakat luar biasa anak-anak panti.', emoji: '🎭' },
  { id: 8, title: 'Kerja Bakti Lingkungan', category: 'Sosial', date: '2024-09-22', desc: 'Bersih-bersih dan penghijauan lingkungan sekitar panti bersama warga.', emoji: '🌱' },
  { id: 9, title: 'Senam Pagi Bersama', category: 'Olahraga', date: '2024-09-15', desc: 'Rutinitas senam pagi setiap Minggu untuk menjaga kesehatan dan semangat anak-anak.', emoji: '🤸' },
];

export default function Activities() {
  const [activities, setActivities] = useState(staticActivities);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchActivities = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/activities');
        const data = await res.json();
        if (data.success && data.data.length > 0) {
          setActivities(data.data);
        }
      } catch {
        // use static data
      } finally {
        setLoading(false);
      }
    };
    fetchActivities();
  }, []);

  const filtered = activities.filter(a => {
    const matchCat = activeCategory === 'Semua' || a.category === activeCategory;
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.desc?.toLowerCase().includes(search.toLowerCase()) ||
      a.description?.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="py-20 bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-900 relative overflow-hidden">
        <div className="ornament w-72 h-72 bg-emerald-400 -top-20 -right-20" />
        <div className="ornament w-56 h-56 bg-teal-400 bottom-0 -left-10" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <p className="text-emerald-400 font-semibold text-sm uppercase tracking-widest mb-3">Keseharian Kami</p>
          <h1 className="font-display text-5xl lg:text-6xl font-black text-white mb-5">Kegiatan</h1>
          <p className="text-emerald-100/75 text-lg leading-relaxed max-w-xl mx-auto">
            Setiap hari adalah petualangan baru. Lihat bagaimana anak-anak kami belajar, berkreasi, dan tumbuh bersama.
          </p>
        </div>
      </section>

      {/* Filter & Search */}
      <section className="py-10 bg-cream border-b border-emerald-100 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full sm:w-72">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Cari kegiatan..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input-field pl-10 py-2.5 text-sm"
              />
            </div>
            {/* Categories */}
            <div className="flex gap-2 flex-wrap justify-center">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
                    activeCategory === cat
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-transparent shadow-md shadow-emerald-200'
                      : 'border-emerald-200 text-emerald-800 hover:border-emerald-400 bg-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-20">
              <div className="text-4xl mb-4 animate-bounce">⏳</div>
              <p className="text-slate-400 font-medium">Memuat kegiatan...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-slate-500 font-medium">Tidak ada kegiatan ditemukan</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((activity) => (
                <div key={activity.id} className="glass-card card-hover rounded-2xl overflow-hidden">
                  {/* Image area */}
                  <div className="h-48 bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center">
                    <span className="text-7xl">{activity.emoji || '📌'}</span>
                  </div>
                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
                        <Tag size={10} /> {activity.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-400 text-xs">
                        <Calendar size={10} /> {formatDate(activity.activity_date || activity.date)}
                      </span>
                    </div>
                    <h3 className="font-bold text-emerald-900 text-base mb-2 leading-snug">{activity.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">
                      {activity.desc || activity.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
          <p className="text-center text-slate-400 text-sm mt-8">
            Menampilkan {filtered.length} dari {activities.length} kegiatan
          </p>
        </div>
      </section>
    </div>
  );
}
