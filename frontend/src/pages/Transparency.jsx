import { useState } from 'react';
import { TrendingUp, PieChart, Download, DollarSign, ShoppingBag, Heart, BookOpen, Activity } from 'lucide-react';

const monthlyReports = [
  { month: 'November 2024', pemasukan: 45800000, pengeluaran: 38200000, donatur: 124 },
  { month: 'Oktober 2024', pemasukan: 52300000, pengeluaran: 41000000, donatur: 156 },
  { month: 'September 2024', pemasukan: 38900000, pengeluaran: 35600000, donatur: 98 },
  { month: 'Agustus 2024', pemasukan: 61200000, pengeluaran: 44300000, donatur: 187 },
  { month: 'Juli 2024', pemasukan: 49500000, pengeluaran: 39800000, donatur: 143 },
  { month: 'Juni 2024', pemasukan: 55700000, pengeluaran: 42100000, donatur: 168 },
];

const expenseCategories = [
  { label: 'Makan & Gizi', pct: 35, color: 'from-teal-400 to-emerald-500', icon: ShoppingBag, amount: 13370000 },
  { label: 'Pendidikan', pct: 28, color: 'from-blue-400 to-indigo-500', icon: BookOpen, amount: 10696000 },
  { label: 'Kesehatan', pct: 15, color: 'from-green-400 to-emerald-500', icon: Activity, amount: 5730000 },
  { label: 'Operasional', pct: 12, color: 'from-purple-400 to-violet-500', icon: Heart, amount: 4584000 },
  { label: 'Lain-lain', pct: 10, color: 'from-rose-400 to-pink-500', icon: DollarSign, amount: 3820000 },
];

const formatRp = (val) => 'Rp ' + Number(val).toLocaleString('id-ID');

export default function Transparency() {
  const [activeTab, setActiveTab] = useState('bulanan');
  const totalPemasukan = monthlyReports.reduce((s, r) => s + r.pemasukan, 0);
  const totalPengeluaran = monthlyReports.reduce((s, r) => s + r.pengeluaran, 0);
  const totalSaldo = totalPemasukan - totalPengeluaran;

  return (
    <div className="pt-24">
      <section className="py-20 bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-900 relative overflow-hidden">
        <div className="ornament w-72 h-72 bg-emerald-400 -top-20 -right-20" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <p className="text-emerald-400 font-semibold text-sm uppercase tracking-widest mb-3">Terbuka & Jujur</p>
          <h1 className="font-display text-5xl lg:text-6xl font-black text-white mb-5">Transparansi</h1>
          <p className="text-emerald-100/75 text-lg max-w-xl mx-auto">
            Kami berkomitmen mengelola setiap donasi dengan transparan dan bertanggung jawab.
          </p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Ringkasan Keuangan</h2>
            <p className="text-slate-500 mt-2 text-sm">6 Bulan Terakhir</p>
            <div className="divider"></div>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mb-10">
            {[
              { label: 'Total Pemasukan', value: totalPemasukan, icon: TrendingUp, grad: 'from-green-400 to-emerald-500', tc: 'text-green-700', bg: 'bg-green-50 border-green-100' },
              { label: 'Total Pengeluaran', value: totalPengeluaran, icon: ShoppingBag, grad: 'from-teal-400 to-red-500', tc: 'text-teal-700', bg: 'bg-teal-50 border-teal-100' },
              { label: 'Saldo Saat Ini', value: totalSaldo, icon: DollarSign, grad: 'from-blue-400 to-indigo-500', tc: 'text-blue-700', bg: 'bg-blue-50 border-blue-100' },
            ].map(({ label, value, icon: Icon, grad, tc, bg }) => (
              <div key={label} className={`glass-card card-hover rounded-2xl p-6 border ${bg}`}>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon size={20} className="text-white" />
                </div>
                <p className="text-slate-500 text-sm font-medium mb-1">{label}</p>
                <p className={`text-xl font-black ${tc}`}>{formatRp(value)}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-3 mb-8">
            {['bulanan', 'alokasi'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg'
                    : 'bg-white border border-emerald-200 text-emerald-800 hover:border-emerald-400'
                }`}>
                {tab === 'bulanan' ? '📅 Laporan Bulanan' : '🥧 Alokasi Dana'}
              </button>
            ))}
          </div>

          {activeTab === 'bulanan' && (
            <div className="glass-card rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between p-6 border-b border-emerald-100">
                <h3 className="font-bold text-emerald-900">Laporan Keuangan Bulanan</h3>
                <button className="btn-outline text-sm py-2 px-4"><Download size={14} /> Unduh PDF</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-emerald-50">
                    <tr>
                      {['Bulan', 'Pemasukan', 'Pengeluaran', 'Saldo', 'Donatur'].map(h => (
                        <th key={h} className="text-left p-4 text-emerald-900 font-bold text-xs uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {monthlyReports.map((row, i) => {
                      const saldo = row.pemasukan - row.pengeluaran;
                      return (
                        <tr key={row.month} className={`border-t border-emerald-50 hover:bg-emerald-50/50 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                          <td className="p-4 font-semibold text-emerald-900">{row.month}</td>
                          <td className="p-4 text-green-700 font-semibold">{formatRp(row.pemasukan)}</td>
                          <td className="p-4 text-teal-700 font-semibold">{formatRp(row.pengeluaran)}</td>
                          <td className="p-4 font-bold text-green-600">{formatRp(saldo)}</td>
                          <td className="p-4"><span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2 py-1 rounded-full">{row.donatur} orang</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'alokasi' && (
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-bold text-emerald-900 mb-6 flex items-center gap-2"><PieChart size={18} className="text-emerald-600" /> Alokasi Pengeluaran</h3>
                <div className="space-y-4">
                  {expenseCategories.map(({ label, pct, color, icon: Icon, amount }) => (
                    <div key={label}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center`}><Icon size={12} className="text-white" /></div>
                          <span className="text-sm font-semibold text-slate-700">{label}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-bold text-emerald-800">{pct}%</span>
                          <span className="text-xs text-slate-400 ml-2">{formatRp(amount)}</span>
                        </div>
                      </div>
                      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full bg-gradient-to-r ${color}`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-5">
                <div className="glass-card rounded-2xl p-6 bg-emerald-50 border border-emerald-100">
                  <h3 className="font-bold text-emerald-900 mb-4">Prinsip Pengelolaan Dana</h3>
                  <ul className="space-y-3 text-sm text-slate-600">
                    {['100% donasi untuk kebutuhan anak','Audit keuangan tahunan oleh akuntan publik','Laporan bulanan tersedia untuk umum','Setiap pengeluaran disertai bukti kwitansi','Tidak ada potongan biaya administrasi'].map(item => (
                      <li key={item} className="flex items-start gap-3"><span className="text-green-500">✅</span>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="font-bold text-emerald-900 mb-3">Laporan Lengkap</h3>
                  <div className="space-y-2">
                    {['Laporan Q3 2024','Laporan Q2 2024','Laporan Q1 2024','Laporan Tahunan 2023'].map(doc => (
                      <button key={doc} className="w-full flex items-center justify-between p-3 bg-emerald-50 hover:bg-emerald-100 rounded-xl border border-emerald-100 transition-colors text-sm">
                        <span className="font-medium text-emerald-900">📄 {doc}</span>
                        <Download size={14} className="text-emerald-600" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
