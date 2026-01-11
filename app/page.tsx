import { products } from '@/data/products';
import { CatalogBrowser } from '@/components/catalog/CatalogBrowser';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-white py-12 px-4 border-b border-pink-100">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 mb-4">
            Dulcería Freya
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explora nuestro catálogo de sabores mágicos.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8">
        {/* Aquí insertamos nuestro nuevo componente interactivo */}
        <CatalogBrowser initialProducts={products} />
      </section>
    </main>
  );
}