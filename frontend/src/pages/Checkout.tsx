import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { Button } from '@/components/ui/button';
import { formatMoney } from '@/lib/utils';
import { ArrowLeft, ArrowRight, CheckCircle2, CreditCard, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

const STEPS = [
  { id: 'customer', label: 'Customer Info' },
  { id: 'shipping', label: 'Shipping Address' },
  { id: 'delivery', label: 'Delivery Method' },
  { id: 'review', label: 'Order Review' },
  { id: 'payment', label: 'Payment' },
  { id: 'confirmation', label: 'Confirmation' },
];

export function Checkout() {
  const { items, getSubtotal } = useCartStore();
  const { setCartDrawerOpen } = useUIStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India',
  });
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'upi'>('cod');

  const subtotal = getSubtotal();
  const shipping = subtotal > 500 ? 0 : 99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-svh flex flex-col items-center justify-center py-20 text-center">
        <h2 className="text-2xl font-bold text-forest-deep">Your cart is empty</h2>
        <Link to="/collections/all" className="mt-4 text-forest-deep hover:underline">Start shopping</Link>
      </div>
    );
  }

  const isStepComplete = (stepIndex: number) => {
    if (stepIndex === 0) return formData.firstName && formData.lastName && formData.email && formData.phone;
    if (stepIndex === 1) return formData.address && formData.city && formData.state && formData.pincode;
    return true;
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1 && isStepComplete(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-svh py-8 px-6 sm:px-8 lg:px-12">
      <Link to="/cart" className="flex items-center gap-2 text-textMuted text-sm hover:text-forest-deep mb-8">
        <ArrowLeft className="w-4 h-4" /> Back to cart
      </Link>

      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((step, idx) => (
            <div key={step.id} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${currentStep > idx ? 'bg-forest-deep text-white' : currentStep === idx ? 'bg-forest-light text-forest-deep' : 'bg-ivory text-textMuted'}`}>
                {currentStep > idx ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
              </div>
              {idx < STEPS.length - 1 && <Separator orientation="vertical" className="mx-2 h-4" />}
              <span className={`text-sm font-medium ${currentStep > idx ? 'text-forest-deep' : 'text-textMuted'}`}>{step.label}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            {currentStep === 0 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-forest-deep mb-2">Customer Information</h2>
                <p className="text-textMuted text-sm">Tell us about yourself</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-textMuted uppercase">First Name</label>
                    <Input placeholder="First name" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-textMuted uppercase">Last Name</label>
                    <Input placeholder="Last name" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-textMuted uppercase">Email</label>
                    <Input type="email" placeholder="you@example.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-textMuted uppercase">Phone</label>
                    <Input type="tel" placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button onClick={handleNext} className="w-auto">Continue <ArrowRight className="w-4 h-4 ml-2" /></Button>
                </div>
              </div>
            )}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-forest-deep mb-2">Shipping Address</h2>
                <p className="text-textMuted text-sm">Where should we deliver your order?</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-textMuted uppercase">Address</label>
                    <Input placeholder="House number, street name" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-textMuted uppercase">City</label>
                    <Input placeholder="City" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-textMuted uppercase">State</label>
                    <Input placeholder="State" value={formData.state} onChange={(e) => setFormData({ ...formData, state: e.target.value })} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-textMuted uppercase">Pincode</label>
                    <Input type="tel" placeholder="Pincode" value={formData.pincode} onChange={(e) => setFormData({ ...formData, pincode: e.target.value })} />
                  </div>
                </div>
                <div className="flex justify-between">
                  <Button variant="outline" onClick={handleBack} className="w-auto">Back</Button>
                  <Button onClick={handleNext} className="w-auto">Continue <ArrowRight className="w-4 h-4 ml-2" /></Button>
                </div>
              </div>
            )}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-forest-deep mb-2">Delivery Method</h2>
                <p className="text-textMuted text-sm">How would you like your order delivered?</p>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border cursor-pointer hover:border-forest-deep transition-colors">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="delivery" checked={true} className="accent-forest-deep" readOnly />
                      <div>
                        <p className="font-medium text-text">Standard Delivery</p>
                        <p className="text-sm text-textMuted">3-5 business days</p>
                      </div>
                    </div>
                    <span className="text-forest-deep font-medium">Free</span>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border cursor-pointer hover:border-forest-deep transition-colors">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="delivery" checked={false} className="accent-forest-deep" readOnly />
                      <div>
                        <p className="font-medium text-text">Express Delivery</p>
                        <p className="text-sm text-textMuted">1-2 business days</p>
                      </div>
                    </div>
                    <span className="text-textMuted font-medium">₹99</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <Button variant="outline" onClick={handleBack} className="w-auto">Back</Button>
                  <Button onClick={handleNext} className="w-auto">Continue <ArrowRight className="w-4 h-4 ml-2" /></Button>
                </div>
              </div>
            )}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-forest-deep mb-2">Order Review</h2>
                <p className="text-textMuted text-sm">Review your order before checkout</p>
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={`${item.product.id}-${item.variant.id}`} className="flex gap-3 items-center">
                      <img src={item.product.images[0]?.src || '/assets/images/products/3in1-hair.png'} alt={item.product.title} className="w-16 h-16 rounded object-cover" />
                      <div className="flex-1">
                        <p className="font-medium text-text text-sm">{item.product.title}</p>
                        <p className="text-xs text-textMuted">{item.variant.title === 'Default Title' ? '' : item.variant.title} × {item.quantity}</p>
                      </div>
                      <span className="font-medium text-forest-deep">Rs. {(parseFloat(item.variant.price) * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <Separator />
                  <div className="flex justify-between text-sm mt-4">
                    <span className="text-textMuted">Subtotal</span>
                    <span className="font-medium text-text">{formatMoney(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-textMuted">Shipping</span>
                    <span className={shipping === 0 ? 'text-green-600 font-medium' : 'text-textMuted font-medium'}>{shipping === 0 ? 'Free' : `Rs. ${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-forest-deep">
                    <span>Total</span>
                    <span>{formatMoney(total)}</span>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button variant="outline" onClick={handleBack} className="w-auto">Back</Button>
                  <Button onClick={handleNext} className="w-auto">Continue to Payment <ArrowRight className="w-4 h-4 ml-2" /></Button>
                </div>
              </div>
            )}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-forest-deep mb-2">Payment Method</h2>
                <p className="text-textMuted text-sm">Choose how you'd like to pay</p>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border cursor-pointer hover:border-forest-deep transition-colors">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} className="accent-forest-deep" readOnly />
                      <div>
                        <p className="font-medium text-text">Cash on Delivery</p>
                        <p className="text-sm text-textMuted">Pay when your order arrives</p>
                      </div>
                    </div>
                    <CreditCard className="w-5 h-5 text-forest-deep" />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border cursor-pointer hover:border-forest-deep transition-colors">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} className="accent-forest-deep" readOnly />
                      <div>
                        <p className="font-medium text-text">UPI / PhonePe / GPay</p>
                        <p className="text-sm text-textMuted">Pay using any UPI app</p>
                      </div>
                    </div>
                    <CreditCard className="w-5 h-5 text-forest-deep" />
                  </div>
                </div>
                <div className="flex justify-between">
                  <Button variant="outline" onClick={handleBack} className="w-auto">Back</Button>
                  <Button onClick={handlePlaceOrder} className="w-auto">Place Order <ArrowRight className="w-4 h-4 ml-2" /></Button>
                </div>
              </div>
            )}
            {currentStep === 5 && (
              <div className="text-center py-20">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-forest-deep mb-2">Order Placed Successfully!</h2>
                <p className="text-textMuted text-sm mb-8">Thank you for your order. Your order has been confirmed and will be delivered soon.</p>
                <div className="flex flex-col items-center gap-3">
                  <Button asChild to="/account/orders" className="w-auto">View Orders</Button>
                  <Button variant="outline" asChild to="/collections/all" className="w-auto">Continue Shopping</Button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-4">
            <div className="bg-white p-6 rounded-lg border border-border shadow-sm sticky top-6">
              <h3 className="text-lg font-bold text-forest-deep mb-6">Order Summary</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-textMuted">Items ({items.reduce((s, i) => s + i.quantity, 0)})</span>
                  <span className="font-medium text-text">{formatMoney(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-textMuted">Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600 font-medium' : 'text-textMuted font-medium'}>{shipping === 0 ? 'Free' : `Rs. ${shipping.toFixed(2)}`}</span>
                </div>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold text-forest-deep mb-6">
                <span>Total</span>
                <span>{formatMoney(total)}</span>
              </div>
              <div className="text-xs text-textMuted mb-6">
                <p>Your order will be delivered within 3-5 business days.</p>
                <p>You will receive order confirmation via email and SMS.</p>
              </div>
              <button className="w-full button" onClick={() => { if (items.length === 0) return; }}>Proceed to Checkout</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;