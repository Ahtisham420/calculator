# 🚀 Rate Card Calculator - YouPal Group

A professional, production-ready rate card calculator built with Next.js 14+, TypeScript, Supabase, and modern UI components. This application provides accurate rate calculations for custom resources and SWAT teams with live currency conversion and professional integrations.

## ✨ Features

### 🧮 **Dual Calculator System**
- **Custom Resource Calculator**: Calculate rates based on region, role, and seniority
- **SWAT Team Calculator**: Advanced calculations with workload, duration, and pre-negotiated discounts

### 💱 **Live Currency Conversion**
- Real-time exchange rates from ExchangeRate-API
- Support for USD, EUR, GBP, AED, PKR
- Automatic caching (1-hour refresh)
- Fallback rates for API failures

### 📧 **Professional Email Integration**
- Beautiful HTML email templates with company branding
- Detailed calculation breakdowns
- Automatic delivery confirmation
- Professional styling and responsive design

### 📄 **PDF Export System**
- Professional PDF generation with company branding
- Detailed rate breakdowns and calculations
- Downloadable quotes with proper formatting
- Print-ready design

### 🎨 **Modern UI/UX**
- Dark theme with professional styling
- Responsive design for all devices
- Smooth animations and transitions
- Tabbed interface for easy navigation

## 🛠️ Tech Stack

- **Frontend**: Next.js 14+ with TypeScript
- **Styling**: Tailwind CSS + Shadcn/UI
- **Backend**: Supabase (Database, Auth, Storage)
- **Email**: Resend API
- **Currency**: ExchangeRate-API
- **Deployment**: Vercel

## 📊 Business Logic

### Custom Resource Calculator
```
Final Monthly Rate = Base Role Rate × Regional Multiplier × Seniority Multiplier
```

### SWAT Team Calculator
```
Final Rate = ((Base Rate × Regional × Seniority) × Workload%) × Duration Discount × SWAT Discount (20%)
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account
- Resend API key
- ExchangeRate-API key

### 1. Clone Repository
```bash
git clone <repository-url>
cd rate-card-calculator
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
Create `.env.local` file:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
RESEND_API_KEY=your_resend_api_key
EXCHANGE_RATE_API_KEY=your_exchange_rate_api_key
```

### 4. Database Setup

#### Create Supabase Tables
Run these SQL commands in your Supabase SQL editor:

```sql
-- Regions table
CREATE TABLE regions (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  multiplier DECIMAL(5,2) NOT NULL
);

-- Roles table
CREATE TABLE roles (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  base_rate INTEGER NOT NULL,
  category VARCHAR(50) NOT NULL
);

-- Seniority levels table
CREATE TABLE seniority_levels (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  multiplier DECIMAL(5,2) NOT NULL
);

-- Currencies table
CREATE TABLE currencies (
  id SERIAL PRIMARY KEY,
  code VARCHAR(10) NOT NULL,
  symbol VARCHAR(10) NOT NULL,
  exchange_rate DECIMAL(10,4) NOT NULL
);

-- RLS Policies
CREATE POLICY "Allow select for all" ON regions FOR SELECT USING (true);
CREATE POLICY "Allow select for all" ON roles FOR SELECT USING (true);
CREATE POLICY "Allow select for all" ON seniority_levels FOR SELECT USING (true);
CREATE POLICY "Allow select for all" ON currencies FOR SELECT USING (true);

CREATE POLICY "Allow insert for all" ON regions FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow insert for all" ON roles FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow insert for all" ON seniority_levels FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow insert for all" ON currencies FOR INSERT WITH CHECK (true);
```

### 5. Seed Database
```bash
npm run seed
```

### 6. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── currency/     # Live currency conversion
│   │   ├── email/        # Email quote system
│   │   └── pdf/          # PDF export system
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page
├── components/
│   ├── ui/               # Shadcn/UI components
│   ├── CustomResourceCalculator.tsx
│   └── SWATCalculator.tsx
├── lib/
│   ├── currency.ts       # Currency service
│   ├── data.ts           # Sample data
│   ├── supabase.ts       # Supabase client
│   └── utils.ts          # Utility functions
├── types/
│   └── index.ts          # TypeScript interfaces
└── scripts/
    └── seed.js           # Database seeding
```

## 🔧 API Endpoints

### Currency Conversion
- `GET /api/currency?from=USD&to=EUR&amount=1000`
- `POST /api/currency` (with JSON body)

### Email Quotes
- `POST /api/email` - Send professional email quotes

### PDF Export
- `POST /api/pdf` - Generate downloadable PDF quotes

## 🎯 Usage

### Custom Resource Calculator
1. Select a region (Euro Asia, Middle East, Europe, North America)
2. Choose a role (Database Developer, Full Stack Developer, etc.)
3. Pick seniority level (Intermediate, Advanced, Expert)
4. Select currency for conversion
5. View real-time calculation results
6. Send email quote or export PDF

### SWAT Team Calculator
1. Select a SWAT role (Product Owner, Solution Architect, etc.)
2. Choose region and seniority level
3. Set workload percentage (40%, 60%, 80%, 100%)
4. Select duration for discount calculation
5. View final rate with all discounts applied
6. Export professional quote

## 🌐 Deployment

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables for Production
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
RESEND_API_KEY=your_resend_api_key
EXCHANGE_RATE_API_KEY=your_exchange_rate_api_key
```

## 🔒 Security Features

- Environment variable protection
- Input validation and sanitization
- API rate limiting
- Secure API key management
- HTTPS enforcement in production

## 📈 Performance Optimizations

- Real-time calculations with React hooks
- Currency conversion caching (1-hour refresh)
- Optimized bundle size
- Efficient API calls
- Responsive design for all devices

## 🧪 Testing

### Manual Testing Checklist
- [ ] Custom Resource Calculator calculations
- [ ] SWAT Team Calculator with all discounts
- [ ] Currency conversion (live rates)
- [ ] Email quote sending
- [ ] PDF export functionality
- [ ] Mobile responsiveness
- [ ] Error handling

### API Testing
```bash
# Test currency conversion
curl "http://localhost:3000/api/currency?from=USD&to=EUR&amount=1000"

# Test email sending
curl -X POST http://localhost:3000/api/email \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","company":"Test Co","calculationData":{...}}'
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is proprietary software developed for YouPal Group.

## 📞 Support

For technical support or questions:
- Email: info@youpalgroup.se
- Website: youpalgroup.se
- Phone: +46 70 123 4567

---

**Built with ❤️ by YouPal Group Team** 