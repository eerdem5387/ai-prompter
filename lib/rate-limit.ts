import { createServerClient } from './supabase';

interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
}

const DEFAULT_CONFIG: RateLimitConfig = {
  maxRequests: 100, // 100 istek
  windowMs: 60 * 60 * 1000, // 1 saat
};

/**
 * Rate limiting kontrolü yapar
 * @param userId - Kullanıcı ID'si
 * @param config - Rate limit yapılandırması
 * @returns Rate limit aşıldı mı?
 */
export async function checkRateLimit(
  userId: string,
  config: RateLimitConfig = DEFAULT_CONFIG
): Promise<{ allowed: boolean; remaining: number; resetAt: Date }> {
  try {
    const supabase = createServerClient();
    const now = new Date();
    const windowStart = new Date(now.getTime() - config.windowMs);

    // Son 1 saatteki istekleri say
    const { data: usage, error } = await supabase
      .from('ai_usage')
      .select('id')
      .eq('user_id', userId)
      .gte('created_at', windowStart.toISOString());

    if (error) {
      console.error('Rate limit check error:', error);
      // Hata durumunda izin ver (fail-open)
      return { allowed: true, remaining: config.maxRequests, resetAt: new Date(now.getTime() + config.windowMs) };
    }

    const requestCount = usage?.length || 0;
    const remaining = Math.max(0, config.maxRequests - requestCount);
    const allowed = requestCount < config.maxRequests;
    const resetAt = new Date(now.getTime() + config.windowMs);

    return { allowed, remaining, resetAt };
  } catch (error) {
    console.error('Rate limit check error:', error);
    // Hata durumunda izin ver
    return { allowed: true, remaining: config.maxRequests, resetAt: new Date() };
  }
}

/**
 * AI kullanımını kaydeder
 * @param userId - Kullanıcı ID'si
 * @param usage - Token kullanım bilgileri
 */
export async function recordUsage(
  userId: string,
  usage: { prompt_tokens: number; completion_tokens: number; total_tokens: number }
) {
  try {
    const supabase = createServerClient();
    await supabase.from('ai_usage').insert({
      user_id: userId,
      prompt_tokens: usage.prompt_tokens,
      completion_tokens: usage.completion_tokens,
      total_tokens: usage.total_tokens,
    });
  } catch (error) {
    console.error('Record usage error:', error);
    // Hata durumunda sessizce devam et
  }
}

