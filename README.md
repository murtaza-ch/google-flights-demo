# 🛫 Google Flight Clone

A modern, responsive flight search application built with Next.js 15, TypeScript, and Tailwind CSS. This project replicates the core functionality of Google Flights with advanced filtering, sorting, and a clean, intuitive user interface.

## 🎯 **Project Overview**

### **Tech Stack**

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript (with strict type checking)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui + Radix UI primitives
- **Icons**: Lucide React
- **API**: RapidAPI Sky Scrapper
- **State Management**: React Context API
- **Development**: Turbopack for faster development

## ✨ **Features**

### **🔍 Flight Search**

- **Trip Types**: One-way and round-trip flights
- **Location Search**: City/airport search with dynamic Sky ID mapping
- **Date Selection**: Intuitive date pickers with validation
- **Passenger & Class**: Configurable passenger count and travel class
- **Auto-populated Return**: Smart return date suggestion for round trips

### **📊 Flight Results & Management**

- **Real-time Search**: Live flight data from RapidAPI
- **Comprehensive Flight Cards**: Detailed flight information display
- **Loading States**: Professional loading indicators during searches
- **Error Handling**: Graceful error states with user-friendly messages

### **🎛️ Advanced Filtering & Sorting**

- **Price Range Filter**: Dual-range slider for min/max price selection
- **Stops Filter**: Filter by direct flights, 1-stop, or 2+ stops
- **Airline Filter**: Multi-select airline filtering
- **Duration Filter**: Flight duration range selection
- **Sorting Options**: Sort by price, duration, departure time, or airline
- **Dynamic Filters**: Filter ranges auto-adjust based on search results

### **🎨 User Interface**

- **Google Flights Design**: Authentic Google Flights visual design
- **Responsive Layout**: Mobile-first design with desktop optimization
- **Blue Theme**: Consistent blue color scheme throughout
- **Smooth Interactions**: Polished animations and transitions
- **Accessibility**: ARIA labels and keyboard navigation support

## 📁 **Project Structure**

```
google-flight/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx           # Main application page
│   │   ├── globals.css        # Global styles
│   │   └── layout.tsx         # Root layout
│   ├── components/            # React components
│   │   ├── ui/               # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── checkbox.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── select.tsx
│   │   │   ├── slider.tsx
│   │   │   └── badge.tsx
│   │   ├── search/           # Search functionality
│   │   │   └── SearchForm.tsx
│   │   ├── flights/          # Flight display components
│   │   │   ├── FlightList.tsx
│   │   │   └── FlightCard.tsx
│   │   ├── filters/          # Filtering components
│   │   │   └── FlightFilters.tsx
│   │   └── sorting/          # Sorting components
│   │       └── FlightSorting.tsx
│   └── lib/                  # Utilities and business logic
│       ├── types/           # TypeScript type definitions
│       │   └── flight.ts
│       ├── context/         # React Context providers
│       │   └── SearchContext.tsx
│       ├── api/            # API integration
│       │   └── flight-api.ts
│       ├── utils/          # Utility functions
│       │   └── flight-utils.ts
│       └── utils.ts        # General utilities
├── public/                 # Static assets
├── components.json        # shadcn/ui configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies and scripts
```

## 🚀 **Getting Started**

### **Prerequisites**

- Node.js 18+
- npm or yarn
- RapidAPI account for Sky Scrapper API

### **Installation**

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/google-flight.git
   cd google-flight
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_RAPIDAPI_KEY=your_rapidapi_key_here
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### **Available Scripts**

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🔧 **API Integration**

### **RapidAPI Sky Scrapper**

The application uses RapidAPI's Sky Scrapper API for flight data:

- **Endpoint**: `/api/v2/flights/searchFlights`
- **City Mapping**: Dynamic mapping of city names to Sky IDs and Entity IDs
- **Fallback**: AviationStack API for additional airport data
- **Response Processing**: Flight data transformation and normalization

### **API Workflow**

1. User enters search criteria
2. City names are mapped to Sky IDs and Entity IDs
3. API request is made with proper parameters
4. Flight data is transformed into application format
5. Results are displayed with filtering and sorting options

## 🎨 **Design System**

### **Color Palette**

- **Primary Blue**: `bg-blue-600`, `hover:bg-blue-700`
- **Text**: `text-gray-900`, `text-gray-600`
- **Borders**: `border-gray-300`, `border-gray-200`
- **Backgrounds**: `bg-white`, `bg-gray-50`

### **Typography**

- **Headings**: Font weights 600-700
- **Body**: Font weight 400-500
- **Small Text**: `text-sm` with gray colors

### **Components**

- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Blue primary with hover states
- **Inputs**: Focus states with blue borders
- **Filters**: Collapsible panels with clear labels

## 🏗️ **Architecture Decisions**

### **State Management**

- **React Context**: Global state for search parameters and results
- **Local State**: Component-specific UI state

### **Type Safety**

- **Strict TypeScript**: No `any` types allowed
- **Interface Definitions**: Comprehensive type coverage
- **API Response Types**: Structured response handling

### **Performance**

- **React.memo**: Component memoization where appropriate
- **useCallback**: Callback memoization for expensive operations
- **useMemo**: Value memoization for computed values
- **Turbopack**: Fast development builds

### **Code Quality**

- **ESLint**: Strict linting rules
- **Prettier**: Consistent code formatting
- **Component Structure**: Clear separation of concerns
- **Error Boundaries**: Graceful error handling

## 🔍 **Key Components**

### **SearchContext**

Central state management for:

- Search parameters (origin, destination, dates, etc.)
- Flight results and loading states
- Filter and sort options
- Search history management

### **FlightAPI**

API integration layer handling:

- City to Sky ID mapping
- Flight search requests
- Response transformation
- Error handling

### **FlightFilters**

Advanced filtering system:

- Price range slider
- Multi-select airline filter
- Stops filter (0, 1, 2+ stops)
- Duration range filter

### **FlightSorting**

Sorting functionality:

- Price (ascending/descending)
- Duration (shortest/longest)
- Departure time (earliest/latest)
- Airline (alphabetical)

## 🐛 **Known Issues & Limitations**

- **API Rate Limits**: RapidAPI has rate limiting on free tier
- **Airport Coverage**: Limited to cities with Sky ID mappings
- **Real-time Pricing**: Prices may not reflect real-time availability
- **Booking Integration**: No actual booking functionality (display only)

## 🚀 **Future Enhancements**

- [ ] Multi-city trip support
- [ ] Price alert notifications
- [ ] Flight booking integration
- [ ] User authentication
- [ ] Saved searches and favorites
- [ ] Interactive seat selection
- [ ] Mobile app development

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 **Acknowledgments**

- **Google Flights** - Design inspiration
- **shadcn/ui** - Component library
- **RapidAPI** - Flight data provider
- **Vercel** - Deployment platform

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
