
import React from 'react';
import { Category, Product, Extra, Store } from './types';

export const EXTRAS: Extra[] = [
  { id: 'ex1', name: 'Leche Nido Extra', price: 3000 },
  { id: 'ex2', name: 'Leche Condensada Extra', price: 2000 },
  { id: 'ex3', name: 'M&Ms', price: 5000 },
  { id: 'ex4', name: 'Oreo troceada', price: 4000 },
  { id: 'ex5', name: 'Nutella (Shot)', price: 7000 },
];

export const STORES: Store[] = [
  {
    id: 's1',
    name: 'Stop Top Açaí & Hamburguería',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&q=80&fit=crop',
    categories: [Category.ACAI, Category.HAMBURGUESAS, Category.PORCIONES],
    rating: 4.8,
    eta: '25-40 min',
    deliveryFee: 5000,
    isOpen: true,
    address: 'Saltos del Guairá',
    phone: '595981000000'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p2',
    storeId: 's1',
    name: 'Açaí Dulce Tentación',
    description: 'Leche condensada, Frutilla, Banana, Oreo, Dulce de leche, Extra leche Nido.',
    category: Category.ACAI,
    image: 'https://i.ibb.co/Lzprw0wz/a-ai.png',
    variants: [
      { name: 'Especial', price: 50000 }
    ],
    supportsExtras: true,
    available: true,
    tags: ['Recomendado']
  },
  {
    id: 'p5',
    storeId: 's1',
    name: 'Barca Especial M',
    description: 'Leche Nido, Leche condensada, Banana, Kiwi, Nutella, Rocklets, Cookies, Paçoca y Granola.',
    category: Category.ACAI,
    image: 'https://i.ibb.co/Lzprw0wz/a-ai.png',
    variants: [{ name: 'M', price: 75000 }],
    supportsExtras: true,
    tags: ['Especial'],
    available: true
  },
  {
    id: 'p1',
    storeId: 's1',
    name: 'Bandeja Tradicional + Nutella GG',
    description: 'Leche Nido, Leche condensada, Granola, Banana, Frutilla, Nutella.',
    category: Category.ACAI,
    image: 'https://i.ibb.co/Lzprw0wz/a-ai.png',
    variants: [{ name: 'GG', price: 50000 }],
    supportsExtras: true,
    tags: ['Económico'],
    available: true
  },
  {
    id: 'p4',
    storeId: 's1',
    name: 'COMBO FRONTERA 🇧🇷🇵🇾',
    description: '03 BIG TRADICIONAL 🥰🍟 + 01 PORCIÓN DE PAPAS FRITAS + SALSAS Y KETCHUP 🤩',
    category: Category.HAMBURGUESAS,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80&fit=crop',
    variants: [{ name: 'Combo Especial', price: 78000 }],
    supportsExtras: false,
    available: true,
    tags: ['Promoción']
  }
];

export const Icons = {
  Home: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  Search: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
  Cart: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>,
  Orders: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="8" x2="16" y1="10" y2="10"/><line x1="8" x2="16" y1="14" y2="14"/></svg>,
  ChevronRight: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m9 18 6-6-6-6"/></svg>,
  Minus: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12h14"/></svg>,
  Plus: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12h14"/><path d="M12 5v14"/></svg>,
  Trash: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>,
  Whatsapp: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-11.7c.9 0 1.8.1 2.6.3l5.1-1.1-1.1 5.1c.3.8.4 1.7.4 2.6Z"/></svg>,
  Heart: ({ filled, ...props }: any) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>,
  Clock: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  User: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  MapPin: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
  Check: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="20 6 9 17 4 12"/></svg>,
};
