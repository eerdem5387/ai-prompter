# AI Micro-SaaS Starter Kit

A ready-to-sell AI-powered micro-SaaS starter kit for the Whop platform.

## 🚀 Features

- **Next.js 14+** (App Router) - Modern React framework
- **Tailwind CSS + Shadcn/UI** - Professional and modern UI components
- **Supabase** - Fast database and authentication
- **OpenAI Integration** - AI features with GPT-4 and other models
- **Whop SDK** - Automatic subscription control and payment management

## 📁 Project Structure

```
├── /app
│   ├── /api
│   │   ├── /ai-generate      # Route handling AI requests
│   │   ├── /whop-webhook     # Payment data from Whop
│   │   └── /auth/whop/callback # Whop OAuth callback
│   ├── /dashboard            # Panel for premium members
│   ├── /login                # Login page with Whop OAuth
│   └── layout.tsx
├── /components               # Shadcn/UI components
├── /lib
│   ├── openai.ts             # OpenAI configuration
│   ├── whop.ts               # Whop SDK helpers
│   ├── supabase.ts           # Supabase client
│   └── utils.ts              # Utility functions
├── /prompts                  # AI prompts
├── .env.example              # Environment variables template
└── package.json
```

## 🛠️ Installation

### Quick Start

For detailed installation instructions, see the [SETUP.md](./SETUP.md) file.

**Automatic Installation:**
```bash
./scripts/setup.sh
```

**Manual Installation:**
```bash
# 1. Install dependencies
npm install

# 2. Create environment file
cp .env.example .env.local

# 3. Edit .env.local file and add API keys

# 4. Run Supabase migration
# Execute supabase/migrations/001_initial_schema.sql in Supabase SQL Editor

# 5. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔧 Configuration

### Whop OAuth Setup

1. Create a new OAuth application in Whop Developer Dashboard
2. Set the redirect URI: `http://localhost:3000/api/auth/whop/callback`
3. Add Client ID and Client Secret to `.env.local` file

### Supabase Setup

1. Create a new project in Supabase
2. Run `supabase/migrations/001_initial_schema.sql` in SQL Editor
3. This migration creates:
   - `subscriptions` table (for Whop subscriptions)
   - `ai_usage` table (for rate limiting)
   - Required indexes and triggers

### Whop Webhook Setup

1. Set your webhook endpoint in Whop Dashboard: `https://yourdomain.com/api/whop-webhook`
2. Select the following events:
   - `checkout.completed`
   - `subscription.created`
   - `subscription.cancelled`
   - `subscription.expired`

## 📝 Usage

### AI Generate API

```typescript
POST /api/ai-generate
{
  "userId": "whop_user_id",
  "prompt": "User question",
  "promptType": "default", // or "contentGenerator", "codeHelper", etc.
  "model": "gpt-4o-mini", // optional
  "temperature": 0.7, // optional
  "maxTokens": 1000 // optional
}
```

### Available Prompt Types

- `default` - General AI assistant
- `contentGenerator` - Content generator
- `codeHelper` - Code helper
- `blogWriter` - Blog writer
- `emailWriter` - Email writer
- `translator` - Translator
- `summarizer` - Summarizer

### Customizing Prompts

You can customize AI prompts or add new prompt types by editing the `/prompts/prompts.ts` file.

### Rate Limiting

By default, there is a limit of 100 requests per hour per user. You can customize this in the `lib/rate-limit.ts` file.

## 🚢 Deployment

### Vercel

1. Push the project to GitHub
2. Create a new project in Vercel
3. Add environment variables
4. Deploy

### Environment Variables

Set the following environment variables in production:

- `OPENAI_API_KEY`
- `WHOP_API_KEY`
- `WHOP_CLIENT_SECRET`
- `NEXT_PUBLIC_WHOP_CLIENT_ID`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_APP_URL`

## 📚 Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [Shadcn/UI](https://ui.shadcn.com)
- [Supabase Docs](https://supabase.com/docs)
- [OpenAI API](https://platform.openai.com/docs)
- [Whop SDK](https://docs.whop.com)

## 📄 License

This project is licensed under the MIT license.
