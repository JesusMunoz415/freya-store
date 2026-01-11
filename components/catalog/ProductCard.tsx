import Image from 'next/image';
import Link from 'next/link'; // <--- IMPORTANTE: Importar Link
import { Product } from '@/types';
import { formatCurrency } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    // Envolvemos todo en Link apuntando a la ruta dinámica
    <Link href={`/products/${product.id}`} className="group block h-full">
      <div className="relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-pink-100 overflow-hidden flex flex-col h-full">
        {/* ... (El resto de tu código se queda IGUAL, solo cambiamos el div contenedor por Link y el className) ... */}
          
          {/* Badge de Nuevo */}
          {product.isNew && (
            <span className="absolute top-3 left-3 z-10 bg-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm">
              ¡Nuevo!
            </span>
          )}

          {/* Imagen */}
          <div className="relative aspect-square overflow-hidden bg-pink-50">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>

          {/* Info */}
          <div className="p-5 flex flex-col flex-grow">
            <p className="text-xs font-bold text-pink-500 mb-1 uppercase tracking-wider">
              {product.category}
            </p>
            <h3 className="text-lg font-bold text-gray-800 mb-2 leading-tight group-hover:text-pink-600 transition-colors">
              {product.name}
            </h3>
            <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-grow">
              {product.description}
            </p>
            
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-pink-50">
              <span className="text-xl font-bold text-gray-900">
                {formatCurrency(product.price)}
              </span>
              {/* Cambiamos el button por un div visual, ya que Link maneja el clic */}
              <div className="w-10 h-10 flex items-center justify-center bg-pink-100 text-pink-600 rounded-full group-hover:bg-pink-500 group-hover:text-white transition-colors">
                +
              </div>
            </div>
          </div>
      </div>
    </Link>
  );
};