export type BusType = "AC Sleeper" | "AC Seater" | "Non-AC Sleeper" | "Non-AC Seater";

export type BusResult = {
  id: string;
  operator: string;
  name: string;
  type: BusType;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  durationMinutes: number;
  rating: number;
  price: number;
  seatsLeft: number;
};

export type DepartureSlot = "early" | "morning" | "afternoon" | "evening";
export type SortOption = "price" | "departure" | "rating" | "duration";
