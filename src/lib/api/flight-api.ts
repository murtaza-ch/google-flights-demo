import { SearchParams, FlightSearchResponse, Flight } from "../types/flight";

interface CityInfo {
  skyId: string;
  entityId: string;
}

interface APISearchParams {
  originSkyId: string;
  destinationSkyId: string;
  originEntityId: string;
  destinationEntityId: string;
  date: string;
  cabinClass: string;
  adults: string;
  sortBy: string;
  currency: string;
  market: string;
  countryCode: string;
  returnDate?: string;
}

interface FlightItinerary {
  id: string;
  price: {
    raw: number;
  };
  legs: Array<{
    origin: { city: string; displayCode: string };
    destination: { city: string; displayCode: string };
    departure: string;
    arrival: string;
    durationInMinutes: number;
    stopCount: number;
    segments: Array<{
      marketingCarrier: {
        name: string;
        displayCode: string;
      };
      flightNumber?: string;
    }>;
  }>;
}

export class FlightAPI {
  private readonly baseURL = "https://sky-scrapper.p.rapidapi.com";
  private readonly headers = {
    "x-rapidapi-key": process.env.NEXT_PUBLIC_RAPIDAPI_KEY || "",
    "x-rapidapi-host": "sky-scrapper.p.rapidapi.com",
  };

  private readonly cityMappings: Record<string, CityInfo> = {
    London: { skyId: "LOND", entityId: "27544008" },
    "New York": { skyId: "NYCA", entityId: "27537542" },
    Paris: { skyId: "PARI", entityId: "27539793" },
    Tokyo: { skyId: "TYOA", entityId: "27537814" },
    Dubai: { skyId: "DXBA", entityId: "27536542" },
    Singapore: { skyId: "SINA", entityId: "27547099" },
    "Los Angeles": { skyId: "LAXA", entityId: "27537429" },
    Bangkok: { skyId: "BKKA", entityId: "27536671" },
    Sydney: { skyId: "SYDA", entityId: "27544992" },
    Rome: { skyId: "ROMA", entityId: "27539733" },
    Amsterdam: { skyId: "AMS", entityId: "27543008" },
    Barcelona: { skyId: "BCNA", entityId: "27539817" },
    Berlin: { skyId: "BERL", entityId: "27539729" },
  };

  async getCityInfo(cityName: string): Promise<CityInfo> {
    const cityInfo = this.cityMappings[cityName];
    return cityInfo || this.cityMappings["London"];
  }

  async searchFlights(params: SearchParams): Promise<FlightSearchResponse> {
    try {
      const [originInfo, destinationInfo] = await Promise.all([
        this.getCityInfo(params.origin),
        this.getCityInfo(params.destination),
      ]);

      const searchParams: APISearchParams = {
        originSkyId: originInfo.skyId,
        destinationSkyId: destinationInfo.skyId,
        originEntityId: originInfo.entityId,
        destinationEntityId: destinationInfo.entityId,
        date: params.departureDate,
        cabinClass: params.class.toLowerCase(),
        adults: params.passengers.toString(),
        sortBy: "best",
        currency: "USD",
        market: "en-US",
        countryCode: "US",
      };

      if (params.tripType === "round-trip" && params.returnDate) {
        searchParams.returnDate = params.returnDate;
      }

      const url = this.buildSearchURL(searchParams);
      const response = await this.makeRequest(url);
      const data = await response.json();

      this.validateAPIResponse(data);

      const flights = this.transformFlightData(data.data.itineraries);

      return {
        flights,
        total: flights.length,
        hasMore: false,
        sessionId: data.data.context.sessionId,
      };
    } catch (error) {
      throw error instanceof Error ? error : new Error("Flight search failed");
    }
  }

  private buildSearchURL(params: APISearchParams): string {
    const url = new URL(`${this.baseURL}/api/v2/flights/searchFlights`);
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, String(value));
      }
    });
    return url.toString();
  }

  private async makeRequest(url: string): Promise<Response> {
    const response = await fetch(url, {
      method: "GET",
      headers: this.headers,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API request failed: ${response.status} - ${errorText}`);
    }

    return response;
  }

  private validateAPIResponse(data: {
    status: boolean;
    message?: string;
    data?: { itineraries?: unknown[] };
  }): void {
    if (data.status !== true) {
      throw new Error(
        `API Error: ${data.message || "API returned status: false"}`
      );
    }

    if (!data.data?.itineraries) {
      throw new Error("No flight data found in response");
    }
  }

  private transformFlightData(itineraries: FlightItinerary[]): Flight[] {
    return itineraries.map((itinerary) => {
      const leg = itinerary.legs[0];
      const segment = leg.segments[0];
      const marketingCarrier = segment.marketingCarrier;

      return {
        id: itinerary.id,
        airline: marketingCarrier.name,
        airlineCode: marketingCarrier.displayCode,
        departureTime: this.formatTime(leg.departure),
        arrivalTime: this.formatTime(leg.arrival),
        duration: this.formatDuration(leg.durationInMinutes),
        origin: leg.origin.city,
        destination: leg.destination.city,
        originCode: leg.origin.displayCode,
        destinationCode: leg.destination.displayCode,
        stops: leg.stopCount,
        price: itinerary.price.raw,
        currency: "USD",
        emissions: 0,
        aircraft: segment.flightNumber
          ? `Flight ${segment.flightNumber}`
          : "Aircraft",
        class: "economy",
      };
    });
  }

  private formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  }

  private formatTime(isoString: string): string {
    if (!isoString) return "00:00";

    return new Date(isoString).toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
    });
  }
}

export const flightAPI = new FlightAPI();
