# WebDesign Agency Website - Setup Instructions

## 🚀 Quick Start

### 1. Database Setup

Since the automatic database setup encountered an authentication issue, please follow these manual steps:

1. Go to your Supabase project dashboard: https://yhweqfgolxpfplnprbjj.supabase.co
2. Navigate to the SQL Editor
3. Copy the entire contents of `database-setup.sql` 
4. Paste and run it in the SQL Editor
5. This will create all necessary tables, indexes, and Row Level Security policies

### 2. Create Admin User

1. In Supabase Dashboard, go to Authentication > Users
2. Click "Add user" and create a user with email: `chagen.moorghen01@gmail.com`
3. Set a password (you'll use this to login to the admin dashboard)
4. The SQL script will automatically assign the 'admin' role to this email

### 3. Install Dependencies & Run

```bash
cd /workspace/shadcn-ui
pnpm install
pnpm run dev
```

The website will be available at the preview URL.

## 📋 Features Implemented

### ✅ Public Pages
- **Home Page**: Hero section, features, how it works, CTA sections
- **Services Page**: 7 service offerings with images and descriptions
- **Portfolio Page**: Dynamic portfolio showcase with real-time updates and category filtering
- **Blog Page**: Blog listing with real-time updates
- **Individual Blog Posts**: SEO-friendly URLs with meta tags
- **About Page**: Agency mission, values, team information
- **Contact Page**: Contact form, WhatsApp integration, contact details

### ✅ Authentication & Authorization
- Secure login/logout system
- Role-based access control (Admin, Editor, Public)
- Protected routes for admin dashboard
- Session management with Supabase Auth

### ✅ Admin Dashboard
- Portfolio Management (CRUD operations)
- Blog Management (CRUD operations)
- Real-time updates reflected immediately on public pages
- Image URL management
- SEO meta tags for blog posts
- Publish/unpublish functionality for blog posts

### ✅ Database & Real-Time Features
- Supabase PostgreSQL database
- Row Level Security (RLS) policies
- Real-time subscriptions for portfolio and blog updates
- Persistent data storage
- Proper indexing for performance

### ✅ Design & UX
- Modern dark theme with blue accents
- Fully responsive (mobile-first design)
- Smooth animations and transitions
- Custom scrollbar styling
- Professional typography (Inter font)
- Hover effects and micro-interactions

### ✅ SEO & Performance
- SEO-friendly meta tags
- Dynamic meta tags for blog posts
- Optimized images (CDN-hosted)
- Fast loading performance
- Clean, semantic HTML

## 🔐 Admin Access

**Login URL**: `/login`

**Admin Credentials**:
- Email: chagen.moorghen01@gmail.com
- Password: (set during user creation in Supabase)

## 📞 Contact Information

The website displays the following contact details:
- **Phone/WhatsApp**: +230 59167630
- **Email**: chagen.moorghen01@gmail.com

## 🎨 Design System

### Colors
- Primary Background: #020617 (Slate 950)
- Secondary Background: #0F172A (Slate 900)
- Card Background: #1E293B (Slate 800)
- Accent: #3B82F6 (Blue 500)
- Text Primary: #F8FAFC (Slate 50)
- Text Secondary: #94A3B8 (Slate 400)

### Typography
- Font Family: Inter
- Heading sizes: 56px, 40px, 32px, 24px
- Body: 16px

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Routing**: React Router v6
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Real-time**: Supabase Realtime
- **Forms**: React Hook Form + Zod
- **Build Tool**: Vite

## 📱 Pages & Routes

- `/` - Home
- `/services` - Services
- `/portfolio` - Portfolio (with filtering)
- `/blog` - Blog listing
- `/blog/:slug` - Individual blog post
- `/about` - About us
- `/contact` - Contact form
- `/login` - Admin login
- `/admin` - Admin dashboard (protected)

## 🔄 Real-Time Features

Both Portfolio and Blog pages subscribe to Supabase real-time changes. Any updates made in the admin dashboard are immediately reflected on the public pages without requiring a page refresh.

## 🚀 Deployment

The website is ready for deployment on:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Make sure to set the Supabase environment variables in your deployment platform.

## 📝 Notes

1. All images are hosted on CDN for optimal performance
2. The database schema includes proper RLS policies for security
3. Admin and Editor roles can manage content
4. Public users can view published content without authentication
5. WhatsApp integration provides direct contact capability
6. Contact form is ready (currently shows success message, can be connected to email service)

## 🐛 Troubleshooting

If you encounter any issues:

1. **Database connection errors**: Verify Supabase credentials in `src/lib/supabase.ts`
2. **Authentication issues**: Ensure user is created in Supabase Auth and exists in users table
3. **Real-time not working**: Check Supabase project settings for real-time enabled
4. **Build errors**: Run `pnpm install` to ensure all dependencies are installed

## 📧 Support

For any questions or issues, contact: chagen.moorghen01@gmail.com