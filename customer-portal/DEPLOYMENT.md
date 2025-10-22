# Deployment Guide - Novulty EngageHub Customer Portal

This guide covers deployment options for the customer portal, from development to production.

## Table of Contents
1. [Quick Start](#quick-start)
2. [Vercel Deployment (Recommended)](#vercel-deployment)
3. [Docker Deployment](#docker-deployment)
4. [VPS/Cloud Deployment](#vps-deployment)
5. [DNS Configuration](#dns-configuration)
6. [SSL/TLS Setup](#ssl-setup)
7. [Environment Variables](#environment-variables)
8. [Database Setup](#database-setup)
9. [Monitoring & Logging](#monitoring)
10. [Troubleshooting](#troubleshooting)

---

## Quick Start

### Development
```bash
npm install
npm run dev
```
Portal runs at http://localhost:3001

### Production Build
```bash
npm run build
npm start
```

---

## Vercel Deployment (Recommended)

### Why Vercel?
- Zero-config deployment
- Automatic SSL certificates
- Global CDN
- Serverless functions for API routes
- Free tier available

### Step-by-Step Deployment

#### 1. Install Vercel CLI
```bash
npm install -g vercel
```

#### 2. Login to Vercel
```bash
vercel login
```

#### 3. Deploy from Project Root
```bash
cd customer-portal
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? **Your account**
- Link to existing project? **No**
- What's your project's name? **novulty-portal**
- In which directory is your code located? **.**
- Want to override the settings? **No**

#### 4. Configure Environment Variables

In Vercel Dashboard:
1. Go to your project
2. Settings → Environment Variables
3. Add all variables from `.env.example`

```
NEXT_PUBLIC_APP_URL=https://portal.novulty.com
GHL_API_KEY=your_actual_key
JWT_SECRET=your_actual_secret
DATABASE_URL=your_database_url
```

#### 5. Configure Custom Domain

1. In Vercel project: Settings → Domains
2. Add domain: `portal.novulty.com`
3. Vercel will provide DNS records
4. Add records to your DNS provider (see DNS Configuration section)

#### 6. Deploy to Production
```bash
vercel --prod
```

### Vercel Deployment Configuration

Add `vercel.json` for custom configuration:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}
```

---

## Docker Deployment

### Prerequisites
- Docker installed
- Docker Compose installed

### Build and Run with Docker

#### 1. Build the Image
```bash
docker build -t novulty-portal .
```

#### 2. Run the Container
```bash
docker run -p 3001:3001 \
  -e DATABASE_URL="your_database_url" \
  -e GHL_API_KEY="your_ghl_key" \
  -e JWT_SECRET="your_jwt_secret" \
  novulty-portal
```

### Using Docker Compose

#### 1. Create `.env` File
```bash
cp .env.example .env
# Edit .env with your actual values
```

#### 2. Start All Services
```bash
docker-compose up -d
```

Services included:
- **app**: Next.js application (port 3001)
- **db**: PostgreSQL database (port 5432)
- **redis**: Redis cache (port 6379)
- **nginx**: Reverse proxy (ports 80, 443)

#### 3. Check Status
```bash
docker-compose ps
docker-compose logs app
```

#### 4. Stop Services
```bash
docker-compose down
```

### Production Docker Setup

#### 1. Update docker-compose.yml for Production
```yaml
services:
  app:
    image: novulty-portal:latest
    restart: always
    environment:
      - NODE_ENV=production
```

#### 2. Use Docker Secrets for Sensitive Data
```bash
echo "your_jwt_secret" | docker secret create jwt_secret -
```

---

## VPS/Cloud Deployment

Deploy to DigitalOcean, AWS EC2, or any VPS.

### Server Requirements
- Ubuntu 22.04 LTS or newer
- 2GB RAM minimum (4GB recommended)
- 20GB storage
- Node.js 18+
- PostgreSQL 15+
- Nginx (for reverse proxy)

### Step-by-Step VPS Setup

#### 1. SSH into Server
```bash
ssh root@your-server-ip
```

#### 2. Install Dependencies
```bash
# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# Install PostgreSQL
apt install -y postgresql postgresql-contrib

# Install Nginx
apt install -y nginx

# Install PM2 for process management
npm install -g pm2
```

#### 3. Set Up PostgreSQL
```bash
sudo -u postgres psql

CREATE DATABASE novulty_portal;
CREATE USER novulty WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE novulty_portal TO novulty;
\q
```

#### 4. Clone and Build Application
```bash
# Create application directory
mkdir -p /var/www/novulty-portal
cd /var/www/novulty-portal

# Clone repository (or upload files)
git clone <your-repo-url> .

# Install dependencies
npm ci

# Create .env file
cp .env.example .env
nano .env  # Edit with your values

# Build application
npm run build
```

#### 5. Configure PM2
```bash
# Create ecosystem file
cat > ecosystem.config.js << EOF
module.exports = {
  apps: [{
    name: 'novulty-portal',
    script: 'npm',
    args: 'start',
    cwd: '/var/www/novulty-portal',
    instances: 2,
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3001
    }
  }]
}
EOF

# Start application
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save

# Setup PM2 startup script
pm2 startup
```

#### 6. Configure Nginx Reverse Proxy

Create Nginx configuration:
```bash
nano /etc/nginx/sites-available/novulty-portal
```

Add configuration:
```nginx
server {
    listen 80;
    server_name portal.novulty.com;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable site:
```bash
ln -s /etc/nginx/sites-available/novulty-portal /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

#### 7. Set Up Firewall
```bash
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw enable
```

---

## DNS Configuration

### Configure DNS Records

Add these records at your DNS provider (e.g., Cloudflare, Route53):

#### For Vercel:
```
Type: CNAME
Name: portal
Value: cname.vercel-dns.com
```

#### For Custom Server:
```
Type: A
Name: portal
Value: your.server.ip.address
```

### Verification
```bash
dig portal.novulty.com
nslookup portal.novulty.com
```

---

## SSL/TLS Setup

### Option 1: Certbot (Free - Let's Encrypt)

```bash
# Install Certbot
apt install -y certbot python3-certbot-nginx

# Obtain certificate
certbot --nginx -d portal.novulty.com

# Certbot will automatically configure Nginx
# Certificate auto-renews via cron
```

### Option 2: Cloudflare SSL

1. Add domain to Cloudflare
2. Update nameservers at registrar
3. Enable "Full (strict)" SSL mode
4. Enable "Always Use HTTPS"

### Option 3: Custom SSL Certificate

If you have a purchased SSL certificate:
```bash
# Copy certificate files
cp your-cert.crt /etc/nginx/ssl/
cp your-key.key /etc/nginx/ssl/

# Update Nginx config
nano /etc/nginx/sites-available/novulty-portal
```

Add SSL configuration:
```nginx
server {
    listen 443 ssl http2;
    server_name portal.novulty.com;

    ssl_certificate /etc/nginx/ssl/your-cert.crt;
    ssl_certificate_key /etc/nginx/ssl/your-key.key;

    # ... rest of configuration
}
```

---

## Environment Variables

### Required Variables

```bash
# Application
NEXT_PUBLIC_APP_URL=https://portal.novulty.com
NODE_ENV=production

# GoHighLevel
GHL_API_KEY=your_ghl_api_key
GHL_WEBHOOK_SECRET=your_webhook_secret

# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/novulty_portal

# Authentication
JWT_SECRET=min_32_character_random_string
```

### Generate Secure Secrets

```bash
# Generate JWT secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Generate webhook secret
openssl rand -base64 32
```

---

## Database Setup

### PostgreSQL Setup

#### 1. Create Database
```sql
CREATE DATABASE novulty_portal;
```

#### 2. Run Migrations
```bash
# If using Prisma
npx prisma migrate deploy

# If using custom migrations
psql -U novulty -d novulty_portal -f migrations/init.sql
```

#### 3. Backup Strategy
```bash
# Create backup script
cat > /usr/local/bin/backup-novulty-db << EOF
#!/bin/bash
pg_dump -U novulty novulty_portal | gzip > /backups/novulty-\$(date +%Y%m%d).sql.gz
find /backups -name "novulty-*.sql.gz" -mtime +7 -delete
EOF

chmod +x /usr/local/bin/backup-novulty-db

# Add to crontab
crontab -e
# Add: 0 2 * * * /usr/local/bin/backup-novulty-db
```

---

## Monitoring & Logging

### PM2 Monitoring
```bash
# View logs
pm2 logs novulty-portal

# Monitor performance
pm2 monit

# View status
pm2 status
```

### Nginx Logs
```bash
# Access logs
tail -f /var/log/nginx/access.log

# Error logs
tail -f /var/log/nginx/error.log
```

### Application Logs
```bash
# Create log directory
mkdir -p /var/log/novulty-portal

# Configure in ecosystem.config.js
error_file: '/var/log/novulty-portal/error.log',
out_file: '/var/log/novulty-portal/out.log',
```

### Set Up Monitoring Tools

#### Uptime Monitoring
- Use UptimeRobot (free)
- Monitor: https://portal.novulty.com

#### Error Tracking
```bash
# Install Sentry
npm install @sentry/nextjs

# Configure in next.config.js
```

---

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 3001
lsof -i :3001
# Kill process
kill -9 <PID>
```

### Application Won't Start
```bash
# Check logs
pm2 logs novulty-portal --lines 100

# Restart application
pm2 restart novulty-portal

# Full reset
pm2 delete novulty-portal
pm2 start ecosystem.config.js
```

### Database Connection Issues
```bash
# Test connection
psql -U novulty -d novulty_portal -h localhost

# Check PostgreSQL status
systemctl status postgresql

# Restart PostgreSQL
systemctl restart postgresql
```

### Nginx Configuration Issues
```bash
# Test configuration
nginx -t

# Reload Nginx
systemctl reload nginx

# Check Nginx status
systemctl status nginx
```

### SSL Certificate Issues
```bash
# Check certificate expiry
certbot certificates

# Renew certificate
certbot renew

# Test auto-renewal
certbot renew --dry-run
```

---

## Post-Deployment Checklist

- [ ] Application accessible at https://portal.novulty.com
- [ ] SSL certificate valid and auto-renewing
- [ ] Database backups configured
- [ ] PM2 process running and auto-starting
- [ ] Firewall configured correctly
- [ ] Monitoring and alerts set up
- [ ] GoHighLevel webhooks tested
- [ ] API endpoints responding
- [ ] Environment variables secure
- [ ] Logs rotating properly
- [ ] Performance optimized

---

## Support

For deployment assistance:
- Email: engineering@novulty.com
- Documentation: docs.novulty.com

---

**Last Updated**: January 2025
**Version**: 1.0.0
