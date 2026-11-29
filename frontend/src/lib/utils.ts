import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMoney(amount: number | string): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(num);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + '...';
}

export function stripHtml(html: string): string {
  const div = document.createElement('div');
  div.innerHTML = html;
  return div.textContent || div.innerText || '';
}

import type { Product } from '../types';

export function getProductVariant(
  product: Product,
  variantId: number
): ProductVariant | undefined {
  return product.variants.find((v) => v.id === variantId);
}

export function getProductImage(
  product: Product,
  position: number = 1
): ProductImage | undefined {
  return product.images.find((img) => img.position === position);
}

export function getCollectionsWithProducts(
  collections: Collection[],
  products: Product[]
): Collection[] {
  return collections.map((collection) => {
    const collectionProducts = products.filter((p) =>
      p.tags.includes(collection.title)
    );
    return { ...collection, products_count: collectionProducts.length };
  });
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): T {
  let timeout: NodeJS.Timeout;
  return ((...args: any[]) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  }) as T;
}

export function generateOrderNumber(): string {
  const prefix = 'ES';
  const date = new Date();
  const dateStr = date.toISOString().slice(2, 10).replace(/-/g, '');
  const random = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, '0');
  return `${prefix}-${dateStr}-${random}`;
}