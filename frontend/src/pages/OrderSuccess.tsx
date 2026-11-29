import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Truck, Package, Clock } from 'lucide-react';
import { formatMoney } from '@/lib/utils';

export function OrderSuccess() {
  const { orderNumber } = useParams<{ orderNumber: string }>();

  return (
    <div className="min-h-svh py-8 px-6 sm:px-8 lg:px-12">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-forest-deep mb-4">Order Placed Successfully!</h1>
        <p className="text-textMuted text-lg mb-8">
          Thank you for shopping with EcoSathi. Your order has been confirmed and will be delivered soon.
        </p>

        <div className="bg-white p-8 rounded-lg border border-border shadow-sm mb-10">
          <h2 className="text-lg font-bold text-text mb-4">Order Summary</h2>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="font-medium text-text">Order Number</p>
              <p className="text-sm text-textMuted font-mono">{orderNumber}</p>
            </div>
            <div className="text-right">
              <p className="font-medium text-forest-deep">₹1,450.00</p>
              <p className="text-xs text-textMuted">Total paid</p>
            </div>
          </div>
          <div className="flex justify-between items-center border-t border-border pt-4 mt-4">
            <div>
              <p className="font-medium text-text">Delivery</p>
              <p className="text-sm text-textMuted">3-5 business days</p>
            </div>
            <div className="text-right">
              <p className="font-medium text-forest-deep">Free</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-lg border border-border shadow-sm text-center">
            <Truck className="w-8 h-8 text-forest-deep mx-auto mb-3" />
            <h3 className="font-bold text-text mb-2">Free Shipping</h3>
            <p className="text-sm text-textMuted">On orders above ₹500</p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-border shadow-sm text-center">
            <Package className="w-8 h-8 text-forest-deep mx-auto mb-3" />
            <h3 className="font-bold text-text mb-2">Order Tracking</h3>
            <p className="text-sm text-textMuted">Track your order anytime</p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-border shadow-sm text-center">
            <Clock className="w-8 h-8 text-forest-deep mx-auto mb-3" />
            <h3 className="font-bold text-text mb-2">Easy Returns</h3>
            <p className="text-sm text-textMuted">30-day return policy</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild to="/account/orders" className="flex-1">
            View Order Details
          </Button>
          <Button variant="outline" asChild to="/collections/all" className="flex-1">
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
}