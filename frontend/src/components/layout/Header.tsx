import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useUIStore } from '@/store/uiStore';
import { useCartStore } from '@/store/cartStore';
import { Menu, Search, ShoppingBag, X, Sidebar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Shop Natural Products', href: '/collections/all' },
  { name: 'Discover the Power of Nature', href: '/pages/about' },
  { name: 'Customer Service', href: '/pages/contact' },
];

export function Header() {
  const { mobileMenuOpen: isMenuOpen, setMobileMenuOpen: setIsMenuOpen } = useUIStore();
  const { setCartDrawerOpen } = useUIStore();
  const [isSearchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setIsMenuOpen]);
  const { getItemCount } = useCartStore();
  const isActive = (href: string) => location.pathname === href || (href !== '/' && location.pathname.startsWith(href));

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-ivory/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex h-18 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <img
                src="/assets/images/logos/ecosathi-logo.png"
                alt="EcoSathi"
                width={150}
                height={70}
                className="h-10 w-auto object-contain"
              />
              <span className="font-serif font-bold text-forest-deep text-lg tracking-tight hidden sm:block">
                EcoSathi
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    'text-text font-medium text-sm tracking-tight hover:text-forest-deep transition-colors',
                    isActive(link.href) ? 'text-forest-deep' : ''
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setCartDrawerOpen(true)}
                className="relative p-2 text-text hover:text-forest-deep"
              >
                <ShoppingBag className="w-5 h-5" />
                {getItemCount() > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-forest-deep text-[10px] font-bold text-white flex items-center justify-center">
                    {getItemCount()}
                  </span>
                )}
              </button>
              <button
                onClick={() => setSearchOpen(!isSearchOpen)}
                className="p-2 text-text hover:text-forest-deep"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className="md:hidden p-2 text-text hover:text-forest-deep"
                aria-label="Toggle menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Search Overlay */}
        {isSearchOpen && (
          <div className="fixed inset-0 z-[50] bg-ivory/95 backdrop-blur-sm flex items-center justify-center">
            <div className="relative w-full max-w-3xl px-6">
              <button
                onClick={() => setSearchOpen(false)}
                className="absolute top-4 right-4 text-textMuted hover:text-forest-deep"
              >
                <X className="w-6 h-6" />
              </button>
              <input
                type="text"
                placeholder="Search products..."
                className="w-full text-4xl font-serif font-bold text-text outline-none placeholder:text-textMuted tracking-tight"
                placeholder="Search products..."
                autoFocus
              />
            </div>
          </div>
        )}

        {/* Mobile Menu Backdrop */}
        {isMenuOpen && (
          <div
            className="fixed inset-0 z-[50] bg-black/15 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Mobile Menu Drawer */}
        <div
          className={cn(
            'fixed top-0 inset-y-0 right-0 z-[60] w-full max-w-xs bg-white border-l border-border shadow-2xl transform transition-transform duration-300 ease-in-out',
            isMenuOpen
              ? 'translate-x-0 opacity-100 pointer-events-auto'
              : '-translate-x-full opacity-0 pointer-events-none'
          )}
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center gap-2">
              <img
                src="/assets/images/logos/ecosathi-logo.png"
                alt="EcoSathi"
                width={120}
                height={56}
                className="h-8 w-auto object-contain"
              />
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 text-text hover:text-forest-deep"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="p-6 space-y-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-forest-deep font-medium hover:bg-forest-light"
              >
                <Sidebar className="w-4 h-4 text-forest-deep" />
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="p-6 border-t border-border">
            <Button
              className="w-full"
              asChild
              to="/cart"
            >
              View Cart ({getItemCount()})
            </Button>
          </div>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  const shopLinks = [
    { name: 'Natural Face Packs', href: '/collections/natural-face-packs' },
    { name: 'Natural Hair Packs', href: '/collections/natural-hair-packs' },
    { name: 'Natural Soaps', href: '/collections/natural-soaps' },
    { name: 'Natural Oral Care', href: '/collections/natural-oral-care' },
  ];

  const communityLinks = [
    { name: 'Discover the Power of Nature', href: '/pages/about' },
    { name: 'Contact', href: '/pages/contact' },
  ];

  return (
    <footer className="mt-auto border-t border-border bg-ivory">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-16">
        <div className="lg:grid lg:grid-cols-4 lg:gap-12">
          <div className="mb-12 lg:mb-0 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <img
                src="/assets/images/logos/ecosathi-logo.png"
                alt="EcoSathi"
                width={130}
                height={54}
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-textMuted leading-relaxed max-w-xs">
              Pure, plant-based herbal care for a sustainable lifestyle.
            </p>
            <div className="flex gap-4 mt-10">
              <a href="#" className="w-10 h-10 rounded-lg border border-border bg-white flex items-center justify-center hover:bg-forest-light transition-colors text-textMuted">
                <span className="text-[10px] font-medium">IG</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-lg border border-border bg-white flex items-center justify-center hover:bg-forest-light transition-colors text-textMuted">
                <span className="text-[10px] font-medium">FB</span>
              </a>
            </div>
          </div>

          <div className="hidden lg:block">
            <h3 className="font-serif font-semibold text-forest-deep text-sm uppercase tracking-tighter mb-6">Shop</h3>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-textMuted text-sm hover:text-forest-deep transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:block mt-12 lg:mt-0">
            <h3 className="font-serif font-semibold text-forest-deep text-sm uppercase tracking-tighter mb-6">Community</h3>
            <ul className="space-y-3">
              {communityLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-textMuted text-sm hover:text-forest-deep transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 lg:mt-0">
            <h3 className="font-serif font-semibold text-forest-deep text-sm uppercase tracking-tighter mb-4">Join Our Email List</h3>
            <p className="text-sm text-textMuted max-w-xs mb-6">
              Get exclusive offers and early access to new products.
            </p>
            <div className="flex gap-2 max-w-xs">
              <input
                type="email"
                placeholder="Email address"
                className="input-field flex-1"
              />
              <Button variant="outline" size="sm" className="text-forest-deep border-forest-deep hover:bg-forest-deep hover:text-white px-4 whitespace-nowrap">
                Sign up
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-border flex flex-col lg:flex-row justify-between items-center gap-4 text-[10px] text-textMuted uppercase tracking-wider">
          <p>
            © 2026 <a href="https://ecosathi.com/" className="text-forest-deep hover:underline font-medium">EcoSathi</a>,
            <a href="https://www.shopify.com?utm_campaign=poweredby&utm_medium=shopify&utm_source=onlinestore" target="_blank" rel="nofollow" className="text-forest-deep hover:underline font-medium">Powered by Shopify</a>
            <a href="/policies/terms-of-service.html" className="text-forest-deep hover:underline font-medium">Terms and Policies</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function CartDrawer() {
  return null;
}