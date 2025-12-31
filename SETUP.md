# 🚀 Setup Guide

This guide contains all the steps needed to get the AI Micro-SaaS Starter Kit ready for sale.

## 📋 Prerequisites

- Node.js 18+ and npm
- Supabase account
- OpenAI API key
- Whop Developer account

## 🔧 Step 1: Project Setup

### Automatic Setup (Recommended)

```bash
./scripts/setup.sh
```

### Manual Setup

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env.local
```

## 🔑 Step 2: Setting Up API Keys

Edit the `.env.local` file and add the following keys:

### OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a new API key
3. Add it to `.env.local`:
   ```
   OPENAI_API_KEY=sk-...
   ```

### Supabase Credentials
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Create a new project
3. Get the information from Project Settings > API
4. Add to `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   SUPABASE_SERVICE_ROLE_KEY=eyJ...
   ```

### Whop API Key
1. Go to [Whop Developer Dashboard](https://whop.com/developers)
2. Create a new application
3. Get the API keys
4. Add to `.env.local`:
   ```
   WHOP_API_KEY=...
   NEXT_PUBLIC_WHOP_CLIENT_ID=...
   WHOP_CLIENT_SECRET=...
   WHOP_WEBHOOK_SECRET=... (optional)
   ```

### App URL
```
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

For production:
```
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

## 🗄️ Step 3: Supabase Database Setup

1. Go to Supabase Dashboard
2. Open SQL Editor
3. Copy the contents of `supabase/migrations/001_initial_schema.sql`
4. Execute it in SQL Editor

This migration creates:
- `subscriptions` table (for Whop subscriptions)
- `ai_usage` table (for rate limiting)
- Required indexes and triggers

## 🔐 Step 4: Whop OAuth Configuration

1. Create your OAuth application in Whop Developer Dashboard
2. Set the redirect URI:
   - Development: `http://localhost:3000/api/auth/whop/callback`
   - Production: `https://yourdomain.com/api/auth/whop/callback`
3. Add Client ID and Client Secret to `.env.local` file

## 📡 Step 5: Whop Webhook Configuration

1. Set your webhook endpoint in Whop Dashboard:
   - Development: `http://localhost:3000/api/whop-webhook` (use a tool like ngrok)
   - Production: `https://yourdomain.com/api/whop-webhook`
2. Select the following events:
   - `checkout.completed`
   - `subscription.created`
   - `subscription.cancelled`
   - `subscription.expired`
3. Add webhook secret to `.env.local` file (optional but recommended)

## 🧪 Step 6: Testing

```bash
# Start development server
npm run dev
```

1. Go to `http://localhost:3000` in your browser
2. Login with Whop from the login page
3. Test the AI feature in the dashboard

## 🚀 Step 7: Deploy to Production

### Vercel (Recommended)

1. Push the project to GitHub
2. Sign in to [Vercel](https://vercel.com)
3. Create a new project and select your GitHub repo
4. Add environment variables (all variables from `.env.local` file)
5. Deploy

### Other Platforms

Since the project is a standard Next.js project, it works on any Node.js hosting platform:
- Railway
- Render
- DigitalOcean App Platform
- AWS Amplify

## ✅ Checklist

After installation is complete, check the following:

- [ ] All API keys are in `.env.local` file
- [ ] Supabase migration has been executed
- [ ] Whop OAuth is configured
- [ ] Whop webhook is configured
- [ ] Development server is running
- [ ] Login flow is working
- [ ] AI generate API is working
- [ ] Subscription check is working

## 🐛 Troubleshooting

### "WHOP_API_KEY is not set" error
- Make sure `WHOP_API_KEY` is defined in `.env.local` file
- Restart the server

### Supabase connection error
- Make sure Supabase URL and keys are correct
- Check that your Supabase project is active

### OpenAI API error
- Make sure the API key is valid
- Check billing settings

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Whop Developer Docs](https://docs.whop.com)

## 💡 Tips

1. **Use ngrok for development**: Expose your local server to test Whop webhooks
2. **Keep environment variables secure**: Never commit `.env.local` file
3. **Adjust rate limiting**: You can customize limits in `lib/rate-limit.ts` file
4. **Customize prompts**: Edit `prompts/prompts.ts` file according to your needs
