"use client";

import { useId, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BusFront,
  CalendarDays,
  Check,
  Clock3,
  IndianRupee,
  LockKeyhole,
  MapPin,
  LoaderCircle,
  TicketCheck,
  UserRound,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { BookingSnapshot, BookingStart, FareBreakdown, PassengerDetails } from "@/features/booking/types";
import { cn } from "@/lib/utils";

type PassengerDraft = { seatId: string; name: string; age: string; gender: string };
type PassengerErrors = Partial<Record<"name" | "age" | "gender", string>>;

function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const hour = hours % 12 || 12;
  return `${hour}:${String(minutes).padStart(2, "0")} ${hours >= 12 ? "PM" : "AM"}`;
}

function formatDate(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function calculateFare(booking: BookingStart): FareBreakdown {
  const baseFare = booking.bus.price * booking.seatIds.length;
  const gst = Math.round(baseFare * 0.05);
  const convenienceFee = 25;
  return { baseFare, gst, convenienceFee, total: baseFare + gst + convenienceFee };
}

function SummaryRow({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return <div className="flex items-start justify-between gap-4 text-sm"><dt className="text-muted-foreground">{label}</dt><dd className={cn("text-right", strong ? "font-extrabold text-foreground" : "font-medium text-secondary-foreground")}>{value}</dd></div>;
}

export function BookingForm({ booking }: { booking: BookingStart }) {
  const router = useRouter();
  const generatedId = useId();
  const [passengers, setPassengers] = useState<PassengerDraft[]>(() =>
    booking.seatIds.map((seatId) => ({ seatId, name: "", age: "", gender: "" })),
  );
  const [passengerErrors, setPassengerErrors] = useState<PassengerErrors[]>(booking.seatIds.map(() => ({})));
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [contactErrors, setContactErrors] = useState<{ email?: string; phone?: string }>({});
  const [loading, setLoading] = useState(false);
  const fare = calculateFare(booking);
  const resultHref = `/search?${new URLSearchParams({ from: booking.from, to: booking.to, date: booking.date }).toString()}`;

  function updatePassenger(index: number, field: keyof PassengerDraft, value: string) {
    setPassengers((current) => current.map((passenger, passengerIndex) => passengerIndex === index ? { ...passenger, [field]: value } : passenger));
    setPassengerErrors((current) => current.map((errors, errorIndex) => errorIndex === index ? { ...errors, [field]: undefined } : errors));
  }

  function validateForm() {
    const nextPassengerErrors = passengers.map((passenger) => {
      const errors: PassengerErrors = {};
      if (!passenger.name.trim()) errors.name = "Enter the passenger’s full name.";
      const age = Number(passenger.age);
      if (!passenger.age || !Number.isInteger(age) || age < 1 || age > 120) errors.age = "Enter an age between 1 and 120.";
      if (!passenger.gender) errors.gender = "Choose a gender.";
      return errors;
    });
    const nextContactErrors: { email?: string; phone?: string } = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextContactErrors.email = "Enter a valid email address.";
    if (!/^\d{10}$/.test(phone)) nextContactErrors.phone = "Enter a 10-digit phone number.";
    setPassengerErrors(nextPassengerErrors);
    setContactErrors(nextContactErrors);
    return !nextPassengerErrors.some((errors) => Object.keys(errors).length > 0) && Object.keys(nextContactErrors).length === 0;
  }

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading || !validateForm()) return;

    const passengerDetails: PassengerDetails[] = passengers.map((passenger) => ({
      seatId: passenger.seatId,
      name: passenger.name.trim(),
      age: Number(passenger.age),
      gender: passenger.gender,
    }));
    const snapshot: BookingSnapshot = {
      bookingId: `RB-${booking.bus.id.slice(-3).toUpperCase()}-${Math.round(event.timeStamp).toString(36).toUpperCase()}-${generatedId.replace(/[^a-z\d]/gi, "").toUpperCase()}`,
      bus: booking.bus,
      from: booking.from,
      to: booking.to,
      date: booking.date,
      seats: booking.seatIds,
      boarding: booking.boarding,
      dropping: booking.dropping,
      passengers: passengerDetails,
      contact: { email: email.trim(), phone },
      fare,
    };

    sessionStorage.setItem("raj-bus-booking", JSON.stringify(snapshot));
    setLoading(true);
    window.setTimeout(() => router.push("/booking/success"), 900);
  }

  return (
    <main className="animate-fade-in min-h-screen bg-[#f7f8fa]">
      <header className="border-b border-border/80 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-page sm:h-[4.5rem]">
          <Link className="inline-flex items-center gap-2 text-base font-extrabold tracking-tight text-foreground" href="/">
            <span className="bg-brand-gradient grid size-9 place-items-center rounded-xl text-white shadow-sm"><BusFront aria-hidden="true" className="size-5" /></span>
            Raj <span className="-ml-2 text-brand">Bus</span>
          </Link>
          <Badge variant="secondary" className="gap-1.5 rounded-full px-3 py-1.5 text-[10px] sm:text-xs"><LockKeyhole aria-hidden="true" className="size-3.5 text-success" /> Secure checkout demo</Badge>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-page pb-12 pt-6 sm:pb-16 sm:pt-9">
        <Link className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-brand sm:mb-7 sm:text-sm" href={resultHref}>
          <ArrowLeft aria-hidden="true" className="size-4" /> Back to bus results
        </Link>
        <div className="mb-6 sm:mb-8">
          <p className="mb-2 text-xs font-bold tracking-[0.14em] text-brand uppercase">Almost there</p>
          <h1 className="text-2xl font-extrabold tracking-[-0.045em] text-foreground sm:text-3xl">Passenger details</h1>
          <p className="mt-2 text-sm text-muted-foreground">Add the details for each seat. Your trip is waiting.</p>
          <div aria-label="Booking progress" className="mt-4 flex items-center gap-2 text-[10px] font-semibold sm:text-xs">
            <span className="inline-flex items-center gap-1.5 text-success"><Check aria-hidden="true" className="size-3.5" /> Seats selected</span>
            <span aria-hidden="true" className="h-px w-8 bg-border" />
            <span className="rounded-full bg-brand-soft px-2.5 py-1 text-brand">Passenger details</span>
            <span aria-hidden="true" className="h-px w-8 bg-border" />
            <span className="text-muted-foreground">Confirmation</span>
          </div>
        </div>

        <form className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-6" noValidate onSubmit={submitBooking}>
          <div className="space-y-4">
            <Card className="rounded-2xl p-0">
              <CardHeader className="border-b border-border px-5 py-4 sm:px-6">
                <CardTitle className="flex items-center gap-2 text-base"><UserRound aria-hidden="true" className="size-4 text-brand" /> Passenger information</CardTitle>
                <CardDescription className="text-xs">One passenger per selected seat. Please use the name on their ID.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 px-4 py-4 sm:px-6 sm:py-5">
                {passengers.map((passenger, index) => {
                  const errors = passengerErrors[index] ?? {};
                  const prefix = `passenger-${passenger.seatId}`;
                  return (
                    <fieldset className="rounded-xl border border-border bg-[#fcfcfd] p-4 sm:p-5" key={passenger.seatId}>
                      <legend className="px-1 text-xs font-bold text-foreground">Passenger {index + 1} <span className="ml-1 rounded-md bg-brand-soft px-2 py-1 text-[10px] font-bold text-brand">Seat {passenger.seatId}</span></legend>
                      <div className="grid gap-3 sm:grid-cols-[1.4fr_0.65fr_0.9fr]">
                        <div className="space-y-1.5">
                          <Label className="text-xs" htmlFor={`${prefix}-name`}>Full name</Label>
                          <Input aria-invalid={Boolean(errors.name)} aria-required="true" autoComplete="name" className="h-11 bg-white text-sm" id={`${prefix}-name`} onChange={(event) => updatePassenger(index, "name", event.target.value)} placeholder="As shown on ID" value={passenger.name} />
                          {errors.name ? <p className="text-[11px] font-medium text-destructive" id={`${prefix}-name-error`}>{errors.name}</p> : null}
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-xs" htmlFor={`${prefix}-age`}>Age</Label>
                          <Input aria-invalid={Boolean(errors.age)} aria-required="true" className="h-11 bg-white text-sm" id={`${prefix}-age`} max={120} min={1} onChange={(event) => updatePassenger(index, "age", event.target.value)} placeholder="Age" type="number" value={passenger.age} />
                          {errors.age ? <p className="text-[11px] font-medium text-destructive" id={`${prefix}-age-error`}>{errors.age}</p> : null}
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-xs" htmlFor={`${prefix}-gender`}>Gender</Label>
                          <select aria-invalid={Boolean(errors.gender)} aria-required="true" className="h-11 w-full rounded-md border border-input bg-white px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" id={`${prefix}-gender`} onChange={(event) => updatePassenger(index, "gender", event.target.value)} value={passenger.gender}>
                            <option value="">Select</option>
                            <option value="Female">Female</option>
                            <option value="Male">Male</option>
                            <option value="Other">Other</option>
                          </select>
                          {errors.gender ? <p className="text-[11px] font-medium text-destructive" id={`${prefix}-gender-error`}>{errors.gender}</p> : null}
                        </div>
                      </div>
                    </fieldset>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="rounded-2xl p-0">
              <CardHeader className="border-b border-border px-5 py-4 sm:px-6">
                <CardTitle className="flex items-center gap-2 text-base"><TicketCheck aria-hidden="true" className="size-4 text-brand" /> Contact details</CardTitle>
                <CardDescription className="text-xs">Your ticket and trip updates will be sent here.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 px-4 py-4 sm:grid-cols-2 sm:px-6 sm:py-5">
                <div className="space-y-1.5">
                  <Label className="text-xs" htmlFor="contact-email">Email address</Label>
                  <Input aria-invalid={Boolean(contactErrors.email)} aria-required="true" autoComplete="email" className="h-11 bg-white text-sm" id="contact-email" onChange={(event) => { setEmail(event.target.value); setContactErrors((current) => ({ ...current, email: undefined })); }} placeholder="you@example.com" type="email" value={email} />
                  {contactErrors.email ? <p className="text-[11px] font-medium text-destructive">{contactErrors.email}</p> : null}
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs" htmlFor="contact-phone">Phone number</Label>
                  <div className="flex h-11 overflow-hidden rounded-md border border-input bg-white focus-within:ring-2 focus-within:ring-ring/30">
                    <span className="inline-flex items-center border-r border-border bg-muted/50 px-3 text-xs font-semibold text-muted-foreground">+91</span>
                    <input aria-invalid={Boolean(contactErrors.phone)} aria-required="true" autoComplete="tel-national" className="min-w-0 flex-1 bg-transparent px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground" id="contact-phone" inputMode="numeric" maxLength={10} onChange={(event) => { setPhone(event.target.value.replace(/\D/g, "").slice(0, 10)); setContactErrors((current) => ({ ...current, phone: undefined })); }} placeholder="10-digit mobile number" type="tel" value={phone} />
                  </div>
                  {contactErrors.phone ? <p className="text-[11px] font-medium text-destructive">{contactErrors.phone}</p> : null}
                </div>
              </CardContent>
            </Card>
          </div>

          <aside aria-label="Booking summary" className="lg:sticky lg:top-6">
            <Card className="overflow-hidden rounded-2xl p-0">
              <CardHeader className="bg-[#fff8f4] px-5 py-4 sm:px-6">
                <CardTitle className="text-base">Your trip summary</CardTitle>
                <CardDescription className="text-xs">Review your ride before continuing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 px-5 py-5 sm:px-6">
                <div className="flex items-start gap-3">
                  <span className="bg-brand-gradient grid size-10 shrink-0 place-items-center rounded-xl text-white shadow-sm"><BusFront aria-hidden="true" className="size-5" /></span>
                  <div className="min-w-0"><p className="truncate text-sm font-bold text-foreground">{booking.bus.name}</p><p className="mt-1 text-xs text-muted-foreground">{booking.bus.operator}</p><Badge variant="secondary" className="mt-2 rounded-md px-2 py-0.5 text-[10px]">{booking.bus.type}</Badge></div>
                </div>
                <div className="rounded-xl border border-border bg-[#fafbfc] p-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div><p className="text-base font-extrabold text-foreground">{booking.from}</p><p className="mt-1 text-xs font-semibold text-brand">{formatTime(booking.bus.departure)}</p></div>
                    <span className="mt-1 flex flex-col items-center text-[10px] text-muted-foreground"><span>· · · · ·</span><Clock3 aria-hidden="true" className="my-1 size-3.5 text-brand" /><span>· · · · ·</span></span>
                    <div className="text-right"><p className="text-base font-extrabold text-foreground">{booking.to}</p><p className="mt-1 text-xs font-semibold text-brand">{formatTime(booking.bus.arrival)}</p></div>
                  </div>
                  <p className="mt-3 flex items-center gap-1.5 border-t border-border pt-3 text-xs text-muted-foreground"><CalendarDays aria-hidden="true" className="size-3.5 text-brand" /> {formatDate(booking.date)}</p>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="flex items-start gap-2"><MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-brand" /><div><p className="font-semibold text-foreground">Boarding · {booking.boarding.time}</p><p className="mt-0.5 leading-5 text-muted-foreground">{booking.boarding.name}<br />{booking.boarding.address}</p></div></div>
                  <div className="flex items-start gap-2"><MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 rotate-180 text-brand-orange" /><div><p className="font-semibold text-foreground">Dropping · {booking.dropping.time}</p><p className="mt-0.5 leading-5 text-muted-foreground">{booking.dropping.name}<br />{booking.dropping.address}</p></div></div>
                </div>
                <div className="flex items-start justify-between gap-3 border-t border-border pt-4 text-xs">
                  <span className="text-muted-foreground">Seats selected</span>
                  <span className="text-right font-semibold text-foreground">{booking.seatIds.join(", ")}</span>
                </div>
                <div className="border-t border-border pt-4">
                  <h3 className="mb-3 text-xs font-bold text-foreground">Fare breakdown</h3>
                  <dl className="space-y-2.5">
                    <SummaryRow label={`Base fare (${booking.seatIds.length} ${booking.seatIds.length === 1 ? "seat" : "seats"})`} value={`₹${fare.baseFare.toLocaleString("en-IN")}`} />
                    <SummaryRow label="GST (5%)" value={`₹${fare.gst.toLocaleString("en-IN")}`} />
                    <SummaryRow label="Convenience fee" value={`₹${fare.convenienceFee.toLocaleString("en-IN")}`} />
                    <div className="mt-3 flex items-center justify-between border-t border-dashed border-border pt-3"><dt className="text-sm font-bold text-foreground">Total payable</dt><dd className="flex items-center text-xl font-extrabold tracking-tight text-brand"><IndianRupee aria-hidden="true" className="size-4" />{fare.total.toLocaleString("en-IN")}</dd></div>
                  </dl>
                </div>
                <Button className="h-12 w-full rounded-xl text-sm font-bold" disabled={loading} type="submit">
                  {loading ? <><LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> Preparing your ticket…</> : <>Proceed to Pay <ArrowRight aria-hidden="true" className="size-4" /></>}
                </Button>
                <p className="flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground"><LockKeyhole aria-hidden="true" className="size-3" /> Demo checkout · No payment will be charged</p>
              </CardContent>
            </Card>
          </aside>
        </form>
      </div>
    </main>
  );
}
