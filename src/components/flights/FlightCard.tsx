"use client";

import React from "react";
import { Flight } from "@/lib/types/flight";
import { formatTime, formatDate } from "@/lib/utils/date-utils";
import { formatPrice } from "@/lib/utils/price-utils";
import { Plane, Clock, MapPin, ChevronRight } from "lucide-react";

interface FlightCardProps {
  flight: Flight;
  tripType?: string;
}

export function FlightCard({ flight, tripType }: FlightCardProps) {
  const getStopsText = (stops: number): string => {
    if (stops === 0) return "Nonstop";
    if (stops === 1) return "1 stop";
    return `${stops} stops`;
  };

  const getAirlineLogo = (airline: string): string => {
    // In a real app, you'd have airline logos
    return airline.charAt(0).toUpperCase();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-lg transition-all">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Airline and Flight Info */}
        <div className="flex items-center gap-4">
          {/* Airline Logo */}
          <div className="w-10 h-10 bg-primary text-primary-foreground rounded flex items-center justify-center font-bold text-sm">
            {getAirlineLogo(flight.airline)}
          </div>

          {/* Flight Details */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-lg">{flight.airline}</span>
              <span className="text-sm text-muted-foreground">•</span>
              <span className="text-sm text-muted-foreground">
                {flight.airlineCode}
              </span>
            </div>

            {/* Route and Times */}
            <div className="flex items-center gap-4 mb-2">
              <div className="flex items-center gap-2">
                <span className="font-medium">
                  {formatTime(flight.departureTime)}
                </span>
                <span className="text-muted-foreground">-</span>
                <span className="font-medium">
                  {formatTime(flight.arrivalTime)}
                </span>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{flight.duration}</span>
              </div>
            </div>

            {/* Route */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-3 w-3" />
              <span>
                {flight.originCode} - {flight.destinationCode}
              </span>
              <span>•</span>
              <span>{getStopsText(flight.stops)}</span>
            </div>
          </div>
        </div>

        {/* Price and Actions */}
        <div className="flex flex-col items-end gap-3">
          {/* Price */}
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">
              {formatPrice(flight.price, flight.currency)}
            </div>
            <div className="text-sm text-muted-foreground">
              {tripType || "round trip"}
            </div>
          </div>

          {/* Emissions */}
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <span>🌱</span>
            <span>{flight.emissions} kg CO2e</span>
            <span>•</span>
            <span>Avg emissions</span>
          </div>

          {/* Select Button */}
          <button
            className="p-2 rounded-full hover:bg-accent transition-colors"
            aria-label="Select flight"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Additional Info (collapsible) */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Aircraft:</span>
            <span className="ml-2">{flight.aircraft || "Boeing 737"}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Class:</span>
            <span className="ml-2">{flight.class}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Date:</span>
            <span className="ml-2">{formatDate(new Date())}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Route:</span>
            <span className="ml-2">
              {flight.origin} → {flight.destination}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
