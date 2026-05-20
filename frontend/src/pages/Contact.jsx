import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';

const contactInfo = [
  { icon: MapPin, label: 'Alamat', value: 'Jl. Kasih Sayang No. 12, Kec. Sejahtera, Kota Harapan, 12345' },
  { icon: Phone, label: 'Telepon', value: '(021) 1234-5678' },
  { icon: Mail, label: 'Email', value: 'info@cahayakasih.org' },
  { icon: Clock, label: 'Jam Operasional', value: 'Senin–Sabtu: 08.00–17.00 WIB' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.message) {
      setError('Nama, email, dan pesan wajib diisi.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setError(data.message || 'Gagal mengirim pesan.');
      }
    } catch {
      setError('Tidak dapat terhubung ke server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="py-20 bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-900 relative overflow-hidden">
        <div className="ornament w-72 h-72 bg-emerald-400 -top-20 -right-20" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <p className="text-emerald-400 font-semibold text-sm uppercase tracking-widest mb-3">Hubungi Kami</p>
          <h1 className="font-display text-5xl lg:text-6xl font-black text-white mb-5">Kontak</h1>
          <p className="text-emerald-100/75 text-lg max-w-xl mx-auto">
            Ada pertanyaan, ingin berkolaborasi, atau sekadar menyapa? Kami selalu senang mendengar dari Anda.
          </p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-5">
              <div className="glass-card rounded-3xl p-7">
                <h2 className="font-display text-xl font-bold text-emerald-900 mb-6">Informasi Kontak</h2>
                <div className="space-y-5">
                  {contactInfo.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex gap-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shrink-0 shadow-md shadow-emerald-200/50">
                        <Icon size={18} className="text-white" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-0.5">{label}</p>
                        <p className="text-slate-600 text-sm leading-relaxed">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="glass-card rounded-3xl overflow-hidden">
                <div className="h-52 bg-gradient-to-br from-emerald-100 to-teal-100 flex flex-col items-center justify-center">
                  <div className="text-5xl mb-3">🗺️</div>
                  <p className="text-emerald-800 font-semibold text-sm">Panti Asuhan Dapur yatim indonesia</p>
                  <p className="text-slate-500 text-xs mt-1">Kota Harapan, Indonesia</p>
                </div>
                <div className="p-4">
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                    className="btn-outline w-full justify-center text-sm py-2.5">
                    🧭 Buka di Google Maps
                  </a>
                </div>
              </div>

              {/* Social Media */}
              <div className="glass-card rounded-3xl p-6">
                <h3 className="font-bold text-emerald-900 mb-4">Ikuti Kami</h3>
                <div className="space-y-3">
                  {[
                    { label: '📸 Instagram', handle: '@', color: 'bg-pink-50 border-pink-100 text-pink-700' },
                    { label: '👥 Facebook', handle: 'Dapur Yatim', color: 'bg-blue-50 border-blue-100 text-blue-700' },
                    { label: '▶️ YouTube', handle: '', color: 'bg-red-50 border-red-100 text-red-700' },
                  ].map(({ label, handle, color }) => (
                    <div key={label} className={`flex items-center justify-between p-3 rounded-xl border ${color} text-sm`}>
                      <span className="font-semibold">{label}</span>
                      <span className="text-xs opacity-70">{handle}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="glass-card rounded-3xl p-8">
                <h2 className="font-display text-2xl font-bold text-emerald-900 mb-2">Kirim Pesan</h2>
                <p className="text-slate-500 text-sm mb-6">Kami akan membalas pesan Anda dalam 1×24 jam.</p>

                {success && (
                  <div className="flex items-start gap-3 bg-green-50 border border-green-200 text-green-800 rounded-2xl p-5 mb-5">
                    <CheckCircle size={20} className="text-green-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Pesan Terkirim! 🎉</p>
                      <p className="text-xs mt-1 text-green-700">Terima kasih telah menghubungi kami. Tim kami akan segera membalas pesan Anda.</p>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-5 text-sm">
                    <AlertCircle size={16} className="shrink-0" /> {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-emerald-900 mb-2">Nama *</label>
                      <input name="name" value={form.name} onChange={handleChange} className="input-field" placeholder="Nama Anda" required />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-emerald-900 mb-2">Email *</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} className="input-field" placeholder="email@anda.com" required />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-emerald-900 mb-2">Subjek</label>
                    <select name="subject" value={form.subject} onChange={handleChange} className="input-field">
                      <option value="">Pilih subjek...</option>
                      <option value="Donasi">Pertanyaan Donasi</option>
                      <option value="Kolaborasi">Kerjasama & Kolaborasi</option>
                      <option value="Relawan">Menjadi Relawan</option>
                      <option value="Kunjungan">Kunjungan ke Panti</option>
                      <option value="Umum">Pertanyaan Umum</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-emerald-900 mb-2">Pesan *</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={6}
                      className="input-field resize-none" placeholder="Tuliskan pesan Anda di sini..." required />
                  </div>

                  <button type="submit" disabled={loading}
                    className="btn-primary w-full justify-center text-base py-4">
                    {loading ? '⏳ Mengirim...' : <><Send size={16} /> Kirim Pesan</>}
                  </button>
                </form>

                {/* FAQ quick links */}
                <div className="mt-8 pt-6 border-t border-emerald-100">
                  <p className="text-xs font-bold text-emerald-900 uppercase tracking-wider mb-3">Pertanyaan Umum</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {['Cara berdonasi?','Bisa jadi relawan?','Prosedur adopsi?','Laporan keuangan?'].map(q => (
                      <div key={q} className="text-xs text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2 border border-emerald-100 cursor-pointer hover:bg-emerald-100 transition-colors">
                        ❓ {q}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
