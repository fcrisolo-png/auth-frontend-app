'use client'; 

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation'; 
import Link from 'next/link';
// Assuming your button component path based on your project structure
import { Button } from '@/components/ui/button'; 
import { Card } from '@/components/ui/card'; // Added Card for consistency with Dashboard page

export default function LoginPage() {
  const router = useRouter(); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setError('');

    // Basic Input Validation
    if (!email || !password) {
        setError("Please fill in both email and password.");
        setIsLoading(false);
        return;
    }

    try {
      // **CRITICAL:** Replace 'http://localhost:8000/api/auth/login' with your actual backend URL.
      const response = await fetch('http://localhost:8000/api/auth/login', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json(); 

      if (!response.ok) {
        throw new Error(data.message || 'Login failed. Check your network or credentials.');
      }

      // Successful Login:
      // 1. Store the token, which the Dashboard page uses for protected routes.
      localStorage.setItem('accessToken', data.token); 
      
      // 2. Redirect to the Dashboard
      router.push('/dashboard'); 

    } catch (err: any) { 
      console.error('Login error:', err);
      // Display error to the user
      setError(err.message || 'An unexpected error occurred during sign-in.'); 
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      {/* Use Card component for consistent styling */}
      <Card className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-3xl font-extrabold text-center text-gray-900">
          Sign In
        </h2>
        
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Email Input Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="name@example.com"
            />
          </div>

          {/* Password Input Field */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="********"
            />
          </div>

          {/* Display Error Message */}
          {error && (
            <div className="p-3 text-sm font-medium text-red-700 bg-red-100 border border-red-300 rounded-md text-center">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading} 
            className="w-full justify-center py-2 px-4"
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </Button>
        </form>

        {/* Link to Registration Page */}
        <p className="text-sm text-center text-gray-600">
          New user?{' '}
          <Link href="/register" className="font-medium text-indigo-600 hover:text-indigo-500">
            Create an account
          </Link>
        </p>
      </Card>
    </div>
  );
}