import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/3">
            <div className="flex items-center gap-2 mb-6">
              <img
                src="/assets/images/logos/ecosathi-logo.png"
                alt="EcoSathi"
                width={130}
                height={54}
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-textMuted max-w-xs">
              Pure, plant-based herbal care for a sustainable lifestyle.
            </p>
            <div className="flex flex-col gap-4 mt-6">
              <h3 className="text-sm font-bold text-forest-deep uppercase tracking-wider">
                Join Our Email List
              </h3>
              <p className="text-sm text-textMuted">
                Get exclusive deals and early access to new products.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Email address"
                  className="input-field"
                />
                <Button variant="outline" size="sm" className="text-forest-deep border-forest-deep hover:bg-forest-deep hover:text-white">
                  Sign up
                </Button>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex lg:w-2/3 flex-col lg:grid lg:grid-cols-4 gap-12 border-t border-border pt-12 mt-12">
            <div>
              <h3 className="font-bold text-text mb-4">Shop</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/collections/all"
                    className="text-textMuted text-sm hover:text-forest-deep transition-colors"
                  >
                    Natural Face Packs
                  </Link>
                </li>
                <li>
                  <Link
                    to="/collections/natural-hair-packs"
                    className="text-textMuted text-sm hover:text-forest-deep transition-colors"
                  >
                    Natural Hair Packs
                  </Link>
                </li>
                <li>
                  <Link
                    to="/collections/natural-soaps"
                    className="text-textMuted text-sm hover:text-forest-deep transition-colors"
                  >
                    Natural Soaps
                  </Link>
                </li>
                <li>
                  <Link
                    to="/collections/natural-oral-care"
                    className="text-textMuted text-sm hover:text-forest-deep transition-colors"
                  >
                    Natural Oral Care
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-text mb-4">Community</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/blogs/discover-the-power-of-nature"
                    className="text-textMuted text-sm hover:text-forest-deep transition-colors"
                  >
                    Discover the Power of Nature
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pages/faq"
                    className="text-textMuted text-sm hover:text-forest-deep transition-colors"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pages/shipping-handling"
                    className="text-textMuted text-sm hover:text-forest-deep transition-colors"
                  >
                    Shipping & Handling
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pages/contact"
                    className="text-textMuted text-sm hover:text-forest-deep transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col lg:flex-row justify-between items-center gap-4 text-xs text-textMuted">
          <p>
            © 2026{' '}
            <a
              href="https://ecosathi.com/"
              title=""
              className="hover:underline"
            >
              EcoSathi
            </a>
            ,{' '}
            <a
              href="https://www.shopify.com?utm_campaign=poweredby&utm_medium=shopify&utm_source=onlinestore"
              target="_blank"
              rel="nofollow"
              className="hover:underline"
            >
              Powered by Shopify
            </a>{' '}
            <a
              href="/policies/terms-of-service.html"
              className="hover:underline"
            >
              Terms and Policies
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}