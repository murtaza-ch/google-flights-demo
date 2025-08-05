"use client";

import React, { useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowRightLeft, Search } from "lucide-react";
import { useSearchContext } from "@/lib/context/SearchContext";
import { SearchParams } from "@/lib/types/flight";

const PASSENGER_OPTIONS = Array.from({ length: 9 }, (_, i) => i + 1);
const CLASS_OPTIONS = ["Economy", "Business", "First"] as const;

export const SearchForm: React.FC = () => {
  const { searchParams, setSearchParams, searchFlights, isLoading } =
    useSearchContext();

  const handleInputChange = useCallback(
    (field: string, value: string | number) => {
      const updates: Partial<SearchParams> = {
        [field]: value,
      } as Partial<SearchParams>;

      if (
        field === "tripType" &&
        value === "round-trip" &&
        !searchParams.returnDate
      ) {
        const departureDate = new Date(searchParams.departureDate);
        const returnDate = new Date(departureDate);
        returnDate.setDate(returnDate.getDate() + 7);
        updates.returnDate = returnDate.toISOString().split("T")[0];
      }

      setSearchParams(updates);
    },
    [searchParams.departureDate, searchParams.returnDate, setSearchParams]
  );

  const handleSwap = useCallback(() => {
    setSearchParams({
      origin: searchParams.destination,
      destination: searchParams.origin,
    });
  }, [searchParams.origin, searchParams.destination, setSearchParams]);

  const handleSearch = useCallback(() => {
    if (searchParams.tripType === "round-trip" && !searchParams.returnDate) {
      alert("Please select a return date for round-trip flights");
      return;
    }
    searchFlights(searchParams);
  }, [searchParams, searchFlights]);

  useEffect(() => {
    searchFlights(searchParams);
  }, [searchFlights, searchParams]);

  const renderTripTypeSelector = () => (
    <div className="flex gap-2 mb-6">
      {["one-way", "round-trip"].map((type) => (
        <Button
          key={type}
          variant={searchParams.tripType === type ? "default" : "ghost"}
          size="sm"
          onClick={() => handleInputChange("tripType", type)}
          className="rounded-full"
        >
          {type === "one-way" ? "One way" : "Round trip"}
        </Button>
      ))}
    </div>
  );

  const renderLocationInputs = () => (
    <>
      <div className="relative">
        <Label htmlFor="origin" className="text-sm text-gray-600 mb-1 block">
          From
        </Label>
        <div className="relative">
          <Input
            id="origin"
            value={searchParams.origin}
            onChange={(e) => handleInputChange("origin", e.target.value)}
            placeholder="Where from?"
            className="h-14 text-base border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 w-full"
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSwap}
            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-gray-100 hover:bg-gray-200 border z-10"
          >
            <ArrowRightLeft className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="relative">
        <Label
          htmlFor="destination"
          className="text-sm text-gray-600 mb-1 block"
        >
          To
        </Label>
        <Input
          id="destination"
          value={searchParams.destination}
          onChange={(e) => handleInputChange("destination", e.target.value)}
          placeholder="Where to?"
          className="h-14 text-base border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 w-full"
        />
      </div>
    </>
  );

  const renderDateInputs = () => (
    <>
      <div className="relative">
        <Label
          htmlFor="departureDate"
          className="text-sm text-gray-600 mb-1 block"
        >
          Departure
        </Label>
        <Input
          id="departureDate"
          type="date"
          value={searchParams.departureDate}
          onChange={(e) => handleInputChange("departureDate", e.target.value)}
          className="h-14 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 w-full"
        />
      </div>

      {searchParams.tripType === "round-trip" && (
        <div className="relative">
          <Label
            htmlFor="returnDate"
            className="text-sm text-gray-600 mb-1 block"
          >
            Return
          </Label>
          <Input
            id="returnDate"
            type="date"
            value={searchParams.returnDate || ""}
            onChange={(e) => handleInputChange("returnDate", e.target.value)}
            className="h-14 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 w-full"
            min={searchParams.departureDate}
          />
        </div>
      )}
    </>
  );

  const renderSearchButton = () => (
    <Button
      onClick={handleSearch}
      disabled={isLoading}
      className="h-14 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium w-full text-base"
    >
      <Search className="h-5 w-5 mr-2" />
      {isLoading ? "Searching..." : "Search"}
    </Button>
  );

  const renderAdditionalOptions = () => (
    <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100">
      <div className="flex items-center gap-2">
        <Label htmlFor="passengers" className="text-sm text-gray-600">
          Passengers
        </Label>
        <Select
          value={searchParams.passengers.toString()}
          onValueChange={(value) =>
            handleInputChange("passengers", parseInt(value))
          }
        >
          <SelectTrigger className="w-32 h-8 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PASSENGER_OPTIONS.map((num) => (
              <SelectItem key={num} value={num.toString()}>
                {num} {num === 1 ? "passenger" : "passengers"}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Label htmlFor="class" className="text-sm text-gray-600">
          Class
        </Label>
        <Select
          value={searchParams.class}
          onValueChange={(value) => handleInputChange("class", value)}
        >
          <SelectTrigger className="w-32 h-8 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CLASS_OPTIONS.map((classType) => (
              <SelectItem key={classType} value={classType}>
                {classType}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg max-w-6xl mx-auto">
      {renderTripTypeSelector()}

      <div
        className={`grid grid-cols-1 gap-4 mb-6 ${
          searchParams.tripType === "round-trip"
            ? "lg:grid-cols-5"
            : "lg:grid-cols-4"
        }`}
      >
        {renderLocationInputs()}
        {renderDateInputs()}
        <div className="lg:col-span-1 flex items-end">
          {renderSearchButton()}
        </div>
      </div>

      {renderAdditionalOptions()}
    </div>
  );
};
