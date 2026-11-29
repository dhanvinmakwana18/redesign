import { useParams } from 'react-router-dom';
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
const collections: any[] = collectionsData.collections;

export function CollectionDetail() {
  const { slug } = useParams<{ slug: string }>();
  const collection = collections.find((c: any) => c.handle === slug);
  const collectionProducts = products.filter((p: any) =>
    p.tags.includes(collection?.title || '')
  );
  const { addItem } = useCartStore();
  const { addItem: addRecent } = useRecentViewStore();

  if (!collection) {
    return (
      <div className="min-h-svh flex flex-col items-center justify-center py-20 text-center">
        <h1 className="text-3xl font-bold text-forest-deep">Collection not found</h1>
        <Link to="/collections" className="mt-4 text-forest-deep hover:underline">
          Back to collections
        </Link>
      </div>
    );
  }

  const handleAddToCart = (product: any) => {
    const variant = product.variants[0];
    addItem(product, variant, 1);
    addRecent(product);
    toast.success(`${product.title} added to cart`);
  };

  return (
    <div className="min-h-svh">
      <div className="py-8 px-6 sm:px-8 lg:px-12">
        <nav className="mb-8 text-sm text-textMuted">
          <Link to="/collections" className="hover:text-forest-deep transition-colors">
            Collections
          </Link>
          <span className="mx-2 text-textMuted">&rsaquo;</span>
          <span className="text-text font-medium">{collection.title}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Collection Image */}
          <div className="lg:w-1/2">
            <img
              src={collection.image?.src || '/assets/images/collections/face-packs.png'}
              alt={collection.title}
              className="w-full h-[500px] object-cover rounded-lg"
              loading="lazy"
            />
          </div>

          {/* Collection Info */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            <h1 className="text-3xl font-bold text-forest-deep tracking-tight mb-4">
              {collection.title}
            </h1>
            <div className="prose prose-sm text-textMuted max-w-none mb-8">
              {collection.description}
            </div>
            <Badge className="mb-8 inline-block">
              {collection.products_count} products
            </Badge>
          </div>
        </div>

        {/* Products Grid */}
        <div className="mt-12">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold text-forest-deep tracking-tight">
              Products ({collectionProducts.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {collectionProducts.length > 0 ? (
              collectionProducts.map((product: any) => {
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
                        addRecent(product);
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
                <p className="text-textMuted">No products in this collection yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
