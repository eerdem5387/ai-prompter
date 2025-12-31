'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const errorParam = searchParams.get('error');
    if (errorParam) {
      setError(decodeURIComponent(errorParam));
    }
  }, [searchParams]);

  const handleWhopLogin = async () => {
    setLoading(true);
    try {
      // Whop OAuth URL'ini oluştur
      // Bu URL'i Whop dashboard'unuzdan alacaksınız
      const whopOAuthUrl = process.env.NEXT_PUBLIC_WHOP_OAUTH_URL || 
        'https://whop.com/oauth/authorize';

      const clientId = process.env.NEXT_PUBLIC_WHOP_CLIENT_ID;
      const redirectUri = `${window.location.origin}/api/auth/whop/callback`;

      if (!clientId) {
        alert('Whop OAuth yapılandırması eksik!');
        return;
      }

      // OAuth URL'ine yönlendir
      const authUrl = `${whopOAuthUrl}?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=read`;
      
      window.location.href = authUrl;
    } catch (error) {
      console.error('Login error:', error);
      alert('Giriş yapılırken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-white p-8 shadow-xl dark:bg-slate-800">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Giriş Yap
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Whop hesabınızla giriş yaparak devam edin
          </p>
        </div>

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 p-4 text-red-800 dark:bg-red-900/20 dark:text-red-200">
            <p className="text-sm font-medium">Hata:</p>
            <p className="mt-1 text-sm">{error}</p>
          </div>
        )}

        <div className="mt-8">
          <button
            onClick={handleWhopLogin}
            disabled={loading}
            className="w-full rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-100"
          >
            {loading ? 'Yönlendiriliyor...' : 'Whop ile Giriş Yap'}
          </button>
        </div>

        <p className="text-center text-xs text-slate-500 dark:text-slate-400">
          Giriş yaparak{' '}
          <a href="#" className="font-medium text-slate-900 hover:text-slate-700 dark:text-slate-300">
            Kullanım Şartları
          </a>{' '}
          ve{' '}
          <a href="#" className="font-medium text-slate-900 hover:text-slate-700 dark:text-slate-300">
            Gizlilik Politikası
          </a>
          'nı kabul etmiş olursunuz.
        </p>
      </div>
    </div>
  );
}

