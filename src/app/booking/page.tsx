import type { Metadata } from "next";
import { BookingForm } from "@/features/booking/components/booking-form";
import { InvalidBooking } from "@/features/booking/components/invalid-booking";
import { validateBookingQuery } from "@/features/booking/validate-booking";

export const metadata: Metadata = {
  title: "Passenger details",
  description: "Review your Raj Bus trip and add passenger details to continue your demo booking.",
};

type BookingPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const raw = await searchParams;
  const params = Object.fromEntries(Object.entries(raw).map(([key, value]) => [key, firstValue(value)]));
  const result = validateBookingQuery(params);

  if (!result.valid) return <InvalidBooking message={result.message} />;
  return <BookingForm booking={result.booking} />;
}
