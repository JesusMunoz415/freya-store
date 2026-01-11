import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Gomitas Explosivas',
    price: 45.00,
    category: 'Gomitas',
    image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=800&q=80',
    description: 'Mezcla vibrante de sabores frutales con toque ácido.',
    isNew: true,
  },
  {
    id: '2',
    name: 'Chocolates Menta',
    price: 120.50,
    category: 'Chocolates',
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80',
    description: 'Chocolate oscuro 70% cacao con centro de menta.',
  },
  {
    id: '3',
    name: 'Paleta Espiral',
    price: 35.00,
    category: 'Paletas',
    image: 'https://images.unsplash.com/photo-1575224300306-1b8da36134ec?auto=format&fit=crop&w=800&q=80',
    description: 'Clásica paleta de feria con colores psicodélicos.',
  },
  {
    id: '4',
    name: 'Malvaviscos Rosa',
    price: 25.00,
    category: 'Malvaviscos',
    // En data/products.ts, dentro del objeto con id: '4'
image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=800&q=80',
    description: 'Suaves y esponjosos, perfectos para chocolate.',
  },
  {
    id: '5',
    name: 'Caramelos Mix',
    price: 60.00,
    category: 'Caramelos',
    image: 'https://images.unsplash.com/photo-1514517604298-cf80e0fb7f90?auto=format&fit=crop&w=800&q=80',
    description: 'Artesanales con diseños florales.',
  },
];