import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { Button } from '@/components/ui/button';
import { formatMoney } from '@/lib/utils';
import { ShoppingBag, Minus, Plus, X } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

export function Cart() {
  const { items, removeItem, updateQuantity, getSubtotal } = useCartStore();
  const { setCartDrawerOpen } = useUIStore();
  const [appliedCoupon, setAppliedCoupon] = useState<string>('');
  const [discount, setDiscount] = useState(0);

  const subtotal = getSubtotal();
  const shipping = subtotal > 500 ? 0 : 99;
  const total = subtotal - discount + shipping;

  const handleRemove = (productId: number, variantId: number) => {
    removeItem(productId, variantId);
  };

  const handleApplyCoupon = () => {
    if (appliedCoupon === 'WELCOME10') {
      setDiscount(subtotal * 0.1);
      toast.success('Coupon applied: 10% off');
    } else {
      toast.error('Invalid coupon code');
    }
  };

  return (
    <div className="min-h-svh py-8 px-6 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-forest-deep mb-8">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-24 h-24 rounded-full bg-forest-light flex items-center justify-center mb-6">
              <ShoppingBag className="w-12 h-12 text-forest-deep" />
            </div>
            <h2 className="text-2xl font-bold text-forest-deep mb-2">Your cart is empty</h2>
            <p className="text-textMuted text-sm mb-8">Looks like you haven't added anything to your cart yet.</p>
            <Button asChild to="/collections/all" className="px-8 py-3">Start Shopping</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3 space-y-6">
              {items.map((item) => (
                <div key={`${item.product.id}-${item.variant.id}`} className="flex gap-4 items-start bg-white p-4 rounded-lg border border-border shadow-sm">
                  <img src={item.product.images[0]?.src || '/assets/images/products/3in1-hair.png'} alt={item.product.title} className="w-24 h-24 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <Link to={`/products/${item.product.handle}`} className="block">
                      <h4 className="font-medium text-text leading-tight mb-1 group-hover:text-forest-deep transition-colors">{item.product.title}</h4>
                      <p className="text-sm text-textMuted">{item.variant.title === 'Default Title' ? '' : item.variant.title}</p>
                    </Link>
                    <div className="mt-3 flex items-center gap-4">
                      <span className="font-bold text-forest-deep">{formatMoney(item.variant.price)}</span>
                      <div className="flex items-center gap-2 border border-border rounded-md overflow-hidden">
                        <button onClick={() => updateQuantity(item.product.id, item.variant.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center hover:bg-forest-light text-text"><Minus className="w-3 h-3" /></button>
                        <span className="w-8 text-center font-medium text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.variant.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center hover:bg-forest-light text-text"><Plus className="w-3 h-3" /></button>
                      </div>
                      <button onClick={() => removeItem(item.product.id, item.variant.id)} className="text-red-600 hover:bg-red-50 rounded-md p-2" aria-label="Remove item"><X className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg border border-border shadow-sm sticky top-6">
                <h3 className="text-lg font-bold text-forest-deep mb-6">Order Summary</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm"><span className="text-textMuted">Subtotal</span><span className="font-medium text-text">{formatMoney(subtotal)}</span></div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600"><span>Discount (-10%)</span><span>- {formatMoney(discount)}</span></div>
                  )}
                  <div className="flex justify-between text-sm"><span className="text-textMuted">Shipping</span><span className={shipping === 0 ? 'text-green-600 font-medium' : 'text-textMuted font-medium'}>{shipping === 0 ? 'Free' : `Rs. ${shipping.toFixed(2)}`}</span></div>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold text-forest-deep mb-6"><span>Total</span><span>{formatMoney(total)}</span></div>
                <div className="space-y-2 mb-6">
                  <label className="text-xs font-medium text-textMuted uppercase tracking-wider">Coupon code</label>
                  <div className="flex gap-2"><input type="email" placeholder="Enter code" value={appliedCoupon} onChange={(e) => setAppliedCoupon(e.target.value)} className="flex-1 input-field" /><Button variant="outline" size="sm" onClick={handleApplyCoupon}>Apply</Button></div>
                </div>
                <button className="w-full button" onClick={() => { if (items.length === 0) return; }}>Proceed to Checkout</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}