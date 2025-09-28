export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-10 grid gap-6 sm:grid-cols-3">
        <div>
          <div className="text-white font-bold text-lg mb-2">Book Reader IPR Portal</div>
          <p className="text-sm opacity-80">A modern platform to manage Intellectual Property Rights for digital books with secure storage and user token access.</p>
        </div>
        <div>
          <div className="text-white font-semibold mb-2">Links</div>
          <ul className="space-y-1 text-sm">
            <li><a className="hover:text-white" href="/">Home</a></li>
            <li><a className="hover:text-white" href="/admin">Admin Panel</a></li>
            <li><a className="hover:text-white" href="/user">User Panel</a></li>
          </ul>
        </div>
        <div>
          <div className="text-white font-semibold mb-2">Legal</div>
          <p className="text-sm opacity-80">Uploads must be non-copyrighted. Admins must certify this when uploading. See README for details.</p>
        </div>
      </div>
      <div className="border-t border-slate-700 py-4 text-center text-xs">© {new Date().getFullYear()} Book Reader IPR. All rights reserved.</div>
    </footer>
  )
}
