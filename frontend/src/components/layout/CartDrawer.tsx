import { useState } from 'react';
import { useUIStore } from '@/store/uiStore';
import { useCartStore } from '@/store/cartStore';
import { Plus, Minus, X, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatMoney } from '@/lib/utils';
import { Link } from 'react-router-dom';

export function CartDrawer() {
  const { cartDrawerOpen, setCartDrawerOpen } = useUIStore();
  const { items, removeItem, updateQuantity, getSubtotal } = useCartStore();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  if (!cartDrawerOpen) return null;

  const renderCartItems = () => {
    if (items.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-forest-light flex items-center justify-center mb-4">
            <ShoppingBag className="w-8 h-8 text-forest-deep" />
          </div>
          <h3 className="text-lg font-bold text-text mb-2">Your cart is empty</h3>
          <p className="text-textMuted text-sm">Looks like you haven't added anything to your cart yet.</p>
          <Button asChild href="/collections/all" className="mt-6">
            Start Shopping
          </Button>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {items.map((item) => (
          <div key={`${item.product.id}-${item.variant.id}`} className="flex gap-4 items-start">
            <img
              src={item.product.images[0]?.src || '/assets/images/products/3in1-hair.png'}
              alt={item.product.title}
              className="w-24 h-24 rounded-lg object-cover"
            />
            <div className="flex-1 min-w-0">
              <Link to={`/products/${item.product.handle}`} className="block">
                <h4 className="font-medium text-text leading-tight mb-1 group-hover:text-forest-deep transition-colors">
                  {item.product.title}
                </h4>
                <p className="text-sm text-textMuted">
                  {item.variant.title === 'Default Title' ? '' : item.variant.title}
                </p>
              </Link>
              <div className="mt-2 flex items-center gap-4">
                <span className="font-bold text-forest-deep">
                  {formatMoney(item.variant.price)}
                </span>
                <div className="flex items-center gap-2 border border-border rounded-md overflow-hidden">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.variant.id, item.quantity - 1)}
                    className="w-8 h-8 flex items-center justify-center hover:bg-forest-light text-text"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-8 text-center font-medium text-sm">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.variant.id, item.quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center hover:bg-forest-light text-text"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <button
                  onClick={() => removeItem(item.product.id, item.variant.id)}
                  className="text-red-600 hover:bg-red-50 rounded-md p-2"
                  aria-label="Remove item"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm" onClick={() => setCartDrawerOpen(false)}>
      <div className="fixed inset-y-0 right-0 z-[70] w-full max-w-lg bg-white shadow-2xl transform transition-transform duration-300 flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-bold text-forest-deep">Your Cart</h2>
          <button
            onClick={() => setCartDrawerOpen(false)}
            className="p-2 text-text hover:text-forest-deep"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {renderCartItems()}
        </div>

        <div className="border-t border-border p-6">
          {isCheckingOut ? (
            <div className="flex flex-col items-center justify-center py-8">
              <div className="w-12 h-12 rounded-full border-4 border-forest-light border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-textMuted text-sm">Processing your order...</p>
            </div>
          ) : (
            <>
              <div className="flex justify-between mb-6">
                <span className="text-lg font-bold text-text">Subtotal</span>
                <span className="text-lg font-bold text-forest-deep">{formatMoney(getSubtotal())}</span>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" asChild href="/collections/all" className="flex-1">
                  Continue Shopping
                </Button>
                <Button
                  onClick={() => { setIsCheckingOut(true); setTimeout(() => setIsCheckingOut(false), 2000); }}
                  className="flex-1"
                  disabled={isCheckingOut}
                >
                  {isCheckingOut ? (
                    <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  ) : (
                    'Checkout'
                  )}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
