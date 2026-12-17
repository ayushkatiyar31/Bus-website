import type { Metadata } from "next";
import { BookingSuccess } from "@/features/booking/components/booking-success";

export const metadata: Metadata = {
  title: "Booking confirmation",
  description: "View and print your RajBus demo ticket and booking details.",
};

export default function BookingSuccessPage() {
  return <BookingSuccess />;
}
