import type { JourneyPoint } from "@/features/search/mock-points";
import type { BusResult } from "@/features/search/types";

export type BookingStart = {
  bus: BusResult;
  from: string;
  to: string;
  date: string;
  seatIds: string[];
  boarding: JourneyPoint;
  dropping: JourneyPoint;
};

export type PassengerDetails = {
  seatId: string;
  name: string;
  age: number;
  gender: string;
};

export type FareBreakdown = {
  baseFare: number;
  gst: number;
  convenienceFee: number;
  total: number;
};

export type BookingSnapshot = {
  bookingId: string;
  bus: BusResult;
  from: string;
  to: string;
  date: string;
  seats: string[];
  boarding: JourneyPoint;
  dropping: JourneyPoint;
  passengers: PassengerDetails[];
  contact: { email: string; phone: string };
  fare: FareBreakdown;
};
