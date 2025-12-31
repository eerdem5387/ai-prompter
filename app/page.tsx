import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Hero Section */}
      <main className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
        <div className="text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm shadow-sm dark:bg-slate-800">
            <Badge variant="secondary">Premium</Badge>
            <span className="text-slate-600 dark:text-slate-400">Whop Platform Ready</span>
          </div>
          
          <h1 className="text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-6xl lg:text-7xl">
            AI Micro-SaaS
            <br />
            <span className="bg-gradient-to-r from-slate-600 to-slate-400 bg-clip-text text-transparent dark:from-slate-400 dark:to-slate-600">
              Starter Kit
            </span>
          </h1>
          
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            Whop platformunda satışa sunabileceğiniz, hazır AI entegrasyonlu
            micro-SaaS başlangıç kiti. Hemen başlayın ve premium özelliklerin
            keyfini çıkarın.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/login">Giriş Yap</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-24 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <div className="mb-2 text-3xl">🤖</div>
              <CardTitle>AI Entegrasyonu</CardTitle>
              <CardDescription>
                OpenAI API ile güçlendirilmiş AI özellikleri. GPT-4, GPT-3.5 ve daha fazlası.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 text-3xl">💳</div>
              <CardTitle>Whop Entegrasyonu</CardTitle>
              <CardDescription>
                Otomatik abonelik kontrolü ve ödeme yönetimi. Webhook desteği ile.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 text-3xl">🎨</div>
              <CardTitle>Modern UI</CardTitle>
              <CardDescription>
                Shadcn/UI ile profesyonel arayüz tasarımı. Dark mode desteği.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 text-3xl">⚡</div>
              <CardTitle>Hızlı Kurulum</CardTitle>
              <CardDescription>
                Supabase ile hızlı veritabanı kurulumu. Migration dosyaları dahil.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 text-3xl">🔒</div>
              <CardTitle>Güvenlik</CardTitle>
              <CardDescription>
                Rate limiting, input validation ve güvenli API yapılandırması.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 text-3xl">📊</div>
              <CardTitle>Kullanım Takibi</CardTitle>
              <CardDescription>
                Token kullanımı takibi ve detaylı analytics desteği.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Tech Stack */}
        <div className="mt-24">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              Teknoloji Stack
            </h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              Modern ve güvenilir teknolojilerle geliştirildi
            </p>
          </div>
          
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Badge variant="outline" className="px-4 py-2">Next.js 14+</Badge>
            <Badge variant="outline" className="px-4 py-2">TypeScript</Badge>
            <Badge variant="outline" className="px-4 py-2">Tailwind CSS</Badge>
            <Badge variant="outline" className="px-4 py-2">Shadcn/UI</Badge>
            <Badge variant="outline" className="px-4 py-2">Supabase</Badge>
            <Badge variant="outline" className="px-4 py-2">OpenAI</Badge>
            <Badge variant="outline" className="px-4 py-2">Whop SDK</Badge>
          </div>
        </div>
      </main>
    </div>
  );
}
