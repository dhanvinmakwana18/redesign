import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '@/store/cartStore';
import { useRecentViewStore } from '@/store/recentViewStore';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatMoney } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import productsData from '@/data/products.json';
import collectionsData from '@/data/collections.json';

const products: any[] = productsData.products;
const collections: any[] = collectionsData.collections.filter(
  (c: any) => c.handle !== 'frontpage'
);

const collectionOrder = [
  'face-care',
  'natural-hair-packs',
  'natural-soaps',
  'natural-oral-care',
  'bamboo-wooden-products',
  'sustainable-home-essentials',
  'eco-friendly-packaging',
  'natural-essential-oils',
];

// Map each collection handle to its existing local image file.
// Handles do not match filenames, so an explicit mapping is required.
const collectionImageMap: Record<string, string> = {
  'face-care': 'face-packs.png',
  'natural-hair-packs': 'hair-packs.png',
  'natural-soaps': 'soaps.png',
  'natural-oral-care': 'oral-care.png',
  'bamboo-wooden-products': 'bamboo-wooden.png',
  'sustainable-home-essentials': 'home-essentials.png',
  'eco-friendly-packaging': 'packaging.png',
  'natural-essential-oils': 'essential-oils.png',
};

const orderedCollections = collectionOrder
  .map((h) => collections.find((c: any) => c.handle === h))
  .filter(Boolean);

export function Home() {
  const { addItem } = useCartStore();
  const { addItem: addRecent } = useRecentViewStore();

  const handleAddToCart = (product: any) => {
    const variant = product.variants[0];
    addItem(product, variant, 1);
    addRecent(product);
  };

  return (
    <div className="relative">
      {/* Announcement Bar */}
      <div className="bg-forest-deep border-b border-forest-light py-4 text-center">
        <p className="text-sm text-ivory font-light tracking-wide">
          🌿 FREE SHIPPING ON ORDERS ABOVE ₹500 🚚
        </p>
      </div>

      {/* Hero */}
      <section className="relative h-[70vh] min-h-[520px] overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/assets/images/hero.png"
            alt="Botanical Hero"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-forest-deep/60" />
          <div className="absolute inset-0 bg-gradient-to-tr from-forest-deep/30 to-transparent" />
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center px-6 py-20 text-center max-w-2xl mx-auto">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-ivory leading-tight tracking-tight mb-6 drop-shadow-md">
            Pure, Plant-Based Herbal Care
          </h1>
          <p className="text-lg sm:text-xl text-ivory/90 leading-relaxed mb-10 max-w-lg mx-auto drop-shadow-sm">
            Handcrafted, eco-friendly herbal products for a sustainable lifestyle.
          </p>
          <Link to="/collections/all">
            <Button className="px-10 py-3.5 text-sm font-medium uppercase tracking-wider bg-forest-deep text-white hover:bg-earth hover:shadow-lg transition-all">
              Shop Natural Products
            </Button>
          </Link>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-16 bg-ivory">
        <div className="container max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl font-bold text-forest-deep tracking-tight mb-3">
              Shop by category
            </h2>
            <p className="text-sm text-textMuted max-w-xl mx-auto">
              Curated botanical collections for every ritual.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {orderedCollections.map((collection: any) => (
              <Link
                key={collection.handle}
                to={`/collections/${collection.handle}`}
                className="block"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-xl border border-border bg-white group">
                  <img
                    src={
                      collectionImageMap[collection.handle] ||
                      `/assets/images/collections/${collection.handle}.png`
                    }
                    alt={collection.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-serif font-semibold text-forest-deep tracking-tight text-lg mt-3">
                  {collection.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrival */}
      <section className="py-16 bg-white">
        <div className="container max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-forest-deep tracking-tight mb-4">
            New Arrival
          </h2>
          <p className="text-sm text-text max-w-2xl mx-auto mb-10 leading-relaxed">
            Experience the natural power of our latest herbal formulations — crafted for a fresh, clean, naturally renewed you.
          </p>
          <Link to="/collections/all">
            <Button className="px-10 py-3 text-sm font-medium uppercase tracking-wider bg-forest-deep text-white hover:bg-earth hover:shadow-lg transition-all">
              Shop now
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-ivory">
        <div className="container max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-3xl font-bold text-forest-deep tracking-tight">
                Featured Products
              </h2>
              <p className="text-sm text-textMuted">Handcrafted with care, rooted in tradition.</p>
            </div>
            <Link to="/collections/all" className="text-sm font-medium text-forest-deep hover:underline">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 8).map((product: any) => {
              const variant = product.variants[0];
              const image = product.images[0]?.src || '/assets/images/products/3in1-hair.png';
              return (
                <Link
                  key={product.id}
                  to={`/products/${product.handle}`}
                  className="block"
                >
                  <div className="aspect-[4/5] overflow-hidden rounded-xl border border-border bg-white group">
                    <img
                      src={image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <Badge className="absolute top-3 left-3 bg-forest-deep text-white text-[10px] font-bold px-2 py-1 uppercase tracking-tighter rounded-md opacity-90">
                      Herbal
                    </Badge>
                  </div>
                  <h4 className="font-bold text-sm text-text leading-tight mb-2 line-clamp-2 group-hover:text-forest-deep transition-colors">
                    {product.title}
                  </h4>
                  <div className="font-bold text-forest-deep text-sm">
                    {formatMoney(parseFloat(variant.price))}
                  </div>
                  <button
                    onClick={(e: React.MouseEvent) => {
                      e.preventDefault();
                      handleAddToCart(product);
                    }}
                    className="mt-4 text-xs font-medium text-forest-deep hover:text-earth transition-colors flex items-center gap-1 w-full"
                  >
                    Add to cart <ArrowRight className="w-3 h-3" />
                  </button>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-16 bg-white">
        <div className="container max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px]">
              <img
                src="/assets/images/new-arrival.png"
                alt="Sustainable practices"
                className="w-full h-full object-cover rounded-xl shadow-sm"
              />
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold text-forest-deep mb-4 tracking-tight">
                Sustainably crafted, naturally inspired
              </h2>
              <p className="text-textMuted text-lg mb-8 leading-relaxed">
                Every EcoSathi product is thoughtfully crafted using traditional Ayurvedic wisdom and modern sustainability practices. We source our ingredients from ethical farms, use plastic-free packaging, and support local farming communities across India.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-forest-deep flex items-center justify-center text-white text-[10px] font-bold shrink-0">✓</span>
                  <p className="text-sm text-text">100% natural and herbal ingredients</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-forest-deep flex items-center justify-center text-white text-[10px] font-bold shrink-0">✓</span>
                  <p className="text-sm text-text">Plastic-free, eco-friendly packaging</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-forest-deep flex items-center justify-center text-white text-[10px] font-bold shrink-0">✓</span>
                  <p className="text-sm text-text">Cruelty-free and skin-safe formulations</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-forest-deep flex items-center justify-center text-white text-[10px] font-bold shrink-0">✓</span>
                  <p className="text-sm text-text">Sustainably sourced and fairly traded</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
