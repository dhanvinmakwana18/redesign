import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '@/store/cartStore';
import { useRecentViewStore } from '@/store/recentViewStore';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatMoney } from '@/lib/utils';
import { Search as SearchIcon, X } from 'lucide-react';
import productsData from '@/data/products.json';
import { toast } from 'sonner';

const products: any[] = productsData.products;

export function Search() {
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const { addItem } = useCartStore();
  const { addItem: addRecent } = useRecentViewStore();

  const handleSearch = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const results = products.filter((p: any) =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.tags.some((tag: string) => tag.toLowerCase().includes(query.toLowerCase()))
      );
      setSearchResults(results);
    }
  };

  const handleAddToCart = (product: any) => {
    const variant = product.variants[0];
    addItem(product, variant, 1);
    addRecent(product);
    toast.success(`${product.title} added to cart`);
  };

  return (
    <div className="min-h-svh py-8 px-6 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-2 mb-8">
          <div className="flex-1 relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
            <input
              type="text"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleSearch}
              className="input-field pl-10"
            />
            {query && (
              <button
                onClick={() => {
                  setQuery('');
                  setSearchResults([]);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-textMuted hover:text-forest-deep"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <Button className="px-6">Search</Button>
        </div>

        <h1 className="text-3xl font-bold text-forest-deep mb-2">
          Search Results {query ? `for "${query}"` : ''}
        </h1>
        <p className="text-textMuted text-sm mb-8">
          {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {searchResults.length > 0 ? (
            searchResults.map((product: any) => {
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
                    onClick={(e) => {
                      e.preventDefault();
                      addItem(product, variant, 1);
                      toast.success(`${product.title} added to cart`);
                    }}
                    className="mt-3 text-xs font-medium text-forest-deep hover:text-earth transition-colors flex items-center gap-1 w-full"
                  >
                    Add to cart
                  </button>
                </Link>
              );
            })
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
              <p className="text-textMuted">No products found matching your search.</p>
              <Button variant="outline" asChild to="/collections/all">
                Browse all products
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}