import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCartStore } from '@/store/cartStore';
import { useRecentViewStore } from '@/store/recentViewStore';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatMoney } from '@/lib/utils';
import { ChevronLeft, Share2, Plus, Minus, Truck, CheckCircle2, Star, ShoppingBag } from 'lucide-react';
import productsData from '@/data/products.json';
import { toast } from 'sonner';

const products: any[] = productsData.products;

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = products.find((p: any) => p.handle === slug);
  const { addItem } = useCartStore();
  const { addItem: addRecent } = useRecentViewStore();
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!product) {
    return (
      <div className="min-h-svh flex flex-col items-center justify-center py-20 text-center">
        <h1 className="text-3xl font-bold text-forest-deep">Product not found</h1>
        <Link to="/collections/all" className="mt-4 text-forest-deep hover:underline">
          Browse products
        </Link>
      </div>
    );
  }

  const variant = product.variants[selectedVariantIndex];
  const images = product.images;

  const handleAddToCart = () => {
    addItem(product, variant, quantity);
    addRecent(product);
    toast.success(`${product.title} added to cart`);
  };

  const stripHtml = (html: string): string => {
    const div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent || div.innerText || '';
  };

  return (
    <div className="min-h-svh py-8 px-6 sm:px-8 lg:px-12">
      <div className="container max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-8">
          <Link to="/collections/all" className="flex items-center gap-2 text-textMuted text-sm hover:text-forest-deep">
            <ChevronLeft className="w-4 h-4" /> Back to collections
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col gap-4">
            <div className="relative h-[500px] rounded-lg overflow-hidden bg-ivory-deep">
              <img src={images[currentImageIndex]?.src || '/assets/images/products/3in1-hair.png'} alt={product.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur p-2 rounded-lg shadow-sm">
                <button onClick={() => setCurrentImageIndex((currentImageIndex + 1) % images.length)} className="p-2 text-text hover:text-forest-deep">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12h22M12 1l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" /></svg>
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h1 className="text-3xl font-bold text-forest-deep tracking-tight mb-4">{product.title}</h1>
              <div className="flex items-end gap-4 mb-6">
                <span className="text-2xl font-bold text-forest-deep">Rs. {parseFloat(variant.price).toFixed(2)}</span>
                {variant.compare_at_price && parseFloat(variant.compare_at_price) > parseFloat(variant.price) && (
                  <span className="text-sm text-textMuted line-through">Rs. {parseFloat(variant.compare_at_price).toFixed(2)}</span>
                )}
              </div>
              <div className="mt-4 text-textMuted text-sm leading-relaxed">{stripHtml(product.body_html)}</div>

              <div className="mt-6 flex items-center gap-4 mb-8">
                <label className="text-sm font-medium text-text">Quantity</label>
                <div className="flex items-center border border-border rounded-md overflow-hidden">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 flex items-center justify-center hover:bg-forest-light text-text">
                    <Minus className="w-3 h-3" />
                  </button>
                  <input className="w-8 text-center border border-border text-sm" type="number" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} readOnly />
                  <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-8 flex items-center justify-center hover:bg-forest-light text-text">
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <button className="w-full button" onClick={handleAddToCart}>Add to Cart</button>

              <div className="mt-6 flex items-center gap-2 text-textMuted text-sm">
                <span className="text-xs font-medium text-forest-deep font-bold">✓</span>
                <span className="text-sm">Free shipping</span>
                <span className="text-xs text-textMuted">On orders above ₹500</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold text-forest-deep mb-4">You may also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.filter((p: any) => p.id !== product.id).slice(0, 3).map((related: any) => (
                <article key={related.id} className="border border-border rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer">
                  <img src={related.images[0]?.src || '/assets/images/products/3in1-hair.png'} alt={related.title} className="w-full h-full object-cover" />
                  <div className="p-3">
                    <h5 className="font-bold text-sm text-text leading-tight mb-2 group-hover:text-forest-deep transition-colors">{related.title}</h5>
                    <div className="font-bold text-sm text-forest-deep">Rs. {parseFloat(variant.price).toFixed(2)}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}