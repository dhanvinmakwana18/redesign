import { Link } from 'react-router-dom';

export function About() {
  return (
    <div className="min-h-svh py-8 px-6 sm:px-8 lg:px-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-forest-deep mb-6">About EcoSathi</h1>
        <div className="prose prose-lg text-textMuted max-w-none">
          <p>EcoSathi is a premium plant-based herbal care brand rooted in tradition and sustainability. We believe in the power of nature to nurture, heal, and transform.</p>
          <p>Our products are carefully crafted using traditional herbal ingredients, sourced responsibly and packaged eco-consciously. From face packs to hair care, each product is designed to support your natural beauty routine.</p>
          <p>We are committed to:</p>
          <ul className="list-disc pl-6 my-4 text-textMuted">
            <li>100% natural and herbal ingredients</li>
            <li>Plastic-free, eco-friendly packaging</li>
            <li>Cruelty-free and skin-safe formulations</li>
            <li>Sustainable sourcing and fair trade practices</li>
          </ul>
        </div>
        <div className="mt-12 p-8 rounded-xl border border-border bg-ivory">
          <h3 className="text-xl font-bold text-forest-deep mb-4">Our Story</h3>
          <p className="text-textMuted leading-relaxed">
            Founded with a vision to bring authentic Ayurvedic herbal care to modern homes, EcoSathi combines traditional wisdom with contemporary needs. Every product is a testament to our commitment to quality, purity, and sustainability.
          </p>
        </div>
        <div className="mt-8 flex items-center gap-4">
          <Link to="/collections/all" className="flex items-center gap-2 px-6 py-3 bg-forest-deep text-white font-medium text-sm rounded-md hover:bg-earth transition-colors">
            Shop Natural Products
          </Link>
        </div>
      </div>
    </div>
  );
}