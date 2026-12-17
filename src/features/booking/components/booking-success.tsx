"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BusFront, CalendarDays, Check, Clock3, Download, IndianRupee, MapPin, TicketCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { BookingSnapshot } from "@/features/booking/types";

function formatDate(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${hours >= 12 ? "PM" : "AM"}`;
}

export function BookingSuccess() {
  const [booking, setBooking] = useState<BookingSnapshot | null | undefined>(undefined);

  useEffect(() => {
    const saved = sessionStorage.getItem("raj-bus-booking");
    let snapshot: BookingSnapshot | null = null;
    try {
      snapshot = saved ? JSON.parse(saved) as BookingSnapshot : null;
    } catch {
      snapshot = null;
    }
    const timeout = window.setTimeout(() => setBooking(snapshot), 0);
    return () => window.clearTimeout(timeout);
  }, []);

  if (booking === undefined) {
    return <main className="grid min-h-screen place-items-center bg-[#f7f8fa] p-5"><div aria-label="Loading booking confirmation" className="h-64 w-full max-w-2xl animate-pulse rounded-3xl bg-white shadow-card" /></main>;
  }

  if (!booking) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f7f8fa] px-4 py-10">
        <div className="max-w-md rounded-3xl border border-border bg-white p-7 text-center shadow-card sm:p-9">
          <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand"><TicketCheck aria-hidden="true" className="size-7" /></span>
          <h1 className="text-xl font-extrabold text-foreground">No ticket to show just yet</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">This confirmation is available in the tab where you completed your demo booking.</p>
          <Button asChild className="mt-5 rounded-xl"><Link href="/"><ArrowRight aria-hidden="true" className="size-4" /> Find a bus</Link></Button>
        </div>
      </main>
    );
  }

  return (
    <main className="animate-fade-in min-h-screen bg-[#f7f8fa] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6 text-center print:hidden">
          <span className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-success/10 text-success"><Check aria-hidden="true" className="size-8" strokeWidth={2.5} /></span>
          <Badge variant="success" className="rounded-full px-3 py-1">Booking confirmed</Badge>
          <h1 className="mt-3 text-2xl font-extrabold tracking-[-0.045em] text-foreground sm:text-3xl">Your seat is waiting</h1>
          <p className="mt-2 text-sm text-muted-foreground">Your demo booking is confirmed. Here’s your trip ticket.</p>
        </div>

        <Card className="overflow-hidden rounded-3xl border-border bg-white p-0 shadow-card print:rounded-none print:border print:shadow-none">
          <div className="bg-brand-gradient px-5 py-5 text-white sm:px-7 sm:py-6 print:bg-white print:text-black">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="grid size-10 place-items-center rounded-xl bg-white/15 print:border print:border-gray-300"><BusFront aria-hidden="true" className="size-5" /></span>
                <div><p className="text-sm font-extrabold tracking-tight">Raj Bus</p><p className="mt-0.5 text-[10px] text-white print:text-gray-500">E-ticket · Keep this ticket handy</p></div>
              </div>
              <div className="text-right"><p className="text-[10px] font-medium text-white print:text-gray-500">BOOKING ID</p><p className="mt-1 font-mono text-sm font-bold tracking-wide">{booking.bookingId}</p></div>
            </div>
          </div>

          <div className="px-5 py-5 sm:px-7 sm:py-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div><p className="text-xs text-muted-foreground">From</p><p className="mt-1 text-lg font-extrabold text-foreground">{booking.from}</p><p className="mt-1 text-sm font-semibold text-brand">{formatTime(booking.bus.departure)}</p></div>
              <span aria-hidden="true" className="hidden flex-1 items-center gap-2 sm:flex"><span className="h-px flex-1 border-t border-dashed border-border" /><BusFront className="size-4 shrink-0 text-brand" /><span className="h-px flex-1 border-t border-dashed border-border" /></span>
              <div className="sm:text-right"><p className="text-xs text-muted-foreground">To</p><p className="mt-1 text-lg font-extrabold text-foreground">{booking.to}</p><p className="mt-1 text-sm font-semibold text-brand">{formatTime(booking.bus.arrival)}</p></div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-muted/60 p-4 sm:grid-cols-3">
              <div className="flex items-start gap-2"><CalendarDays aria-hidden="true" className="mt-0.5 size-4 text-brand" /><div><p className="text-[10px] text-muted-foreground">Travel date</p><p className="mt-1 text-xs font-bold text-foreground">{formatDate(booking.date)}</p></div></div>
              <div className="flex min-w-0 items-start gap-2"><TicketCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" /><div className="min-w-0"><p className="text-[10px] text-muted-foreground">Bus</p><p className="mt-1 break-words text-xs font-bold text-foreground">{booking.bus.name}</p><p className="mt-0.5 text-[10px] text-muted-foreground">{booking.bus.type}</p></div></div>
              <div className="flex items-start gap-2"><IndianRupee aria-hidden="true" className="mt-0.5 size-4 text-brand" /><div><p className="text-[10px] text-muted-foreground">Fare total</p><p className="mt-1 text-xs font-bold text-foreground">₹{booking.fare.total.toLocaleString("en-IN")}</p></div></div>
            </div>

            <div className="my-5 border-t border-dashed border-border" />

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-3">
                <div className="flex items-start gap-2"><MapPin aria-hidden="true" className="mt-0.5 size-4 text-brand" /><div><p className="text-[10px] text-muted-foreground">Boarding point · {booking.boarding.time}</p><p className="mt-1 text-xs font-bold text-foreground">{booking.boarding.name}</p><p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">{booking.boarding.address}</p></div></div>
                <div className="flex items-start gap-2"><MapPin aria-hidden="true" className="mt-0.5 size-4 rotate-180 text-brand-orange" /><div><p className="text-[10px] text-muted-foreground">Dropping point · {booking.dropping.time}</p><p className="mt-1 text-xs font-bold text-foreground">{booking.dropping.name}</p><p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">{booking.dropping.address}</p></div></div>
              </div>
              <div>
                <p className="mb-2 text-xs font-bold text-foreground">Passengers & seats</p>
                <div className="space-y-2">
                  {booking.passengers.map((passenger) => (
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-border px-3 py-2.5" key={passenger.seatId}>
                      <div className="min-w-0"><p className="truncate text-xs font-bold text-foreground">{passenger.name}</p><p className="mt-0.5 text-[10px] text-muted-foreground">{passenger.age} years · {passenger.gender}</p></div>
                      <Badge variant="brand" className="shrink-0 rounded-md px-2 py-1 text-[10px]">{passenger.seatId}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-dashed border-border pt-4 text-xs">
              <p className="text-muted-foreground">Trip contact</p>
              <p className="min-w-0 break-all text-right font-medium text-foreground">{booking.contact.email} · +91 {booking.contact.phone}</p>
            </div>
          </div>
        </Card>

        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row print:hidden">
          <Button className="h-11 rounded-xl px-5" onClick={() => window.print()} type="button"><Download aria-hidden="true" className="size-4" /> Download Ticket</Button>
          <Button asChild className="h-11 rounded-xl px-5" variant="outline"><Link href="/"><ArrowRight aria-hidden="true" className="size-4" /> Book Another Ticket</Link></Button>
        </div>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[10px] text-muted-foreground print:hidden"><Clock3 aria-hidden="true" className="size-3" /> This demo ticket is saved for this browser tab.</p>
      </div>
    </main>
  );
}
