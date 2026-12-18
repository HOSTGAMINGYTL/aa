'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, User, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import toast from 'react-hot-toast';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          password: data.password,
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || 'Registration failed');
      }

      toast.success('Account created! Please sign in.');
      router.push('/login');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <span className="text-2xl font-bold text-dark-900 dark:text-white">AnimeStream</span>
          </Link>
          <h1 className="text-2xl font-bold text-dark-900 dark:text-white">Create an account</h1>
          <p className="text-dark-600 dark:text-dark-400 mt-2">Start your free trial today</p>
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle>Join AnimeStream</CardTitle>
            <CardDescription>Enter your details to create an account</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input
                label="Name"
                type="text"
                error={errors.name?.message}
                {...register('name')}
                placeholder="John Doe"
                autoComplete="name"
                leftIcon={<User className="h-5 w-5 text-dark-400" />}
              />

              <Input
                label="Email"
                type="email"
                error={errors.email?.message}
                {...register('email')}
                placeholder="you@example.com"
                autoComplete="email"
                leftIcon={<Mail className="h-5 w-5 text-dark-400" />}
              />

              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  error={errors.password?.message}
                  {...register('password')}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  leftIcon={<Lock className="h-5 w-5 text-dark-400" />}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-[38px] text-dark-400 hover:text-dark-600 dark:hover:text-dark-300"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>

              <div className="relative">
                <Input
                  label="Confirm Password"
                  type={showPassword ? 'text' : 'password'}
                  error={errors.confirmPassword?.message}
                  {...register('confirmPassword')}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  leftIcon={<Lock className="h-5 w-5 text-dark-400" />}
                />
              </div>

              <div className="flex items-start gap-2 text-sm text-dark-600 dark:text-dark-400">
                <input type="checkbox" id="terms" required className="mt-1 rounded border-dark-300 text-primary-600 focus:ring-primary-500" />
                <label htmlFor="terms">
                  I agree to the <Link href="/terms" className="text-primary-600 hover:text-primary-700">Terms of Service</Link> and <Link href="/privacy" className="text-primary-600 hover:text-primary-700">Privacy Policy</Link>
                </label>
              </div>

              <Button type="submit" className="w-full" size="lg" loading={isLoading}>
                Create Account
              </Button>
            </form>
          </CardContent>

          <div className="mt-6 text-center text-sm text-dark-600 dark:text-dark-400">
            Already have an account?{' '}
            <Link href="/login" className="text-primary-600 hover:text-primary-700 dark:text-primary-400 font-medium">
              Sign in
            </Link>
          </div>
        </Card>

        <p className="mt-6 text-center text-xs text-dark-500 dark:text-dark-400">
          By signing up, you agree to receive marketing emails. You can unsubscribe at any time.
        </p>
      </div>
    </div>
  );
}
