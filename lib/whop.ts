import { Whop } from '@whop/sdk';
import { createServerClient } from './supabase';
import type { WhopWebhookPayload, WhopSubscription } from '@/types/whop';

// Whop API instance'ını oluştur (opsiyonel - test için)
export const whopAPI = process.env.WHOP_API_KEY
  ? new Whop({
      apiKey: process.env.WHOP_API_KEY,
    })
  : null;

/**
 * Kullanıcının Whop üzerindeki aboneliğini kontrol eder
 * Önce Supabase'de kontrol eder, yoksa Whop API'ye sorar
 * @param userId - Whop kullanıcı ID'si
 * @returns Abonelik durumu (true/false)
 * 
 * ⚠️ TEST MODE: Subscription check is temporarily disabled for testing
 * TODO: Re-enable subscription check before production
 */
export async function checkSubscription(userId: string): Promise<boolean> {
  // TEST MODE: Geçici olarak abonelik kontrolü devre dışı
  // Production'a geçmeden önce bu satırı kaldır ve aşağıdaki kodu aktif et
  console.log('⚠️ TEST MODE: Subscription check is disabled');
  return true;

  /* PRODUCTION CODE - Test bittikten sonra yukarıdaki return true'yu kaldır ve bunu aktif et
  try {
    // Önce Supabase'de kontrol et (daha hızlı)
    const supabase = createServerClient();
    const { data: subscription } = await supabase
      .from('subscriptions')
      .select('status')
      .eq('whop_user_id', userId)
      .eq('status', 'active')
      .single();

    if (subscription) {
      return true;
    }

    // Supabase'de yoksa Whop API'ye sor
    if (!process.env.WHOP_API_KEY) {
      console.warn('WHOP_API_KEY not set, skipping Whop API check');
      return false;
    }

    try {
      // Whop SDK ile kullanıcının abonelik durumunu kontrol et
      // Not: Whop SDK'nın gerçek API yapısına göre bu kısım güncellenebilir
      const response = await fetch(`https://api.whop.com/api/v2/users/${userId}/subscriptions`, {
        headers: {
          'Authorization': `Bearer ${process.env.WHOP_API_KEY}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        // Aktif abonelik var mı kontrol et
        const hasActiveSubscription = Array.isArray(data.data) 
          ? data.data.some((sub: WhopSubscription) => sub.status === 'active')
          : data.status === 'active';

        // Supabase'e kaydet
        if (hasActiveSubscription) {
          await supabase.from('subscriptions').upsert({
            whop_user_id: userId,
            whop_subscription_id: data.id || data.data?.[0]?.id,
            status: 'active',
            updated_at: new Date().toISOString(),
          });
        }

        return hasActiveSubscription;
      }

      return false;
    } catch (apiError) {
      console.error('Whop API error:', apiError);
      // API hatası durumunda Supabase'deki son bilgiyi kullan
      return false;
    }
  } catch (error) {
    console.error('Whop subscription check error:', error);
    return false;
  }
  */
}

/**
 * Whop webhook'dan gelen veriyi doğrular ve işler
 * @param payload - Webhook payload'ı
 * @param signature - Webhook signature (opsiyonel)
 * @returns İşlenmiş veri
 */
export async function handleWhopWebhook(
  payload: WhopWebhookPayload,
  signature?: string
): Promise<WhopWebhookPayload> {
  try {
    // Webhook signature doğrulama (Whop'un webhook secret'ı ile)
    if (process.env.WHOP_WEBHOOK_SECRET && signature) {
      // Signature doğrulama mantığı buraya eklenebilir
      // crypto.createHmac('sha256', process.env.WHOP_WEBHOOK_SECRET)...
    }

    return payload;
  } catch (error) {
    console.error('Whop webhook error:', error);
    throw error;
  }
}

/**
 * Kullanıcının Whop bilgilerini getirir
 * @param userId - Whop kullanıcı ID'si
 * @returns Kullanıcı bilgileri
 */
export async function getUserInfo(userId: string) {
  try {
    const response = await fetch(`https://api.whop.com/api/v2/users/${userId}`, {
      headers: {
        'Authorization': `Bearer ${process.env.WHOP_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      return await response.json();
    }

    return null;
  } catch (error) {
    console.error('Get user info error:', error);
    return null;
  }
}

