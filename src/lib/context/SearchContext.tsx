"use client";

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react";
import {
  SearchParams,
  FilterOptions,
  SortOptions,
  Flight,
  SearchContextType,
} from "../types/flight";
import { flightAPI } from "../api/flight-api";
import { addToSearchHistory } from "../utils/search-history";

const DEFAULT_SEARCH_PARAMS: SearchParams = {
  origin: "London",
  destination: "New York",
  departureDate: new Date().toISOString().split("T")[0],
  passengers: 1,
  class: "Economy",
  tripType: "one-way",
};

const getDefaultFilterOptions = (flights: Flight[]): FilterOptions => {
  if (flights.length === 0) {
    return {
      priceRange: [0, 5000],
      stops: [],
      airlines: [],
      duration: [0, 24],
      class: [],
    };
  }

  const prices = flights.map((f) => f.price);
  const durations = flights.map((f) => {
    const match = f.duration.match(/(\d+)h\s*(\d+)?m?/);
    if (!match) return 0;
    const hours = parseInt(match[1]);
    const minutes = match[2] ? parseInt(match[2]) : 0;
    return hours + minutes / 60;
  });

  return {
    priceRange: [Math.min(...prices), Math.max(...prices)],
    stops: [],
    airlines: [],
    duration: [Math.min(...durations), Math.max(...durations)],
    class: [],
  };
};

const DEFAULT_SORT_OPTIONS: SortOptions = {
  field: "price",
  direction: "asc",
};

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const useSearchContext = (): SearchContextType => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearchContext must be used within a SearchProvider");
  }
  return context;
};

interface SearchProviderProps {
  children: ReactNode;
}

export const SearchProvider: React.FC<SearchProviderProps> = ({ children }) => {
  const [searchParams, setSearchParamsState] = useState<SearchParams>(
    DEFAULT_SEARCH_PARAMS
  );
  const [filterOptions, setFilterOptionsState] = useState<FilterOptions>(
    getDefaultFilterOptions([])
  );
  const [sortOptions, setSortOptionsState] =
    useState<SortOptions>(DEFAULT_SORT_OPTIONS);
  const [selectedFlights, setSelectedFlightsState] = useState<Flight[]>([]);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setSearchParams = useCallback((params: Partial<SearchParams>) => {
    setSearchParamsState((prev) => ({ ...prev, ...params }));
  }, []);

  const setFilterOptions = useCallback((options: Partial<FilterOptions>) => {
    setFilterOptionsState((prev) => ({ ...prev, ...options }));
  }, []);

  const setSortOptions = useCallback((options: Partial<SortOptions>) => {
    setSortOptionsState((prev) => ({ ...prev, ...options }));
  }, []);

  const setSelectedFlights = useCallback((flights: Flight[]) => {
    setSelectedFlightsState(flights);
  }, []);

  const clearFilters = useCallback(() => {
    setFilterOptionsState(getDefaultFilterOptions(flights));
  }, [flights]);

  const clearSort = useCallback(() => {
    setSortOptionsState(DEFAULT_SORT_OPTIONS);
  }, []);

  const searchFlights = useCallback(async (params: SearchParams) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await flightAPI.searchFlights(params);
      setFlights(response.flights);

      if (response.flights.length > 0) {
        setFilterOptionsState(getDefaultFilterOptions(response.flights));
        addToSearchHistory(params);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to search flights");
      setFlights([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value: SearchContextType = {
    searchParams,
    setSearchParams,
    filterOptions,
    setFilterOptions,
    sortOptions,
    setSortOptions,
    selectedFlights,
    setSelectedFlights,
    clearFilters,
    clearSort,
    flights,
    isLoading,
    error,
    searchFlights,
    clearError,
  };

  return (
    <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
  );
};
