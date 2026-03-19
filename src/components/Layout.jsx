import { Cat, Menu } from 'lucide-react';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col items-center bg-muv-bg">
      {/* Top Header */}
      <header className="w-full max-w-md md:max-w-2xl bg-white/80 backdrop-blur-md sticky top-0 z-50 px-5 py-4 flex justify-between items-center shadow-sm border-b border-muv-orange/10 transition-all">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-muv-orange to-[#FF7000] text-white p-2 rounded-2xl shadow-md rotate-[-5deg]">
            <Cat size={24} strokeWidth={2.5} />
          </div>
          <h1 className="text-xl font-extrabold bg-gradient-to-br from-muv-orange to-muv-pink bg-clip-text text-transparent transform translate-y-[1px]">
            Muvmuv Trip
          </h1>
        </div>
        <button className="text-muv-brown/60 hover:text-muv-orange transition-colors p-2 bg-muv-brown/5 rounded-full">
          <Menu size={20} />
        </button>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-md md:max-w-2xl flex-1 px-5 py-6 flex flex-col gap-6">
        {children}
      </main>

      <div className="h-12 w-full"></div>
    </div>
  );
}
