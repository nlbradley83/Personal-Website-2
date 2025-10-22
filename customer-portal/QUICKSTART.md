# Quick Start Guide - Novulty EngageHub Customer Portal

Get your customer portal running in 5 minutes!

## ⚡ Installation (2 minutes)

```bash
# 1. Navigate to portal directory
cd customer-portal

# 2. Install dependencies
npm install

# 3. Copy environment variables
cp .env.example .env.local

# 4. Start development server
npm run dev
```

Portal is now running at **http://localhost:3001** 🎉

## 🎯 What You Get

### Customer Portal Features
- **Dashboard**: View metrics, reviews, and performance
- **Reports**: Detailed analytics with charts
- **Account Management**: Profile, billing, and settings
- **Support**: Help center and contact forms
- **Onboarding**: Multi-step client intake

### Admin Features
- **Admin Dashboard**: Monitor all clients and system health
- **Metrics**: Track MRR, automation success, and performance

## 🔑 Demo Access

The portal includes demo authentication for testing:

**Login**: Use any email and password at `/auth/login`

Example:
- Email: `demo@novulty.com`
- Password: `password123`

## 📱 Test the Portal

### Customer Journey
1. Visit http://localhost:3001
2. Click "Get Started" or "Login"
3. Use demo credentials to login
4. Explore the dashboard, reports, and settings

### Admin Access
1. Visit http://localhost:3001/admin
2. View system-wide metrics and client monitoring

## 🎨 Customization

### Update Branding
Edit `tailwind.config.ts` to change colors:
```typescript
primary: {
  600: '#your-color',  // Main brand color
}
```

### Update Logo
Replace logo component in:
- `app/page.tsx` (line 27)
- `components/layout/DashboardLayout.tsx` (line 48)

### Update Company Info
Edit content in:
- `app/page.tsx` - Landing page
- Footer contact information (line 290+)

## 🔌 Connect to GoHighLevel

### 1. Set Up Webhook
In your `.env.local`:
```env
GHL_API_KEY=your_api_key_here
GHL_WEBHOOK_SECRET=your_webhook_secret
```

### 2. Configure Webhook URL
In GoHighLevel dashboard:
- URL: `https://your-domain.com/api/webhooks/ghl`
- Events: Review Created, Review Responded, Post Published

### 3. Test Integration
Send test webhook to verify connection

## 🚀 Deploy to Production

### Vercel (Easiest - 5 minutes)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts, then:
vercel --prod
```

### Docker
```bash
docker-compose up -d
```

### VPS/Cloud Server
See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions

## 📊 Default Pricing Tiers

The portal includes three service tiers:

| Tier | Price | Key Features |
|------|-------|--------------|
| Foundation | $149/mo | Unlimited reviews, Weekly posts, 48hr SLA |
| Professional | $249/mo | Bi-weekly reports, 24hr SLA, Priority support |
| Enterprise | $349/mo | Weekly reports, 8hr SLA, Multi-location |

Edit pricing in:
- `app/page.tsx` (lines 200-280)
- `app/onboarding/page.tsx` (lines 320-360)

## 🗂️ Project Structure

```
customer-portal/
├── app/
│   ├── page.tsx              # Landing page
│   ├── dashboard/            # Main dashboard
│   ├── auth/                 # Login/signup
│   ├── account/              # Profile & billing
│   ├── reports/              # Analytics
│   ├── support/              # Help center
│   ├── onboarding/           # Client intake
│   └── admin/                # Admin panel
├── components/
│   └── layout/               # Shared layouts
├── public/                   # Static files
└── ...config files
```

## 🛠️ Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Run production build
npm run lint             # Check for errors

# Docker
docker-compose up        # Start all services
docker-compose down      # Stop all services
docker-compose logs      # View logs

# Deployment
vercel                   # Deploy to Vercel
vercel --prod            # Deploy to production
```

## 🐛 Troubleshooting

### Port 3001 already in use
```bash
# Option 1: Kill the process
lsof -i :3001
kill -9 <PID>

# Option 2: Use different port
npm run dev -- -p 3002
```

### Module not found errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build errors
```bash
npm run lint
# Fix reported issues
npm run build
```

## ✅ Production Checklist

Before going live:

- [ ] Replace demo authentication with real auth system
- [ ] Set up database (PostgreSQL recommended)
- [ ] Configure environment variables
- [ ] Set up SSL/TLS certificate
- [ ] Test GoHighLevel webhooks
- [ ] Configure domain (portal.novulty.com)
- [ ] Set up monitoring (Uptime Robot, Sentry)
- [ ] Configure email service
- [ ] Test payment integration
- [ ] Set up database backups

## 📚 Next Steps

1. **Read Full Documentation**: [README.md](./README.md)
2. **Deployment Guide**: [DEPLOYMENT.md](./DEPLOYMENT.md)
3. **Customize Branding**: Update colors, logo, and content
4. **Set Up Backend**: Implement authentication and database
5. **Connect GHL**: Configure webhooks and API integration
6. **Deploy**: Choose your deployment platform
7. **Monitor**: Set up logging and alerts

## 🆘 Need Help?

- **Documentation**: Full README and deployment guide included
- **Email**: support@novulty.com
- **Issues**: Create an issue in the repository

## 🎉 You're All Set!

Your customer portal is ready to customize and deploy. Start by exploring the demo, then customize for your brand.

---

**Built with**: Next.js 14, TypeScript, Tailwind CSS
**Last Updated**: January 2025
