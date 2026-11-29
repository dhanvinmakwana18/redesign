import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Lock, User } from 'lucide-react';

export function Register() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
  });
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem(
      'ecosathi-user',
      JSON.stringify({ email: formData.email, name: formData.firstName })
    );
    navigate('/account');
  };

  return (
    <div className="min-h-svh flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <img
            src="/assets/images/logos/ecosathi-logo.png"
            alt="EcoSathi"
            width={150}
            height={70}
            className="h-14 w-auto mx-auto object-contain mb-4"
          />
          <h1 className="text-2xl font-bold text-forest-deep">Create an account</h1>
          <p className="text-textMuted text-sm mt-2">Join the EcoSathi community</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">First Name</label>
              <Input
                type="text"
                placeholder="First name"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text mb-2">Last Name</label>
              <Input
                type="text"
                placeholder="Last name"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
              <Input
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="pl-10"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-2">Phone Number</label>
            <Input
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
              <Input
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              id="terms"
              className="accent-forest-deep"
            />
            <label htmlFor="terms" className="text-textMuted">
              I agree to the <a href="#" className="text-forest-deep hover:underline">Terms of Service</a> and <a href="#" className="text-forest-deep hover:underline">Privacy Policy</a>
            </label>
          </div>
          <Button type="submit" className="w-full">
            Create Account
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-textMuted">
          Already have an account?{' '}
          <Link to="/account/login" className="text-forest-deep font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}