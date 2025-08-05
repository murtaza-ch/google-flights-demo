"use client";

import React, { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { useSearchContext } from "@/lib/context/SearchContext";
import {
  getUniqueAirlines,
  getPriceRange,
  getDurationRange,
} from "@/lib/utils/flight-utils";
import { X, Filter } from "lucide-react";

interface FlightFiltersProps {
  isOpen: boolean;
  onToggle: () => void;
}

const STOP_OPTIONS = [
  { value: 0, label: "Nonstop" },
  { value: 1, label: "1 stop" },
  { value: 2, label: "2+ stops" },
];

export const FlightFilters: React.FC<FlightFiltersProps> = ({
  isOpen,
  onToggle,
}) => {
  const { flights, filterOptions, setFilterOptions, clearFilters } =
    useSearchContext();

  const uniqueAirlines = useMemo(() => getUniqueAirlines(flights), [flights]);
  const priceRange = useMemo(() => getPriceRange(flights), [flights]);
  const durationRange = useMemo(() => getDurationRange(flights), [flights]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (
      filterOptions.priceRange[0] > priceRange[0] ||
      filterOptions.priceRange[1] < priceRange[1]
    )
      count++;
    if (
      filterOptions.duration[0] > durationRange[0] ||
      filterOptions.duration[1] < durationRange[1]
    )
      count++;
    if (filterOptions.stops.length > 0) count++;
    if (filterOptions.airlines.length > 0) count++;
    return count;
  }, [filterOptions, priceRange, durationRange]);

  const handlePriceChange = (value: [number, number]) => {
    setFilterOptions({ priceRange: value });
  };

  const handleDurationChange = (value: [number, number]) => {
    setFilterOptions({ duration: value });
  };

  const handleStopsChange = (stopValue: number, checked: boolean) => {
    const newStops = checked
      ? [...filterOptions.stops, stopValue]
      : filterOptions.stops.filter((s) => s !== stopValue);
    setFilterOptions({ stops: newStops });
  };

  const handleAirlineChange = (airline: string, checked: boolean) => {
    const newAirlines = checked
      ? [...filterOptions.airlines, airline]
      : filterOptions.airlines.filter((a) => a !== airline);
    setFilterOptions({ airlines: newAirlines });
  };

  const formatPrice = (price: number) => `$${Math.round(price)}`;
  const formatDuration = (hours: number) => `${Math.round(hours)}h`;

  if (!isOpen) {
    return (
      <Button
        variant="outline"
        onClick={onToggle}
        className="flex items-center gap-2"
      >
        <Filter className="h-4 w-4" />
        Filters
        {activeFilterCount > 0 && (
          <span className="bg-blue-600 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
            {activeFilterCount}
          </span>
        )}
      </Button>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Filters</h3>
        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-blue-600 hover:text-blue-700"
            >
              Clear all
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={onToggle}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-medium mb-3">Price Range</h4>
        <div className="space-y-3">
          <Slider
            min={priceRange[0]}
            max={priceRange[1]}
            value={filterOptions.priceRange}
            onValueChange={handlePriceChange}
            step={10}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-600">
            <span>{formatPrice(filterOptions.priceRange[0])}</span>
            <span>{formatPrice(filterOptions.priceRange[1])}</span>
          </div>
        </div>
      </div>

      {/* Stops */}
      <div>
        <h4 className="font-medium mb-3">Stops</h4>
        <div className="space-y-2">
          {STOP_OPTIONS.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <Checkbox
                id={`stops-${option.value}`}
                checked={filterOptions.stops.includes(option.value)}
                onCheckedChange={(checked) =>
                  handleStopsChange(option.value, checked as boolean)
                }
              />
              <label
                htmlFor={`stops-${option.value}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {option.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Duration */}
      <div>
        <h4 className="font-medium mb-3">Flight Duration</h4>
        <div className="space-y-3">
          <Slider
            min={durationRange[0]}
            max={durationRange[1]}
            value={filterOptions.duration}
            onValueChange={handleDurationChange}
            step={0.5}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-600">
            <span>{formatDuration(filterOptions.duration[0])}</span>
            <span>{formatDuration(filterOptions.duration[1])}</span>
          </div>
        </div>
      </div>

      {/* Airlines */}
      {uniqueAirlines.length > 0 && (
        <div>
          <h4 className="font-medium mb-3">Airlines</h4>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {uniqueAirlines.map((airline) => (
              <div key={airline} className="flex items-center space-x-2">
                <Checkbox
                  id={`airline-${airline}`}
                  checked={filterOptions.airlines.includes(airline)}
                  onCheckedChange={(checked) =>
                    handleAirlineChange(airline, checked as boolean)
                  }
                />
                <label
                  htmlFor={`airline-${airline}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {airline}
                </label>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
