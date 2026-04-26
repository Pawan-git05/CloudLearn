# 🚀 Deployment Guide

## Platform

- Frontend/API: Vercel
- Database: Neon

## Deployment Steps

1. Push code to GitHub
2. Connect repo to Vercel
3. Add environment variables
4. Run Prisma migration on production DB
5. Configure Stripe webhook endpoint

## Production Checklist

- Verify webhook signature
- Enable DB branch
- Test payment flow
- Check role restrictions
