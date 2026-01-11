'use server'

import { AnalyticsStore } from "@/lib/analytics";

export async function logSearch(term: string) {
  // Solo guardamos si tiene más de 2 letras para evitar basura
  if (term.length > 2) {
    AnalyticsStore.trackSearch(term);
  }
}