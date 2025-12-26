# Quick Setup Guide - Rate Card Calculator

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Environment File
Create a `.env.local` file in the root directory with the following content:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Resend Email Service
RESEND_API_KEY=your_resend_api_key_here

# Exchange Rate API (Optional)
EXCHANGE_RATE_API_KEY=your_exchange_rate_api_key_here
```

### 3. Set Up Supabase Database

#### Create Tables
Run these SQL commands in your Supabase SQL editor:

```sql
-- Regions table
CREATE TABLE regions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  multiplier DECIMAL(5,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Roles table
CREATE TABLE roles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  base_rate INTEGER NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('custom', 'swat')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seniority levels table
CREATE TABLE seniority_levels (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  multiplier DECIMAL(5,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Currencies table
CREATE TABLE currencies (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  symbol TEXT NOT NULL,
  exchange_rate DECIMAL(10,4) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Enable Row Level Security
```sql
-- Enable RLS on all tables
ALTER TABLE regions ENABLE ROW LEVEL SECURITY;
ALTER TABLE roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE seniority_levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE currencies ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access" ON regions FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON roles FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON seniority_levels FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON currencies FOR SELECT USING (true);
```

### 4. Seed the Database
```bash
npm run seed
```

### 5. Start Development Server
```bash
npm run dev
```

### 6. Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 API Keys Setup

### Supabase
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings > API
4. Copy the Project URL and anon key

### Resend (Email Service)
1. Go to [resend.com](https://resend.com)
2. Create an account
3. Get your API key from the dashboard

### Exchange Rate API (Optional)
1. Go to [exchangerate-api.com](https://exchangerate-api.com)
2. Sign up for a free API key
3. Add to environment variables

## 📱 Features Available

✅ **Custom Resource Calculator**
- Region selection (Euro Asia, Middle East, Europe, North America)
- Role selection (Database Developer, Full Stack Developer, etc.)
- Seniority levels (Intermediate, Advanced, Expert)
- Real-time calculation

✅ **SWAT Team Calculator**
- SWAT roles (Product Owner, Solution Architect, etc.)
- Workload percentages (40%, 60%, 80%, 100%)
- Duration discounts (0%, -5%, -10%, -15%)
- 20% SWAT discount applied

✅ **Integrations**
- Email quotes via Resend
- PDF export via React-PDF
- Multi-currency support

✅ **UI/UX**
- Dark theme
- Mobile responsive
- Professional design
- Smooth transitions

## 🚀 Deployment

### Vercel Deployment
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables for Production
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `RESEND_API_KEY`
- `EXCHANGE_RATE_API_KEY`

## 📊 Business Logic

### Custom Resource Formula
```
Final Rate = Base Rate × Regional Multiplier × Seniority Multiplier
```

### SWAT Team Formula
```
Final Rate = ((Base Rate × Regional Multiplier × Seniority Multiplier) × Workload%) × (1 - Duration Discount%) × 0.8
```

## 🆘 Troubleshooting

### Common Issues
1. **Environment variables not loading**: Restart the development server
2. **Database connection issues**: Check Supabase URL and API key
3. **Email not sending**: Verify Resend API key
4. **PDF not generating**: Check React-PDF installation

### Support
- Check the main README.md for detailed documentation
- Create an issue in the repository
- Contact: support@youpalgroup.se

---

**Happy Calculating! 🎉** 