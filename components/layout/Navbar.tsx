import Link from 'next/link';

export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
          Freya
        </Link>

        {/* Enlaces de Navegación */}
        <div className="flex gap-6">
          <Link href="/" className="text-gray-600 hover:text-pink-500 font-medium transition-colors">
            Catálogo
          </Link>
          <span className="text-gray-400 cursor-not-allowed" title="Próximamente">
            Ofertas
          </span>
          <span className="text-gray-400 cursor-not-allowed" title="Próximamente">
            Contacto
          </span>
        </div>
      </div>
    </nav>
  );
};