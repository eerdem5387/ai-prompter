#!/bin/bash

# AI Micro-SaaS Starter Kit - Kurulum Scripti
# Bu script projeyi hızlıca kurmanıza yardımcı olur

set -e

echo "🚀 AI Micro-SaaS Starter Kit Kurulumu Başlatılıyor..."
echo ""

# Renkler
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# .env.local dosyası kontrolü
if [ ! -f .env.local ]; then
    echo -e "${YELLOW}⚠️  .env.local dosyası bulunamadı. .env.example'dan oluşturuluyor...${NC}"
    cp .env.example .env.local
    echo -e "${GREEN}✅ .env.local dosyası oluşturuldu.${NC}"
    echo -e "${YELLOW}📝 Lütfen .env.local dosyasını düzenleyip API key'lerinizi ekleyin!${NC}"
else
    echo -e "${GREEN}✅ .env.local dosyası mevcut.${NC}"
fi

# Node modules kontrolü
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Bağımlılıklar yükleniyor...${NC}"
    npm install
    echo -e "${GREEN}✅ Bağımlılıklar yüklendi.${NC}"
else
    echo -e "${GREEN}✅ Bağımlılıklar mevcut.${NC}"
fi

# Supabase migration kontrolü
if [ -f "supabase/migrations/001_initial_schema.sql" ]; then
    echo -e "${GREEN}✅ Supabase migration dosyası mevcut.${NC}"
    echo -e "${YELLOW}📝 Supabase SQL Editor'de bu dosyayı çalıştırmayı unutmayın!${NC}"
else
    echo -e "${RED}❌ Supabase migration dosyası bulunamadı!${NC}"
fi

echo ""
echo -e "${GREEN}✨ Kurulum tamamlandı!${NC}"
echo ""
echo "📋 Sonraki adımlar:"
echo "1. .env.local dosyasını düzenleyip API key'lerinizi ekleyin"
echo "2. Supabase'de migration dosyasını çalıştırın (supabase/migrations/001_initial_schema.sql)"
echo "3. npm run dev ile development server'ı başlatın"
echo ""
echo "📚 Daha fazla bilgi için README.md dosyasına bakın."

