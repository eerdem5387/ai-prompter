import { NextRequest, NextResponse } from 'next/server';
import { openai } from '@/lib/openai';
import { checkSubscription } from '@/lib/whop';
import { checkRateLimit, recordUsage } from '@/lib/rate-limit';
import { getPrompt } from '@/prompts/prompts';
import type { AIGenerateRequest, AIGenerateResponse } from '@/types';

export async function POST(req: NextRequest) {
  try {
    // Request body'den verileri al
    const body: AIGenerateRequest = await req.json();
    const { userId, prompt, promptType = 'default', model = 'gpt-4o-mini', temperature = 0.7, maxTokens = 1000 } = body;

    // Kullanıcı ID kontrolü
    if (!userId) {
      return NextResponse.json<AIGenerateResponse>(
        { success: false, error: 'Kullanıcı ID gerekli' },
        { status: 400 }
      );
    }

    // Prompt kontrolü
    if (!prompt || prompt.trim().length === 0) {
      return NextResponse.json<AIGenerateResponse>(
        { success: false, error: 'Prompt gerekli' },
        { status: 400 }
      );
    }

    // Prompt uzunluk kontrolü
    if (prompt.length > 10000) {
      return NextResponse.json<AIGenerateResponse>(
        { success: false, error: 'Prompt çok uzun (maksimum 10000 karakter)' },
        { status: 400 }
      );
    }

    // 1. Kullanıcının Whop üzerindeki aboneliğini kontrol et
    const isSubscriber = await checkSubscription(userId);

    if (!isSubscriber) {
      return NextResponse.json<AIGenerateResponse>(
        { success: false, error: 'Lütfen abonelik alın! Bu özellik sadece premium üyeler için.' },
        { status: 403 }
      );
    }

    // 2. Rate limiting kontrolü
    const rateLimit = await checkRateLimit(userId);
    if (!rateLimit.allowed) {
      return NextResponse.json<AIGenerateResponse>(
        {
          success: false,
          error: `Rate limit aşıldı. Lütfen ${new Date(rateLimit.resetAt).toLocaleTimeString('tr-TR')} sonra tekrar deneyin.`,
        },
        { status: 429 }
      );
    }

    // 3. Eğer abone ise AI isteğini işle
    const fullPrompt = getPrompt(promptType as keyof typeof import('@/prompts/prompts').AI_PROMPTS, prompt);

    // OpenAI API çağrısı
    const completion = await openai.chat.completions.create({
      model,
      messages: [
        {
          role: 'system',
          content: 'Sen yardımcı bir AI asistanısın. Kullanıcıya profesyonel ve yardımcı cevaplar ver.',
        },
        {
          role: 'user',
          content: fullPrompt,
        },
      ],
      temperature: Math.min(Math.max(temperature, 0), 2), // 0-2 arası
      max_tokens: Math.min(Math.max(maxTokens, 1), 4000), // 1-4000 arası
    });

    const aiResponse = completion.choices[0]?.message?.content || 'Yanıt oluşturulamadı.';
    const usage = completion.usage;

    // Kullanımı kaydet
    if (usage) {
      await recordUsage(userId, {
        prompt_tokens: usage.prompt_tokens,
        completion_tokens: usage.completion_tokens,
        total_tokens: usage.total_tokens,
      });
    }

    return NextResponse.json<AIGenerateResponse>({
      success: true,
      response: aiResponse,
      usage: usage ? {
        prompt_tokens: usage.prompt_tokens,
        completion_tokens: usage.completion_tokens,
        total_tokens: usage.total_tokens,
      } : undefined,
    });
  } catch (error: any) {
    console.error('AI Generate API Error:', error);

    // OpenAI API hatalarını daha iyi handle et
    if (error.response?.status === 429) {
      return NextResponse.json<AIGenerateResponse>(
        { success: false, error: 'OpenAI rate limit aşıldı. Lütfen daha sonra tekrar deneyin.' },
        { status: 429 }
      );
    }

    if (error.response?.status === 401) {
      return NextResponse.json<AIGenerateResponse>(
        { success: false, error: 'OpenAI API key geçersiz. Lütfen yapılandırmayı kontrol edin.' },
        { status: 500 }
      );
    }

    return NextResponse.json<AIGenerateResponse>(
      { success: false, error: error.message || 'Bir hata oluştu' },
      { status: 500 }
    );
  }
}

