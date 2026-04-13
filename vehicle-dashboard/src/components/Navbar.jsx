import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 accent-gradient rounded-xl flex items-center justify-center text-white shadow-lg shadow-teal-100 group-hover:rotate-6 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Nexus<span className="text-teal-500">Dash</span>
            </span>
          </Link>
          
          <div className="flex items-center space-x-10">
            <div className="hidden md:flex items-center space-x-8 text-sm font-semibold">
              <Link href="/" className="text-slate-500 hover:text-teal-600 transition-colors">Inventory</Link>
              <Link href="/form" className="text-slate-500 hover:text-teal-600 transition-colors">Registration</Link>
            </div>
            <Link href="/form" className="accent-gradient text-white px-6 py-2.5 rounded-2xl text-sm font-bold shadow-md shadow-teal-100 hover:shadow-lg hover:shadow-teal-200 transition-all active:scale-95">
              Launch Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
