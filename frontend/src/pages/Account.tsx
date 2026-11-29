import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { User, Package, ArrowRight, LogOut } from 'lucide-react';
import { formatMoney } from '@/lib/utils';

export function Account() {
  const { getItemCount } = useCartStore();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('ecosathi-user') || '{}');

  const orders = [
    {
      id: 'ES-20261127-0001',
      date: '2026-11-25',
      status: 'Delivered',
      items: 2,
      total: 540,
    },
    {
      id: 'ES-20261115-0002',
      date: '2026-11-15',
      status: 'Shipped',
      items: 1,
      total: 280,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem('ecosathi-user');
    navigate('/');
  };

  if (!user.email) {
    navigate('/account/login');
    return null;
  }

  return (
    <div className="min-h-svh py-8 px-6 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold text-forest-deep">My Account</h1>
            <p className="text-textMuted text-sm">
              Manage your orders, profile, and preferences
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-forest-light flex items-center justify-center text-forest-deep font-bold text-sm">
              {user.name?.charAt(0) || 'U'}
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="px-6 py-2 text-sm flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Sign out
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg border border-border shadow-sm">
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-full bg-forest-light flex items-center justify-center mx-auto mb-4">
                  {user.name?.charAt(0) || 'U'}
                </div>
                <p className="font-bold text-text">{user.name || 'Customer'}</p>
                <p className="text-xs text-textMuted">{user.email}</p>
              </div>
              <nav className="space-y-2">
                <Link
                  to="/account"
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-forest-deep bg-forest-light"
                >
                  <User className="w-4 h-4" /> Profile
                </Link>
                <Link
                  to="/account/orders"
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-textMuted hover:text-forest-deep hover:bg-ivory transition-colors"
                >
                  <Package className="w-4 h-4" /> Orders
                </Link>
              </nav>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-8">
            <div className="bg-white p-8 rounded-lg border border-border shadow-sm">
              <h2 className="text-xl font-bold text-forest-deep mb-6">My Orders</h2>
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 rounded-lg border border-border bg-white">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-ivory flex items-center justify-center">
                        <Package className="w-6 h-6 text-forest-deep" />
                      </div>
                      <div>
                        <p className="font-medium text-text">#{order.id}</p>
                        <p className="text-xs text-textMuted">{order.date} • {order.items} items</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge
                        variant={order.status === 'Delivered' ? 'success' : 'warning'}
                        className="text-xs font-medium"
                      >
                        {order.status}
                      </Badge>
                      <span className="font-bold text-text">{formatMoney(order.total)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Account;