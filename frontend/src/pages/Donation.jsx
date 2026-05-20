import { useState } from 'react';
import { Heart, CreditCard, Building2, Wallet, CheckCircle, Copy, AlertCircle } from 'lucide-react';

const presetAmounts = [25000, 50000, 100000, 250000, 500000, 1000000];
const paymentMethods = [
  { id: 'transfer', label: 'Transfer Bank', icon: Building2 },
  { id: 'ewallet', label: 'E-Wallet', icon: Wallet },
  { id: 'kartu', label: 'Kartu Kredit', icon: CreditCard },
];
const bankAccounts = [
  { bank: 'Bank BCA', no: '1234 5678 90', an: 'Yayasan Cahaya Kasih' },
  { bank: 'Bank BNI', no: '0987 6543 21', an: 'Yayasan Cahaya Kasih' },
  { bank: 'Bank Mandiri', no: '1122 3344 5566', an: 'Yayasan Cahaya Kasih' },
];

function formatRupiah(val) {
  if (!val) return '';
  return 'Rp ' + Number(val).toLocaleString('id-ID');
}

export default function Donation() {
  const [form, setForm] = useState({
    donor_name: '', email: '', phone: '', amount: '', payment_method: 'transfer', message: ''
  });
  const [customAmount, setCustomAmount] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [copiedBank, setCopiedBank] = useState('');

  const handlePreset = (amount) => {
    setSelectedPreset(amount);
    setCustomAmount(false);
    setForm(f => ({ ...f, amount: String(amount) }));
  };

  const handleCustom = () => {
    setSelectedPreset(null);
    setCustomAmount(true);
    setForm(f => ({ ...f, amount: '' }));
  };

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const copyToClipboard = (text, bank) => {
    navigator.clipboard.writeText(text.replace(/\s/g, ''));
    setCopiedBank(bank);
    setTimeout(() => setCopiedBank(''), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.donor_name || !form.email || !form.amount) {
      setError('Nama, email, dan jumlah donasi wajib diisi.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, amount: Number(form.amount) }),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setForm({ donor_name: '', email: '', phone: '', amount: '', payment_method: 'transfer', message: '' });
        setSelectedPreset(null);
      } else {
        setError(data.message || 'Terjadi kesalahan. Coba lagi.');
      }
    } catch {
      setError('Tidak dapat terhubung ke server. Pastikan backend berjalan.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="pt-24 min-h-screen bg-cream flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center glass-card rounded-3xl p-12">
          <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-200">
            <CheckCircle size={36} className="text-white" />
          </div>
          <h2 className="font-display text-3xl font-bold text-emerald-900 mb-3">Terima Kasih! 🙏</h2>
          <p className="text-slate-500 mb-4 leading-relaxed">
            Donasi Anda senilai <strong className="text-emerald-700">{formatRupiah(form.amount || 0)}</strong> telah kami catat.
            Kami akan segera menghubungi Anda untuk konfirmasi.
          </p>
          <p className="text-sm text-emerald-600 font-medium mb-8">
            Donasi Anda akan membawa senyum bagi anak-anak kami ❤️
          </p>
          <button onClick={() => setSuccess(false)} className="btn-primary w-full justify-center">
            <Heart size={16} className="fill-white" /> Donasi Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="py-20 bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-900 relative overflow-hidden">
        <div className="ornament w-72 h-72 bg-emerald-400 -top-20 -right-20" />
        <div className="ornament w-56 h-56 bg-teal-400 bottom-0 -left-10" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <p className="text-emerald-400 font-semibold text-sm uppercase tracking-widest mb-3">Berbagi Kebaikan</p>
          <h1 className="font-display text-5xl lg:text-6xl font-black text-white mb-5">Donasi</h1>
          <p className="text-emerald-100/75 text-lg leading-relaxed max-w-xl mx-auto">
            Setiap rupiah yang Anda sumbangkan memberi dampak nyata bagi kehidupan anak-anak panti asuhan kami.
          </p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form - 3 cols */}
            <div className="lg:col-span-3">
              <div className="glass-card rounded-3xl p-8">
                <h2 className="font-display text-2xl font-bold text-emerald-900 mb-6">Form Donasi</h2>

                {error && (
                  <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-5 text-sm">
                    <AlertCircle size={16} className="shrink-0" /> {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name & Email */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-emerald-900 mb-2">Nama Lengkap *</label>
                      <input name="donor_name" value={form.donor_name} onChange={handleChange} className="input-field" placeholder="Nama Anda" required />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-emerald-900 mb-2">Email *</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} className="input-field" placeholder="email@anda.com" required />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-emerald-900 mb-2">Nomor HP</label>
                    <input name="phone" value={form.phone} onChange={handleChange} className="input-field" placeholder="08xx-xxxx-xxxx" />
                  </div>

                  {/* Amount */}
                  <div>
                    <label className="block text-sm font-semibold text-emerald-900 mb-3">Jumlah Donasi *</label>
                    <div className="grid grid-cols-3 gap-3 mb-3">
                      {presetAmounts.map(amt => (
                        <button key={amt} type="button" onClick={() => handlePreset(amt)}
                          className={`amount-btn ${selectedPreset === amt ? 'active' : ''}`}>
                          {formatRupiah(amt)}
                        </button>
                      ))}
                      <button type="button" onClick={handleCustom}
                        className={`amount-btn col-span-3 ${customAmount ? 'active' : ''}`}>
                        ✏️ Nominal Lain
                      </button>
                    </div>
                    {customAmount && (
                      <input
                        name="amount" type="number" value={form.amount} onChange={handleChange}
                        className="input-field" placeholder="Masukkan nominal (contoh: 75000)" min="1000"
                      />
                    )}
                    {form.amount && (
                      <p className="text-emerald-700 text-sm font-semibold mt-2">
                        💰 Total: {formatRupiah(form.amount)}
                      </p>
                    )}
                  </div>

                  {/* Payment Method */}
                  <div>
                    <label className="block text-sm font-semibold text-emerald-900 mb-3">Metode Pembayaran</label>
                    <div className="grid grid-cols-3 gap-3">
                      {paymentMethods.map(({ id, label, icon: Icon }) => (
                        <button key={id} type="button"
                          onClick={() => setForm(f => ({ ...f, payment_method: id }))}
                          className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all text-xs font-semibold ${
                            form.payment_method === id
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                              : 'border-emerald-100 bg-white text-slate-500 hover:border-emerald-300'
                          }`}>
                          <Icon size={22} />
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-emerald-900 mb-2">Pesan (opsional)</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={3}
                      className="input-field resize-none" placeholder="Tuliskan pesan atau doa Anda untuk anak-anak..." />
                  </div>

                  <button type="submit" disabled={loading} className="btn-primary w-full justify-center text-base py-4">
                    {loading ? '⏳ Memproses...' : <><Heart size={18} className="fill-white" /> Kirim Donasi</>}
                  </button>
                </form>
              </div>
            </div>

            {/* Info - 2 cols */}
            <div className="lg:col-span-2 space-y-5">
              {/* Bank Info */}
              <div className="glass-card rounded-3xl p-6">
                <h3 className="font-bold text-emerald-900 mb-4 flex items-center gap-2">
                  <Building2 size={18} className="text-emerald-600" /> Rekening Bank
                </h3>
                <div className="space-y-4">
                  {bankAccounts.map(({ bank, no, an }) => (
                    <div key={bank} className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                      <p className="font-bold text-emerald-900 text-sm mb-1">{bank}</p>
                      <div className="flex items-center justify-between">
                        <p className="font-mono text-base font-black text-emerald-800">{no}</p>
                        <button onClick={() => copyToClipboard(no, bank)}
                          className="text-emerald-500 hover:text-emerald-700 transition-colors ml-2">
                          {copiedBank === bank
                            ? <CheckCircle size={16} className="text-green-500" />
                            : <Copy size={16} />}
                        </button>
                      </div>
                      <p className="text-slate-500 text-xs mt-1">a.n. {an}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why donate */}
              <div className="rounded-3xl p-6 bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                <h3 className="font-bold mb-4">Dampak Donasi Anda</h3>
                <ul className="space-y-3 text-sm">
                  {[
                    { amount: 'Rp 25.000', for: 'Kebutuhan makan 1 hari' },
                    { amount: 'Rp 100.000', for: 'Perlengkapan belajar' },
                    { amount: 'Rp 250.000', for: 'Biaya kesehatan bulanan' },
                    { amount: 'Rp 500.000', for: 'Beasiswa 1 bulan' },
                    { amount: 'Rp 1.000.000', for: 'Operasional panti 3 hari' },
                  ].map(({ amount, for: forWhat }) => (
                    <li key={amount} className="flex justify-between items-center border-b border-white/20 pb-2 last:border-0">
                      <span className="font-bold text-emerald-200">{amount}</span>
                      <span className="text-white/80 text-xs">{forWhat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Trust badges */}
              <div className="glass-card rounded-2xl p-5">
                <p className="text-xs font-bold text-emerald-900 mb-3 uppercase tracking-wider">Terpercaya & Transparan</p>
                <div className="space-y-2">
                  {['✅ Terdaftar resmi Kemensos RI', '✅ Laporan keuangan terbuka', '✅ Donasi 100% untuk anak', '✅ Konfirmasi via email'].map(item => (
                    <p key={item} className="text-xs text-slate-600">{item}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
