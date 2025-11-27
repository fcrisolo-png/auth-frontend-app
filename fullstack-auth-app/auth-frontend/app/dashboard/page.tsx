// auth-frontend/app/dashboard/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      // If no token, redirect to login
      router.push('/login');
    } else {
      // 💡 In a real app, you would validate the token against your backend here
      setIsAuthenticated(true);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    router.push('/login');
  };

  if (!isAuthenticated) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="flex justify-center items-center h-screen bg-green-50">
      <Card className="w-full max-w-lg p-6">
        <CardHeader>
          <CardTitle className="text-3xl text-green-700">🔐 Dashboard Access Granted!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-lg">Welcome back, Francis. This content is protected by your NestJS API token.</p>
          <p className="mb-6">You have successfully integrated Next.js, ShadCN, and NestJS authentication.</p>
          <Button onClick={handleLogout} variant="destructive">
            Logout
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}