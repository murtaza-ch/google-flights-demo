# 🛫 Google Flight Clone

A responsive, full-featured flight search application built with Next.js 14, TypeScript, Tailwind CSS v4, and shadcn/ui. This project demonstrates senior-level software engineering practices with clean architecture, type safety, and production-ready code quality.

## 🎯 **Project Overview**

### **Live Demo**

[Deployed URL will be added here]

### **Tech Stack**

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **API**: RapidAPI Sky Scrapper
- **State Management**: React Hooks + Context
- **Deployment**: Vercel

## ✨ **Features**

### **🔍 Flight Search**

- **Multi-city search** (one-way, round-trip, multi-city)
- **Smart location autocomplete** with airport/city suggestions
- **Flexible date selection** with calendar interface
- **Passenger and class selection** (Economy, Business, First)
- **Real-time search** with debounced API calls

### **📊 Flight Results & Comparison**

- **Comprehensive flight cards** with detailed information
- **Price comparison** across multiple airlines
- **Advanced sorting** by price, duration, departure time
- **Smart filtering** by stops, airlines, price range
- **Flight details** including layovers, aircraft type, emissions

### **🎛️ Advanced Filters**

- **Stops filter**: Direct, 1-stop, 2+ stops
- **Airline filter**: Select specific airlines
- **Price range**: Min/max price slider
- **Time filter**: Morning, afternoon, evening, night
- **Duration filter**: Short, medium, long flights
- **Emissions filter**: CO2 impact tracking

### **📱 Responsive Design**

- **Mobile-first approach** with touch-friendly interface
- **Progressive enhancement** for desktop features
- **Adaptive layouts** for all screen sizes
- **Touch gestures** for mobile users

### **🎨 User Experience**

- **Dark/Light theme** toggle
- **Loading states** and skeleton screens
- **Error handling** with user-friendly messages
- **Accessibility** compliant (WCAG 2.1 AA)
- **Keyboard navigation** support

### **⚡ Performance Features**

- **Optimized API calls** with caching
- **Lazy loading** for flight results
- **Debounced search** to reduce API requests
- **Memoized components** for better performance
- **Image optimization** and compression

## 🚀 **Quick Start**

### **1. Clone and Install**

```bash
git clone <repository-url>
cd google-flight
npm install
```

### **2. Environment Setup**

Create a `.env.local` file in the root directory:

```bash
# RapidAPI Sky Scrapper API Key
# Get your free API key from: https://rapidapi.com/apiheya/api/sky-scrapper
NEXT_PUBLIC_RAPIDAPI_KEY=your_rapidapi_key_here

# AviationStack API Key (Free - 1000 requests/month)
# Get your free API key from: https://aviationstack.com/signup/free
NEXT_PUBLIC_AVIATIONSTACK_KEY=your_aviationstack_key_here
```

**Note**: The app requires a valid RapidAPI key to function. Get your free API key from the link above.

### **3. Run Development Server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🏗️ **Architecture**

### **Project Structure**

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Home/Search page
│   ├── flights/page.tsx   # Flight results
│   ├── booking/page.tsx   # Booking flow
│   └── api/               # API routes
├── components/             # React components
│   ├── ui/                # shadcn/ui components
│   ├── search/            # Search-related components
│   ├── flights/           # Flight display components
│   └── layout/            # Layout components
├── lib/                   # Utilities and helpers
│   ├── api/               # API client and types
│   ├── utils/             # Helper functions
│   └── hooks/             # Custom React hooks
└── types/                 # TypeScript type definitions
```

### **Data Flow**

```
User Input → SearchForm → useFlightSearch Hook → API Client → Flight Results → FlightList → FlightCard
```

### **Component Hierarchy**

```
App
├── Header
├── SearchForm
│   ├── TripTypeSelector
│   ├── LocationInput (Origin)
│   ├── LocationInput (Destination)
│   ├── DatePicker (Departure)
│   ├── DatePicker (Return)
│   └── PassengerSelector
├── FlightResults
│   ├── FlightFilters
│   ├── FlightList
│   │   └── FlightCard[]
│   └── Pagination
└── Footer
```

## 🚀 **Getting Started**

### **Prerequisites**

- Node.js 18+
- npm or yarn
- RapidAPI account with Sky Scrapper API access

### **Installation**

```bash
# Clone the repository
git clone [repository-url]
cd google-flight

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your RapidAPI key to .env.local

# Start development server
npm run dev
```

### **Environment Variables**

```env
NEXT_PUBLIC_RAPIDAPI_KEY=your_rapidapi_key
NEXT_PUBLIC_RAPIDAPI_HOST=sky-scrapper.p.rapidapi.com
```

## 🧪 **Testing**

### **Running Tests**

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage report
npm run test:coverage
```

### **Test Coverage**

- **Unit Tests**: Utility functions, custom hooks, API client
- **Integration Tests**: Search flow, filter functionality
- **E2E Tests**: Complete booking flow, responsive behavior

## 📊 **Performance Metrics**

### **Core Web Vitals**

- **LCP**: < 2.5s
- **FID**: < 100ms
- **CLS**: < 0.1

### **Performance Optimizations**

- **Code splitting** by routes
- **Component lazy loading**
- **API response caching**
- **Image optimization**
- **Bundle size optimization**

## 🔧 **Development Practices**

### **Code Quality**

- **TypeScript** for type safety
- **ESLint** for code linting
- **Prettier** for code formatting
- **Husky** for pre-commit hooks

### **Git Workflow**

- **Feature branches** for new features
- **Pull request reviews** for code quality
- **Conventional commits** for clear history
- **Semantic versioning** for releases

### **Error Handling**

- **Global error boundaries** for React errors
- **API error handling** with retry mechanisms
- **User-friendly error messages**
- **Graceful degradation** for API failures

## 🎨 **Design System**

### **Color Palette**

```css
--primary: #2563eb (Blue)
--secondary: #64748b (Gray)
--success: #10b981 (Green)
--warning: #f59e0b (Orange)
--error: #ef4444 (Red)
--background: #0f172a (Dark)
--foreground: #f8fafc (Light)
```

### **Typography**

- **Font Family**: Inter (Google Fonts)
- **Font Weights**: 400, 500, 600, 700
- **Line Heights**: 1.5, 1.6, 1.75

### **Spacing System**

- **Base Unit**: 4px
- **Scale**: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96

## 📱 **Responsive Design**

### **Breakpoints**

```css
Mobile: 320px - 768px
Tablet: 768px - 1024px
Desktop: 1024px+
```

### **Mobile-First Features**

- **Touch-friendly** interface elements
- **Swipe gestures** for navigation
- **Optimized layouts** for small screens
- **Progressive enhancement** for larger screens

## 🔒 **Security**

### **API Security**

- **Environment variables** for sensitive data
- **Rate limiting** on API calls
- **Input validation** and sanitization
- **CORS** configuration

### **Data Protection**

- **No sensitive data** in client-side code
- **Secure API endpoints** with proper authentication
- **Input sanitization** to prevent XSS

## 🚀 **Deployment**

### **Vercel Deployment**

```bash
# Build for production
npm run build

# Deploy to Vercel
vercel --prod
```

### **Environment Setup**

- **Production API keys** in Vercel environment
- **Domain configuration** and SSL
- **Performance monitoring** with Vercel Analytics

## 📈 **Analytics & Monitoring**

### **Performance Monitoring**

- **Vercel Analytics** for performance metrics
- **Error tracking** with error boundaries
- **User behavior** analytics
- **API performance** monitoring

## 🤝 **Contributing**

### **Development Guidelines**

1. **Fork** the repository
2. **Create** a feature branch
3. **Follow** the coding standards
4. **Write** tests for new features
5. **Submit** a pull request

### **Code Standards**

- **TypeScript** for all new code
- **ESLint** rules compliance
- **Prettier** formatting
- **Conventional commits**

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 **Acknowledgments**

- **shadcn/ui** for beautiful components
- **Tailwind CSS** for utility-first styling
- **RapidAPI** for flight data
- **Next.js** team for the amazing framework

---

**Built with ❤️ for the interview assessment**
