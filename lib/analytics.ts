// Simulamos una base de datos en memoria
globalThis.analyticsData = globalThis.analyticsData || {
  productViews: {} as Record<string, number>,
  searchTerms: {} as Record<string, number>,
};

export const AnalyticsStore = {
  // 1. Registrar una visita a un producto
  trackView: (productId: string) => {
    const current = globalThis.analyticsData.productViews[productId] || 0;
    globalThis.analyticsData.productViews[productId] = current + 1;
  },

  // 2. Registrar una búsqueda
  trackSearch: (term: string) => {
    const lowerTerm = term.toLowerCase().trim();
    if (!lowerTerm) return;
    const current = globalThis.analyticsData.searchTerms[lowerTerm] || 0;
    globalThis.analyticsData.searchTerms[lowerTerm] = current + 1;
  },

  // 3. Obtener los productos más vistos (Top 5)
  getTopProducts: () => {
    return Object.entries(globalThis.analyticsData.productViews)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);
  },

  // 4. Obtener lo más buscado (Top 5)
  getTopSearches: () => {
    return Object.entries(globalThis.analyticsData.searchTerms)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);
  }
};

// Hack para TypeScript con globalThis
declare global {
  var analyticsData: {
    productViews: Record<string, number>;
    searchTerms: Record<string, number>;
  };
}