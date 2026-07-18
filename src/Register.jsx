import { useState } from 'react'
import { Link } from 'react-router-dom'
import { User, Mail, Lock, Eye, EyeOff, Home, ArrowRight,  } from 'lucide-react'
import logo from './assets/trift.png'

function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agree: false,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(form)
    // TODO: sambungkan ke proses register (API/backend)
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white px-6 py-3 flex items-center justify-between shadow-sm">
        <Link to="/">
          <img src={logo} alt="ThriftYuk" className="h-8" />
        </Link>
        <Link to="/" className="text-slate-700 hover:text-slate-900">
          <Home className="w-5 h-5" />
        </Link>
      </nav>

      {/* Konten utama */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-10 gap-6">
        <div className="w-full max-w-sm">
          {/* Card form register */}
          <div className="bg-white rounded-2xl shadow-md p-7">
            <h2 className="text-xl font-bold text-slate-900 text-center">Buat Akun Baru</h2>
            <p className="text-xs text-slate-500 text-center mt-1 mb-6">
              Bergabunglah dengan komunitas fashion berkelanjutan kami.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Nama Lengkap */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-800 mb-1">
                  Nama Lengkap
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Alamat Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-800 mb-1">
                  Alamat Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="nama@email.com"
                    className="w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Kata Sandi */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-800 mb-1">
                  Kata Sandi
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Konfirmasi Kata Sandi */}
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-800 mb-1">
                  Konfirmasi Kata Sandi
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Setuju Syarat & Ketentuan */}
              <div className="flex items-start gap-2">
                <input
                  id="agree"
                  name="agree"
                  type="checkbox"
                  checked={form.agree}
                  onChange={handleChange}
                  className="mt-0.5 w-4 h-4 rounded border-slate-300 text-blue-900 focus:ring-blue-900"
                  required
                />
                <label htmlFor="agree" className="text-xs text-slate-500 leading-relaxed">
                  Saya menyetujui{' '}
                  <a href="#" className="text-blue-700 font-medium hover:underline">
                    Syarat & Ketentuan
                  </a>{' '}
                  serta{' '}
                  <a href="#" className="text-blue-700 font-medium hover:underline">
                    Kebijakan Privasi
                  </a>{' '}
                  Nama Toko.
                </label>
              </div>

              {/* Tombol Daftar */}
              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                Daftar Sekarang
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Sudah punya akun */}
            <p className="text-center text-sm text-slate-500 mt-5">
              Sudah punya akun?{' '}
              <Link to="/" className="text-blue-700 font-medium hover:underline">
                Masuk di sini
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-100 py-6 text-center text-sm text-slate-500">
        <p className="font-bold text-slate-800 mb-2">TriftYuk!</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#" className="hover:text-slate-700">Tentang Kami</a>
          <a href="#" className="hover:text-slate-700">Kebijakan Privasi</a>
          <a href="#" className="hover:text-slate-700">Syarat & Ketentuan</a>
          <a href="#" className="hover:text-slate-700">Hubungi Kami</a>
        </div>
        <p className="mt-2">© 2024 Nama Toko. Sustainable Fashion Marketplace.</p>
      </footer>
    </div>
  )
}

export default Register