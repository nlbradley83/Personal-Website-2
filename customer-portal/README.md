# Novulty EngageHub - Customer Portal

A comprehensive customer portal for managing Google Business Profile automation services, built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

### Customer-Facing Features
- **Dashboard**: Real-time metrics and performance overview
- **Review Management**: Monitor reviews and automated responses
- **Performance Reports**: Detailed analytics with charts and trends
- **Account Management**: Profile settings, billing, and subscription management
- **Onboarding Flow**: Multi-step client intake process with business archetype selection
- **Support Center**: FAQ, contact forms, and help documentation
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile

### Admin Features
- **Admin Dashboard**: System-wide metrics and client monitoring
- **Client Management**: View all clients, MRR, and status
- **System Health Monitoring**: Track automation success rates and uptime
- **Alert Management**: Monitor and respond to issues

### Technical Features
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **API Routes** for webhooks and data fetching
- **Webhook Integration** for GoHighLevel
- **Responsive Layout** with mobile navigation
- **Authentication System** (demo implementation)

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Git

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd customer-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your configuration:
   ```env
   NEXT_PUBLIC_APP_URL=http://localhost:3001
   NEXT_PUBLIC_APP_NAME=Novulty EngageHub

   # API Configuration
   GHL_API_KEY=your_ghl_api_key
   GHL_WEBHOOK_SECRET=your_webhook_secret

   # Database (when implemented)
   DATABASE_URL=your_database_url

   # Authentication (when implemented)
   JWT_SECRET=your_jwt_secret
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3001](http://localhost:3001)

## 📁 Project Structure

```
customer-portal/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── webhooks/ghl/         # GoHighLevel webhooks
│   │   └── metrics/              # Metrics API
│   ├── auth/                     # Authentication pages
│   │   ├── login/
│   │   └── signup/
│   ├── dashboard/                # Main dashboard
│   ├── account/                  # Account management
│   ├── reports/                  # Performance reports
│   ├── support/                  # Support center
│   ├── onboarding/               # Client onboarding
│   ├── admin/                    # Admin dashboard
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Landing page
│   └── globals.css               # Global styles
├── components/                   # React components
│   ├── layout/                   # Layout components
│   │   └── DashboardLayout.tsx
│   ├── ui/                       # UI components
│   ├── dashboard/                # Dashboard components
│   └── charts/                   # Chart components
├── public/                       # Static assets
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── tailwind.config.ts            # Tailwind config
├── next.config.js                # Next.js config
└── README.md                     # This file
```

## 🎨 Key Pages

### Public Pages
- `/` - Landing page with features, pricing, and CTA
- `/auth/login` - Customer login
- `/auth/signup` - New account registration
- `/onboarding` - Multi-step client onboarding

### Protected Pages (Require Authentication)
- `/dashboard` - Main customer dashboard
- `/reports` - Performance analytics
- `/account` - Profile and billing settings
- `/support` - Help center and contact

### Admin Pages
- `/admin` - Admin operations dashboard

## 🔌 API Endpoints

### Webhooks
- `POST /api/webhooks/ghl` - GoHighLevel webhook handler
  - Handles: reviews, posts, automation events

### Data APIs
- `GET /api/metrics` - Fetch user metrics
- `POST /api/metrics` - Log custom metrics

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Set environment variables in Vercel Dashboard**
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env.local`

4. **Configure custom domain**
   - Add `portal.novulty.com` in Vercel project settings
   - Update DNS records as instructed by Vercel

### Deploy to Other Platforms

The portal can be deployed to any platform that supports Next.js:
- **Netlify**: Use Next.js plugin
- **AWS Amplify**: Configure build settings
- **DigitalOcean App Platform**: Use Node.js buildpack
- **Self-hosted**: Use `npm run build && npm start`

### Build for Production

```bash
npm run build
npm start
```

## 🔐 Security Considerations

### Current Demo Implementation
⚠️ **Important**: This portal currently uses demo authentication for demonstration purposes.

### Production Implementation Checklist
Before deploying to production, implement:

- [ ] Real authentication system (JWT, OAuth, or Auth0)
- [ ] Database integration (PostgreSQL, MongoDB, or Supabase)
- [ ] Webhook signature verification
- [ ] API rate limiting
- [ ] CORS configuration
- [ ] Environment variable security
- [ ] SSL/TLS certificates
- [ ] Input validation and sanitization
- [ ] CSRF protection
- [ ] Session management
- [ ] Password hashing (bcrypt)

## 🔗 GoHighLevel Integration

### Webhook Configuration

1. **In GoHighLevel Dashboard:**
   - Navigate to Settings → Webhooks
   - Create new webhook endpoint: `https://portal.novulty.com/api/webhooks/ghl`
   - Select events to monitor:
     - Review Created
     - Review Responded
     - Post Published
     - Automation Completed/Failed

2. **Configure Webhook Secret:**
   - Copy the webhook secret from GHL
   - Add to `.env.local` as `GHL_WEBHOOK_SECRET`

### API Integration

```typescript
// Example: Fetch client data from GHL
const response = await fetch('https://api.gohighlevel.com/v1/locations', {
  headers: {
    'Authorization': `Bearer ${process.env.GHL_API_KEY}`,
    'Content-Type': 'application/json'
  }
})
```

## 🎯 Pricing Tiers

The portal supports three service tiers:

| Tier | Price | Features |
|------|-------|----------|
| Foundation | $149/mo | Unlimited reviews, Weekly posts, 48hr SLA, Monthly reports |
| Professional | $249/mo | Everything in Foundation, Bi-weekly reports, 24hr SLA, Priority support |
| Enterprise | $349/mo | Everything in Pro, Weekly reports, 8hr SLA, Multi-location, Quarterly reviews |

## 📊 Demo Data

The portal includes demo data for:
- Review metrics and trends
- Profile performance
- Response times
- Client information

**To use your own data**: Replace demo data with API calls to your backend/database.

## 🛠️ Customization

### Branding
Update colors in `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    // Your brand colors
  }
}
```

### Logo
Replace logo component in:
- `app/page.tsx` (landing page)
- `components/layout/DashboardLayout.tsx`

### Email Templates
Configure email service in:
- `app/api/auth/` (welcome emails)
- `app/api/notifications/` (reports, alerts)

## 📱 Responsive Design

The portal is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

All components use Tailwind's responsive utilities (md:, lg:, etc.)

## 🧪 Testing

```bash
# Run linter
npm run lint

# Build test
npm run build
```

## 🐛 Troubleshooting

### Common Issues

**Port already in use**
```bash
# Change port in package.json or:
npm run dev -- -p 3002
```

**Module not found errors**
```bash
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors**
```bash
npm run lint
# Fix errors and rebuild
```

## 📚 Documentation

- [Next.js 14 Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [GoHighLevel API Documentation](https://highlevel.stoplight.io/)

## 🤝 Support

For technical support:
- Email: support@novulty.com
- Phone: (555) 123-4567
- Documentation: [docs.novulty.com](https://docs.novulty.com)

## 📝 License

Proprietary - Novulty Branding and Marketing © 2025

## 🎉 Acknowledgments

Built with:
- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- [TypeScript](https://www.typescriptlang.org/)

---

**Version**: 1.0.0
**Last Updated**: January 2025
**Maintainer**: Novulty Engineering Team
