import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <div className="relative container mx-auto px-4 py-24 grid lg:grid-cols-2 gap-10 items-center text-white">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Book Reader IPR Portal</h1>
            <p className="mt-4 text-white/90 text-lg">Manage digital books, rights, and user access with a token system. Secure uploads, beautiful UI, and mobile-friendly design.</p>
            <div className="mt-8 flex gap-3">
              <Link className="btn btn-secondary" to="/admin">Admin Login</Link>
              <Link className="btn btn-primary" to="/user">User Login</Link>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="rounded-3xl border border-white/30 bg-white/10 backdrop-blur p-6">
              <img alt="hero" className="rounded-2xl" src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {title: 'Secure Storage', desc: 'Files stored in Supabase Storage with access rules.'},
            {title: 'Token Tracking', desc: 'Each book grants 5 tokens per user with deductions.'},
            {title: 'Admin Controls', desc: 'Upload PDFs/ePubs with non-copyright disclaimer.'},
          ].map((f, i) => (
            <div key={i} className="card p-6">
              <div className="h-10 w-10 rounded bg-gradient-to-r from-teal-500 to-indigo-500 mb-4" />
              <div className="font-semibold text-lg">{f.title}</div>
              <div className="text-slate-600 mt-2">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
