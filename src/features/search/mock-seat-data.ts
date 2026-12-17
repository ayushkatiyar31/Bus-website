export type SeatState = "available" | "booked" | "ladies";

export type DeckName = "lower" | "upper";

export type Seat = {
  id: string;
  label: string;
  deck: DeckName;
  number: number;
};

export function createDeckSeats(deck: DeckName, sleeper: boolean): Seat[] {
  const prefix = deck === "lower" ? "L" : "U";
  const seatsPerDeck = sleeper ? 15 : 20;

  return Array.from({ length: seatsPerDeck }, (_, index) => {
    const number = index + 1;
    return {
      id: `${prefix}${String(number).padStart(2, "0")}`,
      label: `${prefix}${number}`,
      deck,
      number,
    };
  });
}

/** Stable mock status for the same bus and seat, so selections remain predictable. */
export function getMockSeatState(busId: string, seatId: string): SeatState {
  const seed = `${busId}:${seatId}`.split("").reduce((value, char) => value + char.charCodeAt(0), 0);
  if (seed % 11 === 0 || seed % 17 === 0) return "booked";
  if (seed % 7 === 0) return "ladies";
  return "available";
}
