import { SearchParams } from "../types/flight";

const SEARCH_HISTORY_KEY = "flight-search-history";
const MAX_HISTORY_ITEMS = 5;

export interface SearchHistoryItem {
  id: string;
  searchParams: SearchParams;
  timestamp: number;
  displayName: string;
}

export const getSearchHistory = (): SearchHistoryItem[] => {
  if (typeof window === "undefined") return [];

  try {
    const history = localStorage.getItem(SEARCH_HISTORY_KEY);
    return history ? JSON.parse(history) : [];
  } catch {
    return [];
  }
};

export const addToSearchHistory = (searchParams: SearchParams): void => {
  if (typeof window === "undefined") return;

  const history = getSearchHistory();
  const displayName = `${searchParams.origin} → ${searchParams.destination}`;

  const newItem: SearchHistoryItem = {
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    searchParams: { ...searchParams },
    timestamp: Date.now(),
    displayName,
  };

  // Remove duplicate searches (same origin/destination)
  const filteredHistory = history.filter(
    (item) =>
      !(
        item.searchParams.origin === searchParams.origin &&
        item.searchParams.destination === searchParams.destination
      )
  );

  // Add new item at the beginning and limit to MAX_HISTORY_ITEMS
  const updatedHistory = [newItem, ...filteredHistory].slice(
    0,
    MAX_HISTORY_ITEMS
  );

  try {
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch {
    // Ignore localStorage errors
  }
};

export const clearSearchHistory = (): void => {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem(SEARCH_HISTORY_KEY);
  } catch {
    // Ignore localStorage errors
  }
};

export const removeFromSearchHistory = (id: string): void => {
  if (typeof window === "undefined") return;

  const history = getSearchHistory();
  const updatedHistory = history.filter((item) => item.id !== id);

  try {
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch {
    // Ignore localStorage errors
  }
};
