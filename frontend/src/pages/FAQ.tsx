import { useState } from 'react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';

const FAQS = [
  {
    q: 'What are EcoSathi products made from?',
    a: 'All our products are made from 100% natural, herbal ingredients sourced from trusted farms across India. We use no artificial colors, fragrances, or preservatives.',
  },
  {
    q: 'Are your products cruelty-free?',
    a: 'Yes, all EcoSathi products are cruelty-free and never tested on animals. We are committed to ethical and sustainable practices.',
  },
  {
    q: 'What is your shipping policy?',
    a: 'We offer free shipping on all orders above ₹500. Orders below ₹500 have a shipping fee of ₹99. Delivery typically takes 3-5 business days.',
  },
  {
    q: 'Can I return a product?',
    a: 'Yes, we accept returns within 30 days of delivery if the product is unopened and in original condition. Please contact our support team to initiate a return.',
  },
  {
    q: 'How do I track my order?',
    a: 'Once your order is shipped, you will receive a tracking number via email and SMS. You can also track your order from your account page.',
  },
  {
    q: 'Are your products suitable for all skin types?',
    a: 'Our products are formulated to be gentle and suitable for most skin types. However, we recommend doing a patch test before full application, especially if you have sensitive skin.',
  },
];

export function FAQ() {
  const [openItem, setOpenItem] = useState<number | null>(null);

  return (
    <div className="min-h-svh py-8 px-6 sm:px-8 lg:px-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-forest-deep mb-8">Frequently Asked Questions</h1>
        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="bg-white border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenItem(openItem === idx ? null : idx)}
                className="flex items-center justify-between w-full px-6 py-4 text-left"
              >
                <h3 className="font-medium text-text">{faq.q}</h3>
                <span className={openItem === idx ? 'text-forest-deep' : 'text-textMuted'}>
                  {openItem === idx ? '−' : '+'}
                </span>
              </button>
              {openItem === idx && (
                <div className="px-6 pb-4 text-sm text-textMuted leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}