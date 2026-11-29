import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-svh py-8 px-6 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {!submitted ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h1 className="text-3xl font-bold text-forest-deep">Contact Us</h1>
              <p className="text-textMuted text-lg">
                Have questions about our products or orders? We'd love to hear from you.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-forest-deep mt-0.5" />
                  <div>
                    <h4 className="font-medium text-text">Visit Us</h4>
                    <p className="text-sm text-textMuted">EcoSathi Headquarters<br/>Mumbai, Maharashtra 400001</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-forest-deep mt-0.5" />
                  <div>
                    <h4 className="font-medium text-text">Call Us</h4>
                    <p className="text-sm text-textMuted">+91 22 XXXX XXXX</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-forest-deep mt-0.5" />
                  <div>
                    <h4 className="font-medium text-text">Email Us</h4>
                    <p className="text-sm text-textMuted">support@ecosathi.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-forest-deep mt-0.5" />
                  <div>
                    <h4 className="font-medium text-text">Hours</h4>
                    <p className="text-sm text-textMuted">Mon - Sat: 10:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg border border-border shadow-sm">
              <form className="space-y-4">
                <h3 className="text-lg font-bold text-forest-deep mb-2">Send us a message</h3>
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="text-xs font-medium text-textMuted uppercase">Name</label>
                    <input type="text" className="input-field" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-textMuted uppercase">Email</label>
                    <input type="email" className="input-field" placeholder="you@example.com" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-textMuted uppercase">Subject</label>
                    <input type="text" className="input-field" placeholder="Order inquiry, product question..." />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-textMuted uppercase">Message</label>
                    <textarea rows={4} className="input-field" placeholder="How can we help?" />
                  </div>
                  <Button type="submit" className="w-full">
                    Send Message
                  </Button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          <div className="max-w-md mx-auto text-center py-20">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-forest-deep mb-2">Message Sent!</h2>
            <p className="text-textMuted text-sm mb-8">
              Thank you for reaching out. We'll get back to you within 24 hours.
            </p>
            <Button asChild to="/collections/all" className="w-auto">
              Continue Shopping
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}