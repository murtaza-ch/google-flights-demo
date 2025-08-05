"use client";

import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSearchContext } from "@/lib/context/SearchContext";
import { SortOptions } from "@/lib/types/flight";
import { ArrowUpDown } from "lucide-react";

const SORT_OPTIONS = [
  { field: "price", label: "Price", directions: ["asc", "desc"] },
  { field: "duration", label: "Duration", directions: ["asc", "desc"] },
  {
    field: "departureTime",
    label: "Departure Time",
    directions: ["asc", "desc"],
  },
  { field: "airline", label: "Airline", directions: ["asc", "desc"] },
] as const;

const DIRECTION_LABELS = {
  asc: "Low to High",
  desc: "High to Low",
} as const;

export const FlightSorting: React.FC = () => {
  const { sortOptions, setSortOptions } = useSearchContext();

  const handleSortChange = (value: string) => {
    const [field, direction] = value.split("-") as [string, "asc" | "desc"];
    setSortOptions({ field: field as SortOptions["field"], direction });
  };

  const getCurrentSortValue = () => {
    return `${sortOptions.field}-${sortOptions.direction}`;
  };

  const getSortLabel = (field: string, direction: "asc" | "desc") => {
    const option = SORT_OPTIONS.find((opt) => opt.field === field);
    if (!option) return "";

    let directionLabel: string = DIRECTION_LABELS[direction];

    // Custom labels for specific fields
    if (field === "departureTime") {
      directionLabel = direction === "asc" ? "Earliest First" : "Latest First";
    } else if (field === "airline") {
      directionLabel = direction === "asc" ? "A to Z" : "Z to A";
    }

    return `${option.label} (${directionLabel})`;
  };

  return (
    <div className="flex items-center gap-2">
      <ArrowUpDown className="h-4 w-4 text-gray-500" />
      <span className="text-sm text-gray-600">Sort by:</span>
      <Select value={getCurrentSortValue()} onValueChange={handleSortChange}>
        <SelectTrigger className="w-48">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {SORT_OPTIONS.map((option) =>
            option.directions.map((direction) => (
              <SelectItem
                key={`${option.field}-${direction}`}
                value={`${option.field}-${direction}`}
              >
                {getSortLabel(option.field, direction)}
              </SelectItem>
            ))
          )}
        </SelectContent>
      </Select>
    </div>
  );
};
