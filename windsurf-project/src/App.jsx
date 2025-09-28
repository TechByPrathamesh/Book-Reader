import { Routes, Route, Link } from 'react-router-dom'
import Landing from './pages/Landing.jsx'
import AdminPanel from './pages/AdminPanel.jsx'
import UserPanel from './pages/UserPanel.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-purple-50 to-fuchsia-50">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/user" element={<UserPanel />} />
          <Route path="*" element={<div className="container mx-auto p-6">Not Found. <Link className="text-indigo-600" to="/">Go Home</Link></div>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
