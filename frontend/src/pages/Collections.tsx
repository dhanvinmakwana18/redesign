import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '@/store/cartStore';
import { useRecentViewStore } from '@/store/recentViewStore';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatMoney } from '@/lib/utils';
import productsData from '@/data/products.json';
import collectionsData from '@/data/collections.json';
import { toast } from 'sonner';

const products: any[] = productsData.products;
const collections: any[] = collectionsData.collections.filter(
  (c: any) => c.handle !== 'frontpage'
);

export function Collections() {
  const [search, setSearch] = useState('');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const { addItem } = useCartStore();
  const { addItem: addRecent } = useRecentViewStore();

  const filtered = useMemo(() => {
    return products.filter((p: any) => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const price = parseFloat(p.variants[0].price);
      const matchesPrice = price >= priceRange[0] && price <= priceRange[1];
      return matchesSearch && matchesPrice;
    });
  }, [search, priceRange]);

  const handleAddToCart = (product: any) => {
    const variant = product.variants[0];
    addItem(product, variant, 1);
    addRecent(product);
    toast.success(`${product.title} added to cart`);
  };

  return (
    <div className="min-h-svh">
      <div className="py-8 px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-10">
          <div>
            <h1 className="text-3xl font-bold text-forest-deep tracking-tight">Collections</h1>
            <p className="text-textMuted text-sm">
              Explore our complete range of herbal and natural products.
            </p>
          </div>
          <div className="flex gap-2 mt-4 lg:mt-0">
            <input
              type="text"
              placeholder="Search products..."
              className="input-field flex-1 lg:w-64"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="flex-1 lg:w-64">
              <label className="text-xs font-medium text-textMuted mb-1 uppercase tracking-tighter">
                Price Range (₹)
              </label>
              <input
                type="range"
                min="0"
                max="5000"
                step="10"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                className="w-full accent-forest-deep"
              />
              <span className="text-xs text-textMuted">₹{priceRange[1]}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.length > 0 ? (
            filtered.map((product: any) => {
              const variant = product.variants[0];
              const image = product.images[0]?.src || '/assets/images/products/3in1-hair.png';
              return (
                <Link
                  key={product.id}
                  to={`/products/${product.handle}`}
                  className="group block"
                >
                  <div className="relative h-64 overflow-hidden bg-ivory-deep mb-4">
                    <img
                      src={image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <Badge className="absolute top-3 left-3 bg-forest-deep text-white text-xs font-bold px-2 py-1 rounded-full uppercase tracking-tighter">
                      Herbal
                    </Badge>
                  </div>
                  <h4 className="font-bold text-sm text-text leading-tight mb-2 line-clamp-2 group-hover:text-forest-deep transition-colors">
                    {product.title}
                  </h4>
                  <div className="font-bold text-forest-deep text-sm">
                    Rs. {parseFloat(variant.price).toFixed(2)}
                  </div>
                  <button
                    onClick={(e: React.MouseEvent) => {
                      e.preventDefault();
                      addItem(product, variant, 1);
                      addRecent(product);
                      toast.success(`${product.title} added to cart`);
                    }}
                    className="mt-3 text-xs font-medium text-forest-deep hover:text-earth transition-colors flex items-center gap-1 w-full"
                  >
                    Add to cart <ArrowRight className="w-3 h-3" />
                  </button>
                </Link>
              )}
            )
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
              <p className="text-textMuted">No products found matching your criteria.</p>
              <Button variant="outline" asChild to="/collections/all">
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function LinkArrow() {
  return <ArrowRight className="w-3 h-3" />;
}

import { ArrowRight } from 'lucide-react';