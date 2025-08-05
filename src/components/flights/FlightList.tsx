"use client";

import React, { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { FlightFilters } from "@/components/filters/FlightFilters";
import { FlightSorting } from "@/components/sorting/FlightSorting";
import { useSearchContext } from "@/lib/context/SearchContext";
import { filterFlights, sortFlights } from "@/lib/utils/flight-utils";
import { Flight } from "@/lib/types/flight";

interface FlightListProps {
  flights: Flight[];
  isLoading: boolean;
  error: string | null;
}

export const FlightList: React.FC<FlightListProps> = ({
  flights,
  isLoading,
  error,
}) => {
  const { filterOptions, sortOptions } = useSearchContext();
  const [showFilters, setShowFilters] = useState(false);

  const processedFlights = useMemo(() => {
    const filtered = filterFlights(flights, filterOptions);
    return sortFlights(filtered, sortOptions);
  }, [flights, filterOptions, sortOptions]);

  const renderFlightCard = (flight: Flight) => (
    <div
      key={flight.id}
      className="bg-white border border-gray-200 rounded-xl p-4 lg:p-6 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 lg:gap-4 mb-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-xs font-semibold text-blue-600">
                {flight.airlineCode}
              </span>
            </div>
            <span className="text-sm text-gray-600">{flight.airline}</span>
          </div>

          <div className="flex items-center gap-4 lg:gap-6">
            <div className="text-center">
              <div className="text-xl lg:text-2xl font-semibold text-gray-900">
                {flight.departureTime}
              </div>
              <div className="text-sm text-gray-500">{flight.originCode}</div>
            </div>

            <div className="flex-1 flex items-center">
              <div className="flex-1 border-t border-gray-300 relative">
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-white px-2">
                  <span className="text-xs text-gray-500">
                    {flight.duration}
                  </span>
                </div>
              </div>
              <div className="px-2">✈️</div>
              <div className="flex-1 border-t border-gray-300"></div>
            </div>

            <div className="text-center">
              <div className="text-xl lg:text-2xl font-semibold text-gray-900">
                {flight.arrivalTime}
              </div>
              <div className="text-sm text-gray-500">
                {flight.destinationCode}
              </div>
            </div>
          </div>

          <div className="mt-3">
            <span className="text-sm text-gray-600">
              {flight.stops === 0
                ? "Nonstop"
                : `${flight.stops} stop${flight.stops > 1 ? "s" : ""}`}
            </span>
          </div>
        </div>

        <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-start lg:text-right lg:ml-6">
          <div className="lg:mb-2">
            <div className="text-2xl lg:text-3xl font-bold text-gray-900">
              ${flight.price}
            </div>
            <div className="text-sm text-gray-500">per person</div>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg">
            Select
          </Button>
        </div>
      </div>
    </div>
  );

  const renderFiltersAndSorting = () => (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <FlightFilters
            isOpen={false}
            onToggle={() => setShowFilters(!showFilters)}
          />
          <FlightSorting />
        </div>
        {processedFlights.length !== flights.length && (
          <div className="text-sm text-gray-500">
            Showing {processedFlights.length} of {flights.length} flights
          </div>
        )}
      </div>

      {showFilters && (
        <FlightFilters
          isOpen={true}
          onToggle={() => setShowFilters(!showFilters)}
        />
      )}
    </div>
  );

  const renderFlightResults = () => {
    if (flights.length === 0) return null;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-gray-900">
            {flights.length} flights found
          </h2>
        </div>

        {renderFiltersAndSorting()}

        <div className="space-y-3">
          {processedFlights.length > 0 ? (
            processedFlights.map(renderFlightCard)
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-900 text-xl font-medium mb-2">
                No flights match your filters
              </div>
              <div className="text-gray-600 mb-4">
                Try adjusting your filter criteria
              </div>
              <Button variant="outline" onClick={() => setShowFilters(true)}>
                Adjust Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderLoadingState = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
        <div className="h-6 bg-gray-200 rounded w-32 animate-pulse"></div>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-4 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="h-10 bg-gray-200 rounded-lg w-24 animate-pulse"></div>
          <div className="h-10 bg-gray-200 rounded-lg w-48 animate-pulse"></div>
        </div>
      </div>

      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="bg-white border border-gray-200 rounded-xl p-4 lg:p-6 animate-pulse"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 lg:gap-4 mb-3">
                <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </div>

              <div className="flex items-center gap-4 lg:gap-6 mb-3">
                <div className="text-center">
                  <div className="h-6 bg-gray-200 rounded w-16 mb-1"></div>
                  <div className="h-4 bg-gray-200 rounded w-12"></div>
                </div>

                <div className="flex-1 flex items-center">
                  <div className="flex-1 h-px bg-gray-200"></div>
                  <div className="px-2 h-4 bg-gray-200 rounded w-8"></div>
                  <div className="flex-1 h-px bg-gray-200"></div>
                </div>

                <div className="text-center">
                  <div className="h-6 bg-gray-200 rounded w-16 mb-1"></div>
                  <div className="h-4 bg-gray-200 rounded w-12"></div>
                </div>
              </div>

              <div className="h-4 bg-gray-200 rounded w-20"></div>
            </div>

            <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-start lg:text-right lg:ml-6">
              <div className="lg:mb-2">
                <div className="h-8 bg-gray-200 rounded w-24 mb-1"></div>
                <div className="h-4 bg-gray-200 rounded w-16"></div>
              </div>
              <div className="h-10 bg-gray-200 rounded-lg w-20"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderErrorState = () => (
    <div className="text-center py-12">
      <div className="text-red-600 text-lg font-medium mb-2">
        Unable to search flights
      </div>
      <div className="text-gray-600 mb-4">{error}</div>
      <Button onClick={() => window.location.reload()} variant="outline">
        Try Again
      </Button>
    </div>
  );

  const renderEmptyState = () => (
    <div className="text-center py-12">
      <div className="text-gray-900 text-xl font-medium mb-2">
        No flights found
      </div>
      <div className="text-gray-600">
        Try adjusting your search criteria or filters
      </div>
    </div>
  );

  if (isLoading) return renderLoadingState();
  if (error) return renderErrorState();
  if (flights.length > 0) return renderFlightResults();

  return renderEmptyState();
};
