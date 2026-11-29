import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  LayoutDashboard, ShoppingCart, Users, Package, BarChart3, Settings,
  Shield, TrendingUp, ArrowRight, Plus
} from 'lucide-react';
import { formatMoney } from '@/lib/utils';
import productsData from '@/data/products.json';

const products: any[] = productsData.products;

const ADMIN_NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'inventory', label: 'Inventory', icon: Shield },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const stats = [
  { label: 'Total Revenue', value: '₹45,230', icon: TrendingUp, change: '+12%' },
  { label: 'Total Orders', value: '128', icon: ShoppingCart, change: '+8%' },
  { label: 'Total Products', value: products.length.toString(), icon: Package, change: '+2' },
  { label: 'Total Customers', value: '64', icon: Users, change: '+5%' },
];

export function AdminDashboard() {
  const [activeSection, setActiveSection] = useState('dashboard');

  return (
    <div className="min-h-svh bg-ivory">
      <div className="flex h-full">
        {/* Sidebar */}
        <aside className="hidden lg:flex w-64 bg-white border-r border-border flex-col">
          <div className="p-6 border-b border-border">
            <div className="flex items-center gap-2">
              <img
                src="/assets/images/logos/ecosathi-logo.png"
                alt="EcoSathi"
                width={100}
                height={42}
                className="h-8 w-auto object-contain"
              />
              <span className="font-bold text-forest-deep text-sm">EcoSathi</span>
            </div>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            {ADMIN_NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-forest-deep text-white'
                    : 'text-textMuted hover:bg-ivory hover:text-forest-deep'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto bg-ivory">
          <header className="px-8 py-6 border-b border-border bg-white">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-forest-deep">
                {ADMIN_NAV.find((a) => a.id === activeSection)?.label || 'Dashboard'}
              </h1>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-ivory-deep flex items-center justify-center">
                  <span className="text-[10px] font-bold text-forest-deep">E</span>
                </div>
              </div>
            </div>
          </header>

          <div className="px-8 py-6">
            {activeSection === 'dashboard' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {stats.map((stat) => (
                    <div key={stat.label} className="bg-white p-6 rounded-lg border border-border shadow-sm">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="text-sm text-textMuted">{stat.label}</p>
                          <p className="text-2xl font-bold text-text">{stat.value}</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                          <stat.icon className="w-5 h-5 text-green-600" />
                        </div>
                      </div>
                      <p className="text-xs font-medium text-green-600">
                        {stat.change} from last month
                      </p>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-lg border border-border shadow-sm">
                  <div className="p-6 border-b border-border flex justify-between items-center">
                    <h3 className="text-lg font-bold text-forest-deep">Recent Orders</h3>
                    <Link to="/admin/orders" className="text-sm text-forest-deep hover:underline">
                      View all <ArrowRight className="w-3 h-3 ml-1" />
                    </Link>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border text-textMuted">
                          <th className="px-4 py-3 text-left">Order #</th>
                          <th className="px-4 py-3 text-left">Customer</th>
                          <th className="px-4 py-3 text-left">Date</th>
                          <th className="px-4 py-3 text-right">Total</th>
                          <th className="px-4 py-3 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { id: 'ES-001', customer: 'Rajesh Kumar', date: '2026-11-25', total: '₹540', status: 'Delivered' },
                          { id: 'ES-002', customer: 'Priya Sharma', date: '2026-11-24', total: '₹280', status: 'Shipped' },
                          { id: 'ES-003', customer: 'Amit Singh', date: '2026-11-23', total: '₹1,120', status: 'Processing' },
                          { id: 'ES-004', customer: 'Neha Patel', date: '2026-11-22', total: '₹450', status: 'Delivered' },
                        ].map((order) => (
                          <tr key={order.id} className="border-b border-border hover:bg-ivory">
                            <td className="px-4 py-3 font-medium text-text">#{order.id}</td>
                            <td className="px-4 py-3 text-text">{order.customer}</td>
                            <td className="px-4 py-3 text-textMuted">{order.date}</td>
                            <td className="px-4 py-3 text-right font-medium text-text">{order.total}</td>
                            <td className="px-4 py-3 text-right">
                              <Badge
                                variant={order.status === 'Delivered' ? 'success' : 'warning'}
                                className="text-xs font-medium"
                              >
                                {order.status}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mt-8 bg-white rounded-lg border border-border shadow-sm p-6">
                  <h3 className="text-lg font-bold text-forest-deep mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Button
                      asChild
                      to="/admin/products"
                      className="w-full flex items-center justify-between"
                    >
                      <span>Add New Product</span>
                      <Plus className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      asChild
                      to="/admin/inventory"
                      className="w-full flex items-center justify-between"
                    >
                      <span>Manage Inventory</span>
                      <Shield className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </>
            )}
            {activeSection === 'products' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-forest-deep">Product Management</h2>
                  <Button className="px-6 py-2">
                    <Plus className="w-4 h-4 mr-2" /> Add Product
                  </Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border text-textMuted">
                        <th className="px-4 py-3 text-left">Product</th>
                        <th className="px-4 py-3 text-left">Price</th>
                        <th className="px-4 py-3 text-left">Stock</th>
                        <th className="px-4 py-3 text-left">Status</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.slice(0, 8).map((product: any) => (
                        <tr key={product.id} className="border-b border-border hover:bg-ivory">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={product.images[0]?.src || '/assets/images/products/3in1-hair.png'}
                                alt={product.title}
                                className="w-8 h-8 rounded object-cover"
                              />
                              <span className="font-medium text-text">{product.title}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-text">
                            ₹{parseFloat(product.variants[0].price).toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-text">
                            <span className="text-xs font-medium text-green-600">
                              In Stock
                            </span>
                          </td>
                          <td className="px-4 py-3 text-text">
                            <Badge variant="forest" className="text-xs font-bold">
                              Active
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm" className="w-8 h-8 p-0">
                                <ArrowRight className="w-3 h-3" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
