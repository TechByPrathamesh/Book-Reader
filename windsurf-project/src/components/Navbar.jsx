import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  const linkCls = ({ isActive }) => `px-3 py-2 rounded-md text-sm font-semibold ${isActive ? 'text-white bg-indigo-600' : 'text-slate-600 hover:text-slate-900'}`
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-white/30">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-extrabold text-xl">
          <span className="h-8 w-8 rounded bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 inline-block" />
          <span>Book Reader IPR Portal</span>
        </Link>
        <nav className="flex items-center gap-2">
          <NavLink to="/" className={linkCls}>Home</NavLink>
          <NavLink to="/admin" className={linkCls}>Admin</NavLink>
          <NavLink to="/user" className={linkCls}>User</NavLink>
        </nav>
      </div>
    </header>
  )
}
