import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('ecosathi-user', JSON.stringify({ email, name: email.split('@')[0] }));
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
          <h1 className="text-2xl font-bold text-forest-deep">Welcome back</h1>
          <p className="text-textMuted text-sm mt-2">Sign in to your EcoSathi account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-text mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="relative">
            <label className="block text-sm font-medium text-text mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-textMuted hover:text-forest-deep"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-textMuted cursor-pointer">
              <input type="checkbox" className="accent-forest-deep" />
              Remember me
            </label>
            <a href="#" className="text-sm text-forest-deep hover:underline">Forgot password?</a>
          </div>
          <Button type="submit" className="w-full">
            Sign In
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-textMuted">
          Don't have an account?{' '}
          <Link to="/account/register" className="text-forest-deep font-medium hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}