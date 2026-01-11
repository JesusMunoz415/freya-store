import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/data/products';
import { formatCurrency } from '@/lib/utils';
import { AnalyticsStore } from '@/lib/analytics'; // <--- Importante: Faltaba este import

export default function AdminPage() {
  // Obtener datos reales de analíticas
  const topViews = AnalyticsStore.getTopProducts();
  const topSearches = AnalyticsStore.getTopSearches();

  return (
    <div className="container mx-auto px-4 py-10 bg-gray-50 min-h-screen">
      
      {/* Encabezado del Dashboard */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Panel de Control</h1>
          <p className="text-gray-500">Gestiona el inventario de Dulcería Freya</p>
        </div>
        <button className="bg-pink-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-pink-700 transition-colors shadow-lg flex items-center gap-2">
          <span>+</span> Nuevo Producto
        </button>
      </div>

      {/* Tarjeta de Resumen (Stats) - La recuperé del código viejo para que no se pierda */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-400 text-sm font-bold uppercase">Total Productos</p>
          <p className="text-4xl font-extrabold text-gray-900 mt-2">{products.length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-400 text-sm font-bold uppercase">Categorías Activas</p>
          <p className="text-4xl font-extrabold text-pink-500 mt-2">5</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-400 text-sm font-bold uppercase">Estado del Sistema</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-xl font-bold text-gray-700">En Línea</span>
          </div>
        </div>
      </div>

      {/* SECCIÓN NUEVA: ANALÍTICAS EN TIEMPO REAL */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        
        {/* Gráfica 1: Productos Más Populares */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            🔥 Productos Más Vistos
          </h3>
          <div className="space-y-4">
            {topViews.length > 0 ? topViews.map(([id, views]) => {
              const product = products.find(p => p.id === id);
              if (!product) return null;
              // Calculamos porcentaje para la barra (asumiendo 20 como max visual simple)
              const width = Math.min((views / 20) * 100, 100); 
              
              return (
                <div key={id}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{product.name}</span>
                    <span className="font-bold text-pink-600">{views} vistas</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div 
                      className="bg-pink-500 h-2.5 rounded-full transition-all duration-500" 
                      style={{ width: `${width}%` }}
                    ></div>
                  </div>
                </div>
              );
            }) : (
              <p className="text-gray-400 text-sm italic">Aún no hay visitas registradas.</p>
            )}
          </div>
        </div>

        {/* Gráfica 2: Qué busca la gente */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            🔍 Términos de Búsqueda
          </h3>
          <div className="space-y-3">
             {topSearches.length > 0 ? topSearches.map(([term, count]) => (
                <div key={term} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-gray-600 capitalize">"{term}"</span>
                  <span className="bg-white px-3 py-1 rounded-lg text-xs font-bold shadow-sm border border-gray-100">
                    {count} veces
                  </span>
                </div>
             )) : (
                <p className="text-gray-400 text-sm italic">Nadie ha usado el buscador aún.</p>
             )}
          </div>
        </div>

      </div>
      {/* FIN SECCIÓN ANALÍTICAS */}

      {/* Tabla de Inventario */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-wider">Producto</th>
                <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-wider">Categoría</th>
                <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-wider">Precio</th>
                <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-pink-50/30 transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                        <Image 
                          src={product.image} 
                          alt={product.name} 
                          fill 
                          className="object-cover" 
                        />
                      </div>
                      <span className="font-bold text-gray-800">{product.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-bold uppercase">
                      {product.category}
                    </span>
                  </td>
                  <td className="p-4 font-medium text-gray-600">
                    {formatCurrency(product.price)}
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-gray-400 hover:text-pink-600 font-medium transition-colors text-sm">
                      Editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}