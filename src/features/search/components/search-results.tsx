"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDownUp,
  ArrowLeft,
  ArrowRight,
  BusFront,
  BedDouble,
  BatteryCharging,
  CalendarDays,
  CircleCheck,
  Filter,
  Droplets,
  Heart,
  IndianRupee,
  MapPin,
  Star,
  Snowflake,
  Wifi,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cities } from "@/features/search/data";
import { mockBuses } from "@/features/search/mock-buses";
import type { BusResult, DepartureSlot, SortOption } from "@/features/search/types";
import { createDeckSeats, getMockSeatState } from "@/features/search/mock-seat-data";
import type { DeckName, Seat, SeatState } from "@/features/search/mock-seat-data";
import { getJourneyPoints } from "@/features/search/mock-points";
import type { JourneyPoint } from "@/features/search/mock-points";
import { cn } from "@/lib/utils";

type SearchQuery = { from: string; to: string; date: string };
type TypeFilter = "AC" | "Non-AC" | "Sleeper" | "Seater";

const typeFilters: TypeFilter[] = ["AC", "Non-AC", "Sleeper", "Seater"];
const departureFilters: { value: DepartureSlot; label: string; hours: string }[] = [
  { value: "early", label: "Early morning", hours: "12 AM – 6 AM" },
  { value: "morning", label: "Morning", hours: "6 AM – 12 PM" },
  { value: "afternoon", label: "Afternoon", hours: "12 PM – 6 PM" },
  { value: "evening", label: "Evening", hours: "6 PM – 12 AM" },
];
const priceFloor = 200;
const priceCeiling = 2500;

function tomorrowDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, "0")}-${String(tomorrow.getDate()).padStart(2, "0")}`;
}

function formatDate(date: string) {
  if (!date) return "Select travel date";
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function StickyModifySearch({ initialSearch }: { initialSearch: SearchQuery }) {
  const router = useRouter();
  const [from, setFrom] = useState(initialSearch.from || "Jaipur");
  const [to, setTo] = useState(initialSearch.to || "Udaipur");
  const [date, setDate] = useState(initialSearch.date || tomorrowDate());
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (from === to) {
      setError("Choose two different cities.");
      return;
    }
    setError("");
    router.push(`/search?${new URLSearchParams({ from, to, date }).toString()}`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-white/95 shadow-[0_5px_24px_-18px_rgba(32,33,36,0.3)] backdrop-blur-xl" id="modify-search">
      <div className="mx-auto max-w-7xl px-page py-3 sm:py-3.5">
        <div className="mb-2 flex items-center justify-between gap-3 sm:mb-3">
          <Link className="inline-flex items-center gap-2 text-sm font-extrabold tracking-tight text-foreground sm:text-base" href="/">
            <span className="bg-brand-gradient grid size-8 place-items-center rounded-lg text-white shadow-sm">
              <BusFront aria-hidden="true" className="size-4" />
            </span>
            Raj <span className="-ml-2 text-brand">Bus</span>
          </Link>
          <Link className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-brand sm:text-sm" href="/">
            <ArrowLeft aria-hidden="true" className="size-3.5" /> Back to home
          </Link>
        </div>
        <form aria-label="Modify bus search" className="grid grid-cols-2 gap-2 md:grid-cols-[1fr_auto_1fr_1fr_auto] md:items-end" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <label className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground sm:text-xs" htmlFor="modify-from">
              <MapPin aria-hidden="true" className="size-3 text-brand" /> From
            </label>
            <select className="h-11 w-full appearance-none rounded-lg border border-input bg-white px-2.5 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm" id="modify-from" onChange={(event) => setFrom(event.target.value)} value={from}>
              {cities.map((city) => <option key={city.code} value={city.name}>{city.name}</option>)}
            </select>
          </div>
          <button aria-label="Swap departure and destination" className="hidden size-11 place-items-center self-end rounded-lg border border-border text-brand transition-colors hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:grid" onClick={() => { setFrom(to); setTo(from); }} type="button">
            <ArrowDownUp aria-hidden="true" className="size-4" />
          </button>
          <div className="space-y-1">
            <label className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground sm:text-xs" htmlFor="modify-to">
              <MapPin aria-hidden="true" className="size-3 text-brand" /> To
            </label>
            <select className="h-11 w-full appearance-none rounded-lg border border-input bg-white px-2.5 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm" id="modify-to" onChange={(event) => setTo(event.target.value)} value={to}>
              {cities.map((city) => <option key={city.code} value={city.name}>{city.name}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground sm:text-xs" htmlFor="modify-date">
              <CalendarDays aria-hidden="true" className="size-3 text-brand" /> Travel date
            </label>
            <Input className="h-11 rounded-lg border-input px-2.5 text-xs font-semibold sm:text-sm" id="modify-date" min={tomorrowDate()} onChange={(event) => setDate(event.target.value)} required type="date" value={date} />
          </div>
          <Button className="col-span-2 h-11 rounded-lg px-5 text-xs font-bold md:col-span-1 md:text-sm" type="submit">
            Modify search <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
        </form>
        {error ? <p className="mt-2 text-xs font-medium text-destructive" role="alert">{error}</p> : null}
      </div>
    </header>
  );
}

type FilterPanelProps = {
  idPrefix: string;
  selectedTypes: TypeFilter[];
  onTypeChange: (value: TypeFilter, checked: boolean) => void;
  selectedTimes: DepartureSlot[];
  onTimeChange: (value: DepartureSlot, checked: boolean) => void;
  priceLimit: number;
  onPriceChange: (value: number) => void;
  minimumRating: number | null;
  onRatingChange: (value: number | null) => void;
  onClear: () => void;
};

function FilterPanel({
  idPrefix,
  selectedTypes,
  onTypeChange,
  selectedTimes,
  onTimeChange,
  priceLimit,
  onPriceChange,
  minimumRating,
  onRatingChange,
  onClear,
}: FilterPanelProps) {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-card sm:p-5">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-2 font-bold text-foreground">
          <Filter aria-hidden="true" className="size-4 text-brand" /> Filters
        </div>
        <button className="min-h-11 rounded-md px-2 text-xs font-semibold text-brand transition-colors hover:bg-brand-soft hover:text-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={onClear} type="button">Clear all</button>
      </div>

      <fieldset className="border-b border-border py-4">
        <legend className="mb-3 text-sm font-bold text-foreground">Bus type</legend>
        <div className="grid grid-cols-2 gap-x-2 gap-y-3">
          {typeFilters.map((type) => {
            const id = `${idPrefix}-type-${type.toLowerCase().replace(/[^a-z]+/g, "-")}`;
            return (
              <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-secondary-foreground" htmlFor={id} key={type}>
                <input checked={selectedTypes.includes(type)} className="size-4 accent-brand" id={id} onChange={(event) => onTypeChange(type, event.target.checked)} type="checkbox" />
                {type}
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="border-b border-border py-4">
        <legend className="mb-3 text-sm font-bold text-foreground">Departure time</legend>
        <div className="space-y-3">
          {departureFilters.map((slot) => {
            const id = `${idPrefix}-time-${slot.value}`;
            return (
              <label className="flex min-h-11 cursor-pointer items-center justify-between gap-2 text-sm" htmlFor={id} key={slot.value}>
                <span className="flex items-center gap-2 text-secondary-foreground">
                  <input checked={selectedTimes.includes(slot.value)} className="size-4 accent-brand" id={id} onChange={(event) => onTimeChange(slot.value, event.target.checked)} type="checkbox" />
                  {slot.label}
                </span>
                <span className="text-[10px] text-muted-foreground">{slot.hours}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="border-b border-border py-4">
        <legend className="mb-3 flex w-full items-center justify-between text-sm font-bold text-foreground">
          Price range <span className="text-xs font-semibold text-brand">Up to ₹{priceLimit.toLocaleString("en-IN")}</span>
        </legend>
        <input aria-label="Maximum ticket price" className="h-11 w-full accent-brand" max={priceCeiling} min={priceFloor} onChange={(event) => onPriceChange(Number(event.target.value))} step="50" type="range" value={priceLimit} />
        <div className="mt-1 flex justify-between text-[10px] text-muted-foreground"><span>₹{priceFloor}</span><span>₹{priceCeiling}+</span></div>
      </fieldset>

      <fieldset className="pt-4">
        <legend className="mb-3 text-sm font-bold text-foreground">Minimum rating</legend>
        <div className="flex flex-wrap gap-2">
          {[3, 4, 4.5].map((rating) => {
            const id = `${idPrefix}-rating-${String(rating).replace(".", "-")}`;
            return (
              <label className={cn("inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring", minimumRating === rating ? "border-brand bg-brand-soft text-brand" : "border-border bg-white text-secondary-foreground hover:border-brand/30")} htmlFor={id} key={rating}>
                <input checked={minimumRating === rating} className="sr-only" id={id} name={`${idPrefix}-rating`} onChange={() => onRatingChange(rating)} type="radio" />
                <Star aria-hidden="true" className="size-3.5 fill-amber-400 text-amber-400" /> {rating}+
              </label>
            );
          })}
          {minimumRating !== null ? <button aria-label="Clear rating filter" className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted" onClick={() => onRatingChange(null)} type="button"><X aria-hidden="true" className="size-4" /></button> : null}
        </div>
      </fieldset>
    </div>
  );
}

function departureMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function matchesDepartureSlot(time: string, slot: DepartureSlot) {
  const minutes = departureMinutes(time);
  if (slot === "early") return minutes < 360;
  if (slot === "morning") return minutes >= 360 && minutes < 720;
  if (slot === "afternoon") return minutes >= 720 && minutes < 1080;
  return minutes >= 1080;
}

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder ? `${hours}h ${remainder}m` : `${hours}h`;
}

function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour = hours % 12 || 12;
  return `${hour}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

function BusCard({ bus, expanded, onViewSeats }: { bus: BusResult; expanded: boolean; onViewSeats: () => void }) {
  const isLowOnSeats = bus.seatsLeft <= 6;

  return (
    <Card className="group rounded-2xl border-border/80 bg-white p-4 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/80 pb-4">
        <div className="flex min-w-0 items-start gap-3">
          <span className="bg-brand-gradient grid size-10 shrink-0 place-items-center rounded-xl text-white shadow-sm">
            <BusFront aria-hidden="true" className="size-[1.15rem]" />
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold tracking-tight text-foreground sm:text-base">{bus.name}</h3>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">{bus.operator}</p>
            <Badge variant="secondary" className="mt-2 rounded-md bg-muted px-2 py-0.5 text-[10px] font-semibold">{bus.type}</Badge>
          </div>
        </div>
        <Badge variant="outline" className="gap-1 rounded-md border-amber-200 bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">
          <Star aria-hidden="true" className="size-3.5 fill-amber-500 text-amber-500" /> {bus.rating.toFixed(1)}
        </Badge>
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 py-4 sm:gap-5 sm:py-5">
        <div>
          <p className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">{formatTime(bus.departure)}</p>
          <p className="mt-1 text-xs font-medium text-muted-foreground">{bus.from}</p>
        </div>
        <div className="flex min-w-[5.5rem] flex-col items-center text-center">
          <span className="text-[10px] font-medium text-muted-foreground">{formatDuration(bus.durationMinutes)}</span>
          <span aria-hidden="true" className="relative my-1.5 flex w-full items-center justify-center">
            <span className="w-full border-t border-dashed border-border" />
            <BusFront className="absolute size-4 bg-white px-0.5 text-brand" />
          </span>
          <span className="text-[10px] font-medium text-muted-foreground">Direct</span>
        </div>
        <div className="text-right">
          <p className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">{formatTime(bus.arrival)}</p>
          <p className="mt-1 text-xs font-medium text-muted-foreground">{bus.to}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-3 border-t border-border/80 pt-4">
        <div className={cn("inline-flex items-center gap-1 text-xs font-semibold", isLowOnSeats ? "text-orange-700" : "text-muted-foreground")}>
          <span className={cn("size-1.5 rounded-full", isLowOnSeats ? "bg-orange-500" : "bg-success")} />
          {bus.seatsLeft} seats left
        </div>
        <div className="ml-auto text-right">
          <p className="text-[10px] text-muted-foreground">Starting from</p>
          <p className="mt-0.5 flex items-center justify-end text-xl font-extrabold tracking-tight text-foreground">
            <IndianRupee aria-hidden="true" className="size-4" />{bus.price}
          </p>
        </div>
        <Button aria-controls={`seat-panel-${bus.id}`} aria-expanded={expanded} className="h-11 w-full rounded-xl px-4 text-xs font-bold sm:w-auto sm:min-w-32" onClick={onViewSeats} type="button">
          {expanded ? "Hide Seats" : "View Seats"} {expanded ? <X aria-hidden="true" className="size-4" /> : <ArrowRight aria-hidden="true" className="size-4" />}
        </Button>
      </div>
    </Card>
  );
}

type BookingSelection = {
  busId: string;
  seatIds: string[];
  boardingPointId: string;
  droppingPointId: string;
};

type DetailTab = "seats" | "points" | "amenities" | "info";

const amenityItems = [
  { icon: Wifi, label: "On-board Wi-Fi" },
  { icon: BatteryCharging, label: "Charging point" },
  { icon: BedDouble, label: "Blanket & pillow" },
  { icon: Droplets, label: "Water bottle" },
  { icon: MapPin, label: "Live trip updates" },
  { icon: Snowflake, label: "Air conditioning" },
];

function SeatLegend() {
  const items: { state: SeatState | "selected"; label: string }[] = [
    { state: "available", label: "Available" },
    { state: "selected", label: "Selected" },
    { state: "booked", label: "Booked" },
    { state: "ladies", label: "Ladies only" },
  ];

  return (
    <div aria-label="Seat legend" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground" role="list">
      {items.map(({ state, label }) => (
        <span className="inline-flex items-center gap-1.5" key={state} role="listitem">
          <span className={cn(
            "size-3.5 rounded-[4px] border",
            state === "available" && "border-border bg-white",
            state === "selected" && "border-brand bg-brand",
            state === "booked" && "border-gray-300 bg-gray-200",
            state === "ladies" && "border-pink-300 bg-pink-100",
          )} />
          {label}
        </span>
      ))}
    </div>
  );
}

function SeatButton({
  bus,
  seat,
  selected,
  onSelect,
}: {
  bus: BusResult;
  seat: Seat;
  selected: boolean;
  onSelect: (seat: Seat) => void;
}) {
  const state = getMockSeatState(bus.id, seat.id);
  const stateLabel = selected ? "selected" : state === "ladies" ? "ladies-only" : state;
  const className = selected
    ? "border-transparent bg-brand-gradient text-white shadow-sm"
    : state === "booked"
      ? "cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400"
      : state === "ladies"
        ? "border-pink-300 bg-pink-50 text-pink-700 hover:bg-pink-100"
        : "border-border bg-white text-secondary-foreground hover:border-brand hover:bg-brand-soft hover:text-brand";

  return (
    <button
      aria-label={`${seat.label}, ${stateLabel}, ₹${bus.price}`}
      aria-pressed={selected}
      className={cn(
        "flex h-12 min-w-12 flex-col items-center justify-center rounded-lg border text-[10px] font-bold leading-tight transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 sm:h-14 sm:min-w-14",
        className,
      )}
      disabled={state === "booked"}
      onClick={() => onSelect(seat)}
      title={`${seat.label} · ₹${bus.price} · ${stateLabel}`}
      type="button"
    >
      {state === "ladies" && !selected ? <Heart aria-hidden="true" className="mb-0.5 size-3 text-pink-500" /> : null}
      {seat.label}
    </button>
  );
}

function SeatDeck({
  bus,
  deck,
  selectedSeatIds,
  sleeper,
  onSelect,
}: {
  bus: BusResult;
  deck: DeckName;
  selectedSeatIds: string[];
  sleeper: boolean;
  onSelect: (seat: Seat) => void;
}) {
  const seats = createDeckSeats(deck, sleeper);
  const rows = Array.from({ length: sleeper ? 5 : 5 }, (_, row) => seats.slice(row * (sleeper ? 3 : 4), (row + 1) * (sleeper ? 3 : 4)));

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-border bg-[#fafbfc] p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between rounded-lg bg-white px-3 py-2 text-[10px] font-semibold text-muted-foreground shadow-xs">
        <span>{deck === "lower" ? "Front of bus" : "Rear of upper deck"}</span>
        <span className="rounded-full border border-border px-2 py-1">{sleeper ? "Sleeper berths" : "Seat layout"}</span>
      </div>
      {sleeper ? (
        <div className="mx-auto grid w-fit grid-cols-[repeat(2,minmax(3rem,1fr))_1.5rem_minmax(3rem,1fr)] items-center gap-x-2 gap-y-2.5 sm:gap-x-3">
          {rows.map((row, rowIndex) => (
            <div className="contents" key={`${deck}-row-${rowIndex}`}>
              {row.slice(0, 2).map((seat) => (
                <SeatButton bus={bus} key={seat.id} onSelect={onSelect} seat={seat} selected={selectedSeatIds.includes(seat.id)} />
              ))}
              <span aria-hidden="true" className="flex h-12 items-center justify-center text-[9px] text-muted-foreground/60 sm:h-14">{rowIndex === 0 ? "aisle" : ""}</span>
              {row[2] ? <SeatButton bus={bus} key={row[2].id} onSelect={onSelect} seat={row[2]} selected={selectedSeatIds.includes(row[2].id)} /> : null}
            </div>
          ))}
        </div>
      ) : (
        <div className="mx-auto grid w-fit grid-cols-[repeat(2,minmax(2.75rem,1fr))_1.35rem_repeat(2,minmax(2.75rem,1fr))] items-center gap-x-1.5 gap-y-2.5 sm:gap-x-2">
          {rows.map((row, rowIndex) => (
            <div className="contents" key={`${deck}-row-${rowIndex}`}>
              {row.slice(0, 2).map((seat) => <SeatButton bus={bus} key={seat.id} onSelect={onSelect} seat={seat} selected={selectedSeatIds.includes(seat.id)} />)}
              <span aria-hidden="true" className="flex h-12 items-center justify-center text-[9px] text-muted-foreground/60 sm:h-14">{rowIndex === 0 ? "aisle" : ""}</span>
              {row.slice(2, 4).map((seat) => <SeatButton bus={bus} key={seat.id} onSelect={onSelect} seat={seat} selected={selectedSeatIds.includes(seat.id)} />)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function PointChoice({
  point,
  group,
  checked,
  onChange,
}: {
  point: JourneyPoint;
  group: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className={cn("flex cursor-pointer gap-3 rounded-xl border p-3.5 transition-colors", checked ? "border-brand/45 bg-brand-soft/70" : "border-border bg-white hover:border-brand/25")}>
      <input aria-label={`Select ${point.name} at ${point.time}`} checked={checked} className="mt-1 size-4 shrink-0 accent-brand" name={group} onChange={onChange} type="radio" />
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-3">
          <span className="truncate text-sm font-bold text-foreground">{point.name}</span>
          <span className="shrink-0 text-xs font-bold text-brand">{point.time}</span>
        </span>
        <span className="mt-1 block text-xs text-muted-foreground">{point.address}</span>
      </span>
    </label>
  );
}

function BookingPanel({
  bus,
  selection,
  onSelectionChange,
  onClose,
  onContinue,
}: {
  bus: BusResult;
  selection: BookingSelection;
  onSelectionChange: (selection: BookingSelection) => void;
  onClose: () => void;
  onContinue: () => void;
}) {
  const [activeTab, setActiveTab] = useState<DetailTab>("seats");
  const [activeDeck, setActiveDeck] = useState<DeckName>("lower");
  const [seatError, setSeatError] = useState("");
  const sleeper = bus.type.endsWith("Sleeper");
  const points = getJourneyPoints(bus.from, bus.to);
  const selectedBoarding = points.boarding.find((point) => point.id === selection.boardingPointId);
  const selectedDropping = points.dropping.find((point) => point.id === selection.droppingPointId);
  const total = selection.seatIds.length * bus.price;
  const canContinue = selection.seatIds.length > 0 && Boolean(selectedBoarding) && Boolean(selectedDropping);
  const tabs: { id: DetailTab; label: string }[] = [
    { id: "seats", label: "Seats" },
    { id: "points", label: "Boarding & Dropping" },
    { id: "amenities", label: "Amenities" },
    { id: "info", label: "Bus Info" },
  ];

  function toggleSeat(seat: Seat) {
    const isSelected = selection.seatIds.includes(seat.id);
    if (isSelected) {
      setSeatError("");
      onSelectionChange({ ...selection, seatIds: selection.seatIds.filter((id) => id !== seat.id) });
      return;
    }
    if (getMockSeatState(bus.id, seat.id) === "booked") return;
    if (selection.seatIds.length >= 6) {
      setSeatError("You can select up to 6 seats per booking.");
      return;
    }
    setSeatError("");
    onSelectionChange({ ...selection, seatIds: [...selection.seatIds, seat.id] });
  }

  function updateBoarding(id: string) {
    onSelectionChange({ ...selection, boardingPointId: id });
  }

  function updateDropping(id: string) {
    onSelectionChange({ ...selection, droppingPointId: id });
  }

  const allSeats = createDeckSeats(activeDeck, sleeper);
  const lowerDeckLabel = sleeper ? "Lower berths" : "Lower deck";
  const upperDeckLabel = sleeper ? "Upper berths" : "Upper deck";

  return (
    <section aria-label={`Choose seats and trip details for ${bus.name}`} className="animate-fade-up rounded-2xl border border-brand/15 bg-white shadow-[0_16px_44px_-28px_rgba(32,33,36,0.32)]" id={`seat-panel-${bus.id}`}>
      <div className="flex items-center justify-between gap-3 border-b border-border bg-white px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="bg-brand-gradient grid size-8 shrink-0 place-items-center rounded-lg text-white"><BusFront aria-hidden="true" className="size-4" /></span>
          <div className="min-w-0"><p className="truncate text-sm font-bold text-foreground">{bus.name}</p><p className="text-[10px] text-muted-foreground">{bus.type} · {bus.from} to {bus.to}</p></div>
        </div>
        <button aria-label="Close seat selection" className="grid size-11 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={onClose} type="button"><X aria-hidden="true" className="size-4" /></button>
      </div>

      <div aria-label="Bus booking details" className="grid grid-cols-2 border-b border-border sm:grid-cols-4" role="tablist">
        {tabs.map((tab) => (
          <button
            aria-controls={`booking-tab-${bus.id}`}
            aria-selected={activeTab === tab.id}
            className={cn("min-h-11 border-b-2 px-2 py-2 text-[11px] font-semibold transition-colors sm:text-xs", activeTab === tab.id ? "border-brand text-brand" : "border-transparent text-muted-foreground hover:bg-muted/60 hover:text-foreground")}
            id={`booking-tab-button-${bus.id}-${tab.id}`}
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            role="tab"
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div aria-labelledby={`booking-tab-button-${bus.id}-${activeTab}`} className="min-h-72 px-4 py-4 sm:px-5 sm:py-5" id={`booking-tab-${bus.id}`} role="tabpanel">
        {activeTab === "seats" ? (
          <div>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div><h4 className="text-sm font-bold text-foreground">Choose your seats</h4><p className="mt-1 text-xs text-muted-foreground">Pick up to 6 seats. Fares are ₹{bus.price} per seat.</p></div>
              <div aria-label="Choose deck" className="inline-flex w-fit rounded-lg bg-muted p-1" role="group">
                {(["lower", "upper"] as const).map((deck) => (
                  <button aria-pressed={activeDeck === deck} className={cn("rounded-md px-3 py-2 text-[11px] font-semibold transition-colors", activeDeck === deck ? "bg-white text-brand shadow-xs" : "text-muted-foreground hover:text-foreground")} key={deck} onClick={() => setActiveDeck(deck)} type="button">{deck === "lower" ? lowerDeckLabel : upperDeckLabel}</button>
                ))}
              </div>
            </div>
            <div className="mb-4 flex justify-center"><SeatLegend /></div>
            <SeatDeck bus={bus} deck={activeDeck} onSelect={toggleSeat} selectedSeatIds={selection.seatIds} sleeper={sleeper} />
            {seatError ? <p className="mt-3 text-center text-xs font-semibold text-destructive" role="alert">{seatError}</p> : null}
            <p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground"><span className="inline-block size-2 rounded-full bg-brand" /> {allSeats.length} {sleeper ? "berths" : "seats"} on this deck · Tap a seat to select</p>
          </div>
        ) : null}

        {activeTab === "points" ? (
          <div className="grid gap-6 md:grid-cols-2">
            <fieldset className="space-y-2.5">
              <legend className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground"><MapPin aria-hidden="true" className="size-4 text-brand" /> Boarding point</legend>
              {points.boarding.map((point) => <PointChoice checked={selection.boardingPointId === point.id} group={`boarding-${bus.id}`} key={point.id} onChange={() => updateBoarding(point.id)} point={point} />)}
            </fieldset>
            <fieldset className="space-y-2.5">
              <legend className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground"><MapPin aria-hidden="true" className="size-4 rotate-180 text-brand-orange" /> Dropping point</legend>
              {points.dropping.map((point) => <PointChoice checked={selection.droppingPointId === point.id} group={`dropping-${bus.id}`} key={point.id} onChange={() => updateDropping(point.id)} point={point} />)}
            </fieldset>
            {!points.boarding.length || !points.dropping.length ? <p className="text-sm text-muted-foreground">Point details are not available for this route yet.</p> : null}
          </div>
        ) : null}

        {activeTab === "amenities" ? (
          <div>
            <div className="mb-4"><h4 className="text-sm font-bold text-foreground">On-board amenities</h4><p className="mt-1 text-xs text-muted-foreground">A few comforts for the miles ahead.</p></div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {amenityItems.filter((item) => item.label !== "Air conditioning" || bus.type.startsWith("AC ")).map(({ icon: Icon, label }) => (
                <div className="flex items-center gap-3 rounded-xl border border-border bg-[#fafbfc] px-3.5 py-3" key={label}>
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand"><Icon aria-hidden="true" className="size-4" /></span>
                  <span className="text-xs font-semibold text-secondary-foreground">{label}</span>
                  <CircleCheck aria-hidden="true" className="ml-auto size-4 text-success" />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === "info" ? (
          <div className="grid gap-5 md:grid-cols-[1fr_1.2fr]">
            <div>
              <h4 className="text-sm font-bold text-foreground">About this bus</h4>
              <dl className="mt-3 divide-y divide-border rounded-xl border border-border bg-[#fafbfc] px-3.5">
                <div className="flex justify-between gap-3 py-3 text-xs"><dt className="text-muted-foreground">Operator</dt><dd className="font-semibold text-foreground">{bus.operator}</dd></div>
                <div className="flex justify-between gap-3 py-3 text-xs"><dt className="text-muted-foreground">Coach type</dt><dd className="font-semibold text-foreground">{bus.type}</dd></div>
                <div className="flex justify-between gap-3 py-3 text-xs"><dt className="text-muted-foreground">Passenger rating</dt><dd className="inline-flex items-center gap-1 font-semibold text-foreground"><Star aria-hidden="true" className="size-3 fill-amber-400 text-amber-400" /> {bus.rating.toFixed(1)} / 5</dd></div>
              </dl>
            </div>
            <div>
              <h4 className="text-sm font-bold text-foreground">Cancellation policy</h4>
              <div className="mt-3 rounded-xl border border-border bg-[#fafbfc] p-4">
                <div className="relative space-y-4 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:border-l before:border-dashed before:border-border">
                  <div className="relative flex gap-3"><span className="mt-1 size-2.5 shrink-0 rounded-full border-2 border-success bg-white" /><p className="text-xs leading-5 text-secondary-foreground"><strong className="font-semibold text-foreground">More than 24 hours before departure</strong><br />Most of your fare is refundable, less applicable fees.</p></div>
                  <div className="relative flex gap-3"><span className="mt-1 size-2.5 shrink-0 rounded-full border-2 border-warning bg-white" /><p className="text-xs leading-5 text-secondary-foreground"><strong className="font-semibold text-foreground">6–24 hours before departure</strong><br />A partial cancellation fee may apply.</p></div>
                  <div className="relative flex gap-3"><span className="mt-1 size-2.5 shrink-0 rounded-full border-2 border-destructive bg-white" /><p className="text-xs leading-5 text-secondary-foreground"><strong className="font-semibold text-foreground">Less than 6 hours before departure</strong><br />Tickets may not be eligible for a refund.</p></div>
                </div>
                <p className="mt-3 border-t border-border pt-3 text-[10px] text-muted-foreground">Demo policy shown for illustration. Operator terms may vary.</p>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <div className="sticky bottom-0 z-20 border-t border-border bg-white/95 px-4 py-3 shadow-[0_-8px_24px_-20px_rgba(32,33,36,0.35)] backdrop-blur-md sm:px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 sm:flex sm:items-center sm:gap-6">
            <div className="min-w-0"><p className="text-[10px] font-medium text-muted-foreground">Selected seats</p><p className="mt-0.5 truncate text-xs font-bold text-foreground">{selection.seatIds.length ? selection.seatIds.join(", ") : "None yet"}</p></div>
            <div className="min-w-0"><p className="text-[10px] font-medium text-muted-foreground">Boarding point</p><p className="mt-0.5 truncate text-xs font-bold text-foreground">{selectedBoarding?.name ?? "Choose a point"}</p></div>
            <div className="min-w-0"><p className="text-[10px] font-medium text-muted-foreground">Dropping point</p><p className="mt-0.5 truncate text-xs font-bold text-foreground">{selectedDropping?.name ?? "Choose a point"}</p></div>
            <div className="min-w-0"><p className="text-[10px] font-medium text-muted-foreground">Total fare</p><p className="mt-0.5 flex items-center text-sm font-extrabold text-foreground"><IndianRupee aria-hidden="true" className="size-3.5" />{total.toLocaleString("en-IN")}</p></div>
          </div>
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <Button className="h-11 w-full rounded-xl px-5 text-xs font-bold sm:w-auto" disabled={!canContinue} onClick={onContinue} type="button">
              Continue <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SearchResults({
  initialSearch,
  initialSelection,
}: {
  initialSearch: SearchQuery;
  initialSelection: Omit<BookingSelection, "busId"> & { busId: string };
}) {
  const router = useRouter();
  const [selectedTypes, setSelectedTypes] = useState<TypeFilter[]>([]);
  const [selectedTimes, setSelectedTimes] = useState<DepartureSlot[]>([]);
  const [priceLimit, setPriceLimit] = useState(priceCeiling);
  const [minimumRating, setMinimumRating] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("price");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const filterTriggerRef = useRef<HTMLButtonElement>(null);
  const filterDrawerRef = useRef<HTMLElement>(null);
  const [openBusId, setOpenBusId] = useState<string | null>(initialSelection.busId || null);
  const [selection, setSelection] = useState<BookingSelection>(() => ({
    busId: initialSelection.busId,
    seatIds: initialSelection.seatIds,
    boardingPointId: initialSelection.boardingPointId,
    droppingPointId: initialSelection.droppingPointId,
  }));

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    filterDrawerRef.current?.focus();
    return () => previousFocus?.focus();
  }, [mobileFiltersOpen]);

  const routeBuses = useMemo(
    () => mockBuses.filter((bus) =>
      bus.from.toLocaleLowerCase() === initialSearch.from.toLocaleLowerCase() &&
      bus.to.toLocaleLowerCase() === initialSearch.to.toLocaleLowerCase(),
    ),
    [initialSearch.from, initialSearch.to],
  );

  const filteredBuses = useMemo(() => {
    const acTypes = selectedTypes.filter((type) => type === "AC" || type === "Non-AC");
    const layoutTypes = selectedTypes.filter((type) => type === "Sleeper" || type === "Seater");
    const result = routeBuses.filter((bus) => {
      const isAC = bus.type.startsWith("AC ");
      const isSleeper = bus.type.endsWith("Sleeper");
      const matchesType = (!acTypes.length || acTypes.some((type) => type === "AC" ? isAC : !isAC)) &&
        (!layoutTypes.length || layoutTypes.some((type) => type === "Sleeper" ? isSleeper : !isSleeper));
      const matchesTime = !selectedTimes.length || selectedTimes.some((slot) => matchesDepartureSlot(bus.departure, slot));
      return matchesType && matchesTime && bus.price <= priceLimit && (minimumRating === null || bus.rating >= minimumRating);
    });

    return result.sort((a, b) => {
      if (sortBy === "price") return a.price - b.price;
      if (sortBy === "departure") return departureMinutes(a.departure) - departureMinutes(b.departure);
      if (sortBy === "rating") return b.rating - a.rating;
      return a.durationMinutes - b.durationMinutes;
    });
  }, [minimumRating, priceLimit, routeBuses, selectedTimes, selectedTypes, sortBy]);

  function toggleType(value: TypeFilter, checked: boolean) {
    setSelectedTypes((current) => checked ? [...current, value] : current.filter((type) => type !== value));
  }

  function toggleTime(value: DepartureSlot, checked: boolean) {
    setSelectedTimes((current) => checked ? [...current, value] : current.filter((time) => time !== value));
  }

  function clearFilters() {
    setSelectedTypes([]);
    setSelectedTimes([]);
    setPriceLimit(priceCeiling);
    setMinimumRating(null);
    setSortBy("price");
  }

  const filterProps: Omit<FilterPanelProps, "idPrefix"> = {
    selectedTypes,
    onTypeChange: toggleType,
    selectedTimes,
    onTimeChange: toggleTime,
    priceLimit,
    onPriceChange: setPriceLimit,
    minimumRating,
    onRatingChange: setMinimumRating,
    onClear: clearFilters,
  };

  function persistSelection(next: BookingSelection, step?: string) {
    setSelection(next);
    const params = new URLSearchParams({ from: initialSearch.from, to: initialSearch.to, date: initialSearch.date });
    if (next.busId) params.set("busId", next.busId);
    if (next.seatIds.length) params.set("seats", next.seatIds.join(","));
    if (next.boardingPointId) params.set("boarding", next.boardingPointId);
    if (next.droppingPointId) params.set("dropping", next.droppingPointId);
    if (step) params.set("step", step);
    router.replace(`/search?${params.toString()}`, { scroll: false });
  }

  function toggleSeatPanel(busId: string) {
    if (openBusId === busId) {
      setOpenBusId(null);
      return;
    }
    setOpenBusId(busId);
    if (selection.busId !== busId) {
      persistSelection({ busId, seatIds: [], boardingPointId: "", droppingPointId: "" });
    }
  }

  function continueToBooking() {
    const params = new URLSearchParams({
      from: initialSearch.from,
      to: initialSearch.to,
      date: initialSearch.date,
      busId: selection.busId,
      seats: selection.seatIds.join(","),
      boarding: selection.boardingPointId,
      dropping: selection.droppingPointId,
    });
    router.push(`/booking?${params.toString()}`);
  }

  return (
    <div className="animate-fade-in min-h-screen bg-[#f7f8fa]">
      <StickyModifySearch initialSearch={initialSearch} />
      <main className="mx-auto max-w-7xl px-page pb-12 pt-6 sm:pb-16 sm:pt-9">
        <div className="mb-5 flex flex-col gap-4 sm:mb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <Link className="transition-colors hover:text-brand" href="/">Raj Bus</Link>
              <span aria-hidden="true">/</span> Search results
            </p>
            <h1 className="text-2xl font-extrabold tracking-[-0.045em] text-foreground sm:text-3xl">
              Buses from {initialSearch.from || "your city"} to {initialSearch.to || "your destination"}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
              <CalendarDays aria-hidden="true" className="size-4 text-brand" /> {formatDate(initialSearch.date)}
              <span aria-hidden="true" className="mx-1">·</span>
              {routeBuses.length} buses found
            </p>
          </div>
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <Button aria-controls="mobile-filter-drawer" aria-expanded={mobileFiltersOpen} aria-haspopup="dialog" className="h-11 gap-2 rounded-xl border-border bg-white text-xs font-semibold lg:hidden" onClick={() => setMobileFiltersOpen((open) => !open)} ref={filterTriggerRef} type="button" variant="outline">
              <Filter aria-hidden="true" className="size-4 text-brand" /> Filters
              {(selectedTypes.length + selectedTimes.length + (minimumRating !== null ? 1 : 0)) > 0 ? <Badge className="size-5 rounded-full p-0 text-[10px]">{selectedTypes.length + selectedTimes.length + (minimumRating !== null ? 1 : 0)}</Badge> : null}
            </Button>
            <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground" htmlFor="sort-results">
              Sort by
            <select className="h-11 rounded-xl border border-input bg-white px-3 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm" id="sort-results" onChange={(event) => setSortBy(event.target.value as SortOption)} value={sortBy}>
                <option value="price">Lowest price</option>
                <option value="departure">Departure</option>
                <option value="rating">Highest rated</option>
                <option value="duration">Shortest duration</option>
              </select>
            </label>
          </div>
        </div>

        {mobileFiltersOpen ? (
          <div className="fixed inset-0 z-[70] flex items-end bg-black/40 lg:hidden" onClick={() => setMobileFiltersOpen(false)}>
            <section
              aria-labelledby="mobile-filter-title"
              aria-modal="true"
              className="animate-fade-up flex max-h-[88dvh] w-full flex-col rounded-t-3xl bg-[#f7f8fa] shadow-[0_-18px_48px_-24px_rgba(20,24,34,0.4)]"
              id="mobile-filter-drawer"
              onClick={(event) => event.stopPropagation()}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setMobileFiltersOpen(false);
                  return;
                }
                if (event.key !== "Tab" || !filterDrawerRef.current) return;
                const focusable = Array.from(filterDrawerRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'));
                if (!focusable.length) return;
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                  event.preventDefault();
                  last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                  event.preventDefault();
                  first.focus();
                }
              }}
              ref={filterDrawerRef}
              role="dialog"
              tabIndex={-1}
            >
              <div className="flex shrink-0 items-center justify-between border-b border-border bg-white px-5 py-4">
                <div><h2 className="text-base font-bold text-foreground" id="mobile-filter-title">Filter buses</h2><p className="mt-0.5 text-xs text-muted-foreground">Narrow down your ride options</p></div>
                <button aria-label="Close filters" className="grid size-11 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => setMobileFiltersOpen(false)} type="button"><X aria-hidden="true" className="size-5" /></button>
              </div>
              <div className="overflow-y-auto p-4">
                <FilterPanel {...filterProps} idPrefix="mobile" />
              </div>
              <div className="shrink-0 border-t border-border bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
                <Button className="h-12 w-full rounded-xl text-sm" onClick={() => setMobileFiltersOpen(false)} type="button">Show {filteredBuses.length} buses</Button>
              </div>
            </section>
          </div>
        ) : null}

        <div className="grid items-start gap-5 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-6">
          <aside aria-label="Filter bus results" className="hidden lg:block">
            <div className="sticky top-[8.25rem]">
              <FilterPanel {...filterProps} idPrefix="desktop" />
            </div>
          </aside>
          <section aria-label="Available buses" className="min-w-0">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm font-bold text-foreground"><span className="text-brand">{filteredBuses.length}</span> buses available</p>
              <span className="text-xs text-muted-foreground">Prices include base fare</span>
            </div>
            {filteredBuses.length ? (
              <div className="space-y-3.5">
                {filteredBuses.map((bus) => (
                  <div className="space-y-2" key={bus.id}>
                    <BusCard bus={bus} expanded={openBusId === bus.id} onViewSeats={() => toggleSeatPanel(bus.id)} />
                    {openBusId === bus.id ? (
                      <BookingPanel
                        bus={bus}
                        onClose={() => setOpenBusId(null)}
                        onContinue={continueToBooking}
                        onSelectionChange={(next) => {
                          persistSelection(next);
                        }}
                        selection={selection}
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            ) : (
              <Card className="grid min-h-72 place-items-center rounded-2xl border-dashed p-6 text-center shadow-none">
                <div className="max-w-sm">
                  <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand">
                    <BusFront aria-hidden="true" className="size-7" />
                  </span>
                  <h2 className="text-lg font-bold text-foreground">No buses match these filters</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Try another route or relax a few filters to see more rides.</p>
                  <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
                    <Button className="rounded-xl" onClick={clearFilters} type="button">Clear filters</Button>
                    <Button asChild className="rounded-xl" variant="outline">
                      <a href="#modify-search">Change route</a>
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
