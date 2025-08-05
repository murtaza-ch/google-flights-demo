export interface Flight {
  id: string;
  airline: string;
  airlineCode: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  origin: string;
  destination: string;
  originCode: string;
  destinationCode: string;
  stops: number;
  price: number;
  currency: string;
  emissions: number;
  aircraft: string;
  class: string;
}

export interface SearchParams {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  passengers: number;
  class: string;
  tripType: "one-way" | "round-trip";
}

export interface FilterOptions {
  priceRange: [number, number];
  stops: number[];
  airlines: string[];
  duration: [number, number];
  class: string[];
}

export interface SortOptions {
  field: "price" | "duration" | "departureTime" | "airline";
  direction: "asc" | "desc";
}

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
}

export interface FlightSearchResponse {
  flights: Flight[];
  total: number;
  hasMore: boolean;
  sessionId?: string; // Session ID for getting specific flight details
}

export interface SearchContextType {
  searchParams: SearchParams;
  setSearchParams: (params: Partial<SearchParams>) => void;
  filterOptions: FilterOptions;
  setFilterOptions: (options: Partial<FilterOptions>) => void;
  sortOptions: SortOptions;
  setSortOptions: (options: Partial<SortOptions>) => void;
  selectedFlights: Flight[];
  setSelectedFlights: (flights: Flight[]) => void;
  clearFilters: () => void;
  clearSort: () => void;
  flights: Flight[];
  isLoading: boolean;
  error: string | null;
  searchFlights: (params: SearchParams) => Promise<void>;
  clearError: () => void;
}
