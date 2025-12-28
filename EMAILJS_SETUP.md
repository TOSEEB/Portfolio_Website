# EmailJS Setup Guide

This guide will help you set up EmailJS to receive contact form messages via email.

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (200 emails/month on free tier)

## Step 2: Add Email Service

1. Go to **Email Services** in the dashboard
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions
5. Copy your **Service ID** (you'll need this later)

## Step 3: Create Email Template

1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Use this template structure:

```
Subject: {{subject}}

From: {{from_name}} ({{from_email}})

Message:
{{message}}

---
This message was sent from your portfolio contact form.
```

4. Save the template and copy the **Template ID**

## Step 4: Get Public Key

1. Go to **Account** > **General**
2. Find your **Public Key** in the API Keys section
3. Copy the Public Key

## Step 5: Configure Environment Variables

1. Create a `.env` file in the root of your project
2. Add the following variables:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
VITE_YOUR_EMAIL=your.email@example.com
```

3. Replace the placeholder values with your actual EmailJS credentials

## Step 6: Test the Form

1. Start your development server: `npm run dev`
2. Fill out the contact form
3. Submit and check your email inbox

## Important Notes

- The `.env` file is already in `.gitignore` to keep your credentials safe
- Never commit your `.env` file to version control
- For production deployment (Vercel, Netlify, etc.), add these environment variables in your hosting platform's settings

## Troubleshooting

- Make sure all environment variables are prefixed with `VITE_` (required for Vite)
- Verify your EmailJS service is properly connected
- Check the browser console for any error messages
- Ensure your email service (Gmail, etc.) has been properly authorized in EmailJS

