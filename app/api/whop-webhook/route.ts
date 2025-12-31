import { NextRequest, NextResponse } from 'next/server';
import { handleWhopWebhook } from '@/lib/whop';
import { createServerClient } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    // Webhook payload'ını al
    const payload = await req.json();

    // Webhook'u doğrula ve işle
    const processedData = await handleWhopWebhook(payload);

    // Webhook event tipine göre işlem yap
    const eventType = payload.type || payload.event;

    switch (eventType) {
      case 'checkout.completed':
      case 'subscription.created':
        // Yeni abonelik oluşturuldu
        // Supabase'e kaydet
        const supabase = createServerClient();
        await supabase.from('subscriptions').upsert({
          whop_user_id: payload.user_id || payload.user?.id,
          whop_subscription_id: payload.subscription_id || payload.subscription?.id,
          status: 'active',
          updated_at: new Date().toISOString(),
        });
        break;

      case 'subscription.cancelled':
      case 'subscription.expired':
        // Abonelik iptal edildi veya süresi doldu
        const supabaseClient = createServerClient();
        await supabaseClient.from('subscriptions').update({
          status: 'inactive',
          updated_at: new Date().toISOString(),
        }).eq('whop_subscription_id', payload.subscription_id || payload.subscription?.id);
        break;

      default:
        console.log('Unhandled webhook event:', eventType);
    }

    return NextResponse.json({ success: true, received: true });
  } catch (error: any) {
    console.error('Whop Webhook Error:', error);
    return NextResponse.json(
      { error: error.message || 'Webhook işlenirken hata oluştu' },
      { status: 500 }
    );
  }
}

// Webhook doğrulama için GET endpoint (Whop bazen GET isteği gönderebilir)
export async function GET(req: NextRequest) {
  return NextResponse.json({ message: 'Whop webhook endpoint is active' });
}

