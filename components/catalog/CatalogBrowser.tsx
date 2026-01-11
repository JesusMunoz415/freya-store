"use client";

import { useState, useEffect } from 'react'; // Imports unificados
import { Product } from '@/types';
import { ProductCard } from './ProductCard';
import { logSearch } from '@/app/actions'; // Importamos la Server Action

interface CatalogBrowserProps {
  initialProducts: Product[];
}

const CATEGORIES = ["Todos", "Gomitas", "Chocolates", "Paletas", "Malvaviscos"];

export const CatalogBrowser = ({ initialProducts }: CatalogBrowserProps) => {
  const [filter, setFilter] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");

  // Lógica de filtrado en tiempo real
  const filteredProducts = initialProducts.filter((product) => {
    const matchesCategory = filter === "Todos" || product.category === filter;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // 👁️ SENSOR DE BÚSQUEDA (Analíticas)
  // Detecta qué buscan los usuarios, pero espera 1 seg para no registrar errores de dedo
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.length > 2) { // Solo registrar si escriben más de 2 letras
        logSearch(searchTerm);
      }
    }, 1000);

    return () => clearTimeout(timer); // Limpiar timer si sigue escribiendo
  }, [searchTerm]);

  return (
    <div className="space-y-8">
      {/* Controles de Búsqueda y Filtro */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-pink-50">
        
        {/* Filtro de Categorías */}
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                filter === cat
                  ? "bg-pink-500 text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-pink-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Barra de Búsqueda */}
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Buscar dulce..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
          />
          <svg
            className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Grid de Resultados */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">No encontramos dulces con esa descripción 😢</p>
          <button 
            onClick={() => {setFilter("Todos"); setSearchTerm("")}}
            className="mt-4 text-pink-500 font-bold hover:underline"
          >
            Ver todos los productos
          </button>
        </div>
      )}
    </div>
  );
};