import { createDeckSeats, getMockSeatState } from "@/features/search/mock-seat-data";
import { getJourneyPoints } from "@/features/search/mock-points";
import { mockBuses } from "@/features/search/mock-buses";
import type { BookingStart } from "./types";

export type BookingQuery = Record<string, string>;

export type BookingValidation =
  | { valid: true; booking: BookingStart }
  | { valid: false; message: string };

function isValidCalendarDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date >= today;
}

export function validateBookingQuery(params: BookingQuery): BookingValidation {
  const { busId, from, to, date, seats: seatQuery, boarding: boardingId, dropping: droppingId } = params;

  if (!busId || !from || !to || !date || !seatQuery || !boardingId || !droppingId) {
    return { valid: false, message: "Some trip details are missing. Return to search and choose your bus, seats and trip points again." };
  }

  if (!isValidCalendarDate(date)) {
    return { valid: false, message: "That travel date is invalid or has already passed. Please search again and choose a future date." };
  }

  const bus = mockBuses.find((item) => item.id === busId);
  if (!bus || bus.from !== from || bus.to !== to) {
    return { valid: false, message: "We couldn’t find that bus for this route. Please return to search and pick another ride." };
  }

  const seatIds = seatQuery.split(",").map((seat) => seat.trim()).filter(Boolean);
  if (!seatIds.length || seatIds.length > 6 || new Set(seatIds).size !== seatIds.length) {
    return { valid: false, message: "Your seat selection is incomplete or invalid. Choose between 1 and 6 seats to continue." };
  }

  const sleeper = bus.type.endsWith("Sleeper");
  const availableSeatIds = new Set([
    ...createDeckSeats("lower", sleeper),
    ...createDeckSeats("upper", sleeper),
  ].map((seat) => seat.id));
  if (seatIds.some((seatId) => !availableSeatIds.has(seatId) || getMockSeatState(bus.id, seatId) === "booked")) {
    return { valid: false, message: "One or more selected seats are no longer available. Return to search and choose your seats again." };
  }

  const journeyPoints = getJourneyPoints(from, to);
  const boarding = journeyPoints.boarding.find((point) => point.id === boardingId);
  const dropping = journeyPoints.dropping.find((point) => point.id === droppingId);
  if (!boarding || !dropping) {
    return { valid: false, message: "Your boarding or dropping point is invalid. Choose the trip points again from the bus details." };
  }

  return { valid: true, booking: { bus, from, to, date, seatIds, boarding, dropping } };
}
