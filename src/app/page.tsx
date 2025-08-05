"use client";

import React from "react";
import { SearchForm } from "@/components/search/SearchForm";
import { FlightList } from "@/components/flights/FlightList";
import { SearchProvider } from "@/lib/context/SearchContext";
import { useSearchContext } from "@/lib/context/SearchContext";

const Header: React.FC = () => (
  <header className="border-b border-gray-200 bg-white shadow-sm">
    <div className="container mx-auto px-4 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">✈️</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Google Flights</h1>
        </div>
      </div>
    </div>
  </header>
);

const HomeContent: React.FC = () => {
  const { flights, isLoading, error } = useSearchContext();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <SearchForm />
        </div>

        <div className="mb-8">
          <FlightList flights={flights} isLoading={isLoading} error={error} />
        </div>
      </main>
    </div>
  );
};

export default function HomePage() {
  return (
    <SearchProvider>
      <HomeContent />
    </SearchProvider>
  );
}
