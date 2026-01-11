import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products } from '@/data/products';
import { formatCurrency } from '@/lib/utils';
import { AnalyticsStore } from '@/lib/analytics'; // <--- Importar

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  // 👁️ SENSOR ACTIVADO: Registramos la visita
  // Esto debe ir ANTES del return
  AnalyticsStore.trackView(id);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Botón Flotante para regresar */}
      <Link 
        href="/" 
        className="inline-flex items-center text-gray-500 hover:text-pink-500 mb-6 transition-colors font-medium"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
        </svg>
        Volver al Catálogo
      </Link>

      <div className="bg-white rounded-3xl shadow-sm border border-pink-100 overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          
          {/* Columna Izquierda: Imagen */}
          <div className="relative aspect-square md:aspect-auto md:h-[500px] bg-pink-50">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Columna Derecha: Detalles */}
          <div className="p-8 md:p-12">
            <div className="mb-6">
              <span className="inline-block bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
                {product.category}
              </span>
              <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
                {product.name}
              </h1>
              <p className="text-2xl text-gray-400 font-medium">
                {formatCurrency(product.price)}
              </p>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed mb-8 border-t border-gray-100 pt-6">
              {product.description}
              <br /><br />
              Este producto forma parte de nuestro catálogo de exhibición. Estamos trabajando para traerte los mejores sabores muy pronto.
            </p>

            {/* ZONA DE ACCIONES */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                disabled
                className="flex-1 bg-gray-100 text-gray-400 font-bold py-4 rounded-xl cursor-not-allowed border border-gray-200"
              >
                Próximamente Disponible
              </button>
              
              <button className="px-6 py-4 border-2 border-gray-100 text-gray-300 rounded-xl hover:border-pink-200 hover:text-pink-300 transition-colors">
                ❤️
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}