import { Flight, FilterOptions, SortOptions } from "../types/flight";

export const filterFlights = (
  flights: Flight[],
  filters: FilterOptions
): Flight[] => {
  return flights.filter((flight) => {
    // Price range filter
    if (
      flight.price < filters.priceRange[0] ||
      flight.price > filters.priceRange[1]
    ) {
      return false;
    }

    // Stops filter
    if (filters.stops.length > 0 && !filters.stops.includes(flight.stops)) {
      return false;
    }

    // Airlines filter
    if (
      filters.airlines.length > 0 &&
      !filters.airlines.includes(flight.airline)
    ) {
      return false;
    }

    // Duration filter (convert duration string to hours)
    const durationHours = parseDurationToHours(flight.duration);
    if (
      durationHours < filters.duration[0] ||
      durationHours > filters.duration[1]
    ) {
      return false;
    }

    // Class filter
    if (filters.class.length > 0 && !filters.class.includes(flight.class)) {
      return false;
    }

    return true;
  });
};

export const sortFlights = (
  flights: Flight[],
  sortOptions: SortOptions
): Flight[] => {
  return [...flights].sort((a, b) => {
    let aValue: string | number;
    let bValue: string | number;

    switch (sortOptions.field) {
      case "price":
        aValue = a.price;
        bValue = b.price;
        break;
      case "duration":
        aValue = parseDurationToHours(a.duration);
        bValue = parseDurationToHours(b.duration);
        break;
      case "departureTime":
        aValue = new Date(`1970-01-01T${a.departureTime}:00`).getTime();
        bValue = new Date(`1970-01-01T${b.departureTime}:00`).getTime();
        break;
      case "airline":
        aValue = a.airline;
        bValue = b.airline;
        break;
      default:
        return 0;
    }

    if (sortOptions.direction === "asc") {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });
};

export const parseDurationToHours = (duration: string): number => {
  const match = duration.match(/(\d+)h\s*(\d+)?m?/);
  if (!match) return 0;

  const hours = parseInt(match[1]);
  const minutes = match[2] ? parseInt(match[2]) : 0;

  return hours + minutes / 60;
};

export const getUniqueAirlines = (flights: Flight[]): string[] => {
  const airlines = new Set(flights.map((flight) => flight.airline));
  return Array.from(airlines).sort();
};

export const getUniqueClasses = (flights: Flight[]): string[] => {
  const classes = new Set(flights.map((flight) => flight.class));
  return Array.from(classes).sort();
};

export const getPriceRange = (flights: Flight[]): [number, number] => {
  if (flights.length === 0) return [0, 1000];

  const prices = flights.map((flight) => flight.price);
  return [Math.min(...prices), Math.max(...prices)];
};

export const getDurationRange = (flights: Flight[]): [number, number] => {
  if (flights.length === 0) return [0, 24];

  const durations = flights.map((flight) =>
    parseDurationToHours(flight.duration)
  );
  return [Math.min(...durations), Math.max(...durations)];
};
