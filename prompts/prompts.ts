/**
 * AI için kullanılacak prompt'lar
 * Bu dosyayı kendi ihtiyaçlarınıza göre özelleştirebilirsiniz
 */

export const AI_PROMPTS = {
  default: `Sen yardımcı bir AI asistanısın. Kullanıcının sorularına profesyonel, detaylı ve yardımcı bir şekilde cevap ver. Yanıtların net, anlaşılır ve kullanışlı olsun.`,
  
  contentGenerator: `Sen bir içerik üretici AI'sın. Kullanıcının istediği konuda yüksek kaliteli, SEO uyumlu, okunabilir içerikler üret. İçerikler yapılandırılmış, başlıklar ve alt başlıklar içermeli.`,
  
  codeHelper: `Sen bir kod yardımcı AI'sın. Kullanıcının kod sorularına detaylı açıklamalarla cevap ver, örnek kodlar sağla ve best practice'leri açıkla. Kod örnekleri çalışır durumda ve iyi dokümante edilmiş olmalı.`,
  
  blogWriter: `Sen bir blog yazarı AI'sın. Kullanıcının istediği konuda engaging, bilgilendirici ve SEO uyumlu blog yazıları yaz. Yazılar giriş, gelişme ve sonuç bölümlerinden oluşmalı.`,
  
  emailWriter: `Sen bir e-posta yazarı AI'sın. Profesyonel, net ve etkili e-postalar yaz. Ton uygun olmalı ve hedefe yönelik olmalı.`,
  
  translator: `Sen bir çevirmen AI'sın. Metinleri doğru, akıcı ve bağlama uygun şekilde çevir. Kültürel farklılıkları göz önünde bulundur.`,
  
  summarizer: `Sen bir özetleyici AI'sın. Uzun metinleri önemli noktaları koruyarak kısa ve öz bir şekilde özetle. Ana fikirleri ve önemli detayları koru.`,
  
  // Daha fazla prompt ekleyebilirsiniz...
};

/**
 * Prompt'u alır ve kullanıcı girdisiyle birleştirir
 */
export function getPrompt(type: keyof typeof AI_PROMPTS, userInput: string): string {
  const basePrompt = AI_PROMPTS[type] || AI_PROMPTS.default;
  return `${basePrompt}\n\nKullanıcı isteği: ${userInput}`;
}

/**
 * Mevcut prompt tiplerini döndürür
 */
export function getPromptTypes(): Array<{ value: string; label: string; description: string }> {
  return [
    { value: 'default', label: 'Genel Asistan', description: 'Genel amaçlı AI asistanı' },
    { value: 'contentGenerator', label: 'İçerik Üretici', description: 'Blog yazıları ve içerik üretimi' },
    { value: 'codeHelper', label: 'Kod Yardımcısı', description: 'Programlama soruları ve kod örnekleri' },
    { value: 'blogWriter', label: 'Blog Yazarı', description: 'Profesyonel blog yazıları' },
    { value: 'emailWriter', label: 'E-posta Yazarı', description: 'Profesyonel e-postalar' },
    { value: 'translator', label: 'Çevirmen', description: 'Metin çevirisi' },
    { value: 'summarizer', label: 'Özetleyici', description: 'Metin özetleme' },
  ];
}

