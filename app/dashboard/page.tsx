'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import type { AIGenerateResponse } from '@/types';

export default function DashboardPage() {
  const router = useRouter();
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [usage, setUsage] = useState<{ prompt_tokens: number; completion_tokens: number; total_tokens: number } | null>(null);

  useEffect(() => {
    // Kullanıcı ID'sini URL parametrelerinden veya localStorage'dan al
    const searchParams = new URLSearchParams(window.location.search);
    const urlUserId = searchParams.get('userId');
    const storedUserId = localStorage.getItem('whop_user_id');
    
    // Test modu: Eğer hiç userId yoksa, test için otomatik bir userId kullan
    const currentUserId = urlUserId || storedUserId || 'test-user-123';
    
    // URL'den geldiyse veya test modundaysa localStorage'a kaydet
    if (urlUserId || !storedUserId) {
      localStorage.setItem('whop_user_id', currentUserId);
    }
    
    setUserId(currentUserId);
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || !userId) return;

    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await fetch('/api/ai-generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          prompt: prompt.trim(),
          promptType: 'default',
        }),
      });

      const data: AIGenerateResponse = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Bir hata oluştu');
      }

      if (data.success && data.response) {
        setResponse(data.response);
        if (data.usage) {
          setUsage(data.usage);
        }
      }
    } catch (err: any) {
      setError(err.message || 'Bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('whop_user_id');
    router.push('/login');
  };

  if (!userId) {
    return null; // veya loading spinner
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
                Premium Dashboard
              </h1>
              <Badge variant="secondary">Active</Badge>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              AI asistanınızı kullanmaya başlayın
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Çıkış Yap
          </Button>
        </div>

        {/* Main Content */}
        <div className="mx-auto max-w-4xl space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Asistan</CardTitle>
              <CardDescription>
                Sorunuzu yazın ve AI'dan yanıt alın
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="prompt"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Sorunuzu veya isteğinizi yazın
                  </label>
                  <textarea
                    id="prompt"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows={6}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm shadow-sm focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
                    placeholder="Örn: Bana bir blog yazısı yaz..."
                    disabled={loading}
                  />
                  <p className="mt-2 text-xs text-slate-500">
                    {prompt.length}/10000 karakter
                  </p>
                </div>

                <Button
                  type="submit"
                  disabled={loading || !prompt.trim()}
                  className="w-full"
                  size="lg"
                >
                  {loading ? 'İşleniyor...' : 'Gönder'}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Error Alert */}
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Hata</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Response Card */}
          {response && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Yanıt</CardTitle>
                  {usage && (
                    <div className="flex gap-2">
                      <Badge variant="outline">
                        {usage.total_tokens} tokens
                      </Badge>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose prose-slate max-w-none text-slate-700 dark:prose-invert dark:text-slate-300">
                  <p className="whitespace-pre-wrap leading-relaxed">{response}</p>
                </div>
                {usage && (
                  <div className="mt-4 flex gap-4 text-xs text-slate-500">
                    <span>Prompt: {usage.prompt_tokens} tokens</span>
                    <span>Completion: {usage.completion_tokens} tokens</span>
                    <span>Total: {usage.total_tokens} tokens</span>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

