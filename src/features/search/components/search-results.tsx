"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDownUp,
  ArrowLeft,
  ArrowRight,
  BusFront,
  CalendarDays,
  Check,
  Filter,
  IndianRupee,
  MapPin,
  Star,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cities } from "@/features/search/data";
import { mockBuses } from "@/features/search/mock-buses";
import type { BusResult, DepartureSlot, SortOption } from "@/features/search/types";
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
        <form aria-label="Modify bus search" className="grid grid-cols-2 gap-2 sm:grid-cols-[1fr_auto_1fr_1fr_auto] sm:items-end" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <label className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground sm:text-xs" htmlFor="modify-from">
              <MapPin aria-hidden="true" className="size-3 text-brand" /> From
            </label>
            <select className="h-10 w-full appearance-none rounded-lg border border-input bg-white px-2.5 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm" id="modify-from" onChange={(event) => setFrom(event.target.value)} value={from}>
              {cities.map((city) => <option key={city.code} value={city.name}>{city.name}</option>)}
            </select>
          </div>
          <button aria-label="Swap departure and destination" className="hidden size-9 place-items-center self-end rounded-lg border border-border text-brand transition-colors hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:grid" onClick={() => { setFrom(to); setTo(from); }} type="button">
            <ArrowDownUp aria-hidden="true" className="size-4" />
          </button>
          <div className="space-y-1">
            <label className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground sm:text-xs" htmlFor="modify-to">
              <MapPin aria-hidden="true" className="size-3 text-brand" /> To
            </label>
            <select className="h-10 w-full appearance-none rounded-lg border border-input bg-white px-2.5 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm" id="modify-to" onChange={(event) => setTo(event.target.value)} value={to}>
              {cities.map((city) => <option key={city.code} value={city.name}>{city.name}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground sm:text-xs" htmlFor="modify-date">
              <CalendarDays aria-hidden="true" className="size-3 text-brand" /> Travel date
            </label>
            <Input className="h-10 rounded-lg border-input px-2.5 text-xs font-semibold sm:text-sm" id="modify-date" min={tomorrowDate()} onChange={(event) => setDate(event.target.value)} required type="date" value={date} />
          </div>
          <Button className="col-span-2 h-10 rounded-lg px-5 text-xs font-bold sm:col-span-1 sm:text-sm" type="submit">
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
        <button className="text-xs font-semibold text-brand transition-colors hover:text-brand-hover" onClick={onClear} type="button">Clear all</button>
      </div>

      <fieldset className="border-b border-border py-4">
        <legend className="mb-3 text-sm font-bold text-foreground">Bus type</legend>
        <div className="grid grid-cols-2 gap-x-2 gap-y-3">
          {typeFilters.map((type) => {
            const id = `${idPrefix}-type-${type.toLowerCase().replace(/[^a-z]+/g, "-")}`;
            return (
              <label className="flex cursor-pointer items-center gap-2 text-sm text-secondary-foreground" htmlFor={id} key={type}>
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
              <label className="flex cursor-pointer items-center justify-between gap-2 text-sm" htmlFor={id} key={slot.value}>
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
        <input aria-label="Maximum ticket price" className="w-full accent-brand" max={priceCeiling} min={priceFloor} onChange={(event) => onPriceChange(Number(event.target.value))} step="50" type="range" value={priceLimit} />
        <div className="mt-1 flex justify-between text-[10px] text-muted-foreground"><span>₹{priceFloor}</span><span>₹{priceCeiling}+</span></div>
      </fieldset>

      <fieldset className="pt-4">
        <legend className="mb-3 text-sm font-bold text-foreground">Minimum rating</legend>
        <div className="flex flex-wrap gap-2">
          {[3, 4, 4.5].map((rating) => {
            const id = `${idPrefix}-rating-${String(rating).replace(".", "-")}`;
            return (
              <label className={cn("inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors", minimumRating === rating ? "border-brand bg-brand-soft text-brand" : "border-border bg-white text-secondary-foreground hover:border-brand/30")} htmlFor={id} key={rating}>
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

function BusCard({ bus, selected, onViewSeats }: { bus: BusResult; selected: boolean; onViewSeats: () => void }) {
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
        <Button className="h-10 w-full rounded-xl px-4 text-xs font-bold sm:w-auto sm:min-w-32" onClick={onViewSeats} type="button">
          {selected ? "Selected" : "View Seats"} {selected ? <Check aria-hidden="true" className="size-4" /> : <ArrowRight aria-hidden="true" className="size-4" />}
        </Button>
      </div>
    </Card>
  );
}

export function SearchResults({ initialSearch }: { initialSearch: SearchQuery }) {
  const [selectedTypes, setSelectedTypes] = useState<TypeFilter[]>([]);
  const [selectedTimes, setSelectedTimes] = useState<DepartureSlot[]>([]);
  const [priceLimit, setPriceLimit] = useState(priceCeiling);
  const [minimumRating, setMinimumRating] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("price");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedBusId, setSelectedBusId] = useState<string | null>(null);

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

  return (
    <div className="min-h-screen bg-[#f7f8fa]">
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
            <Button className="h-10 gap-2 rounded-xl border-border bg-white text-xs font-semibold lg:hidden" onClick={() => setMobileFiltersOpen((open) => !open)} type="button" variant="outline">
              <Filter aria-hidden="true" className="size-4 text-brand" /> Filters
              {(selectedTypes.length + selectedTimes.length + (minimumRating !== null ? 1 : 0)) > 0 ? <Badge className="size-5 rounded-full p-0 text-[10px]">{selectedTypes.length + selectedTimes.length + (minimumRating !== null ? 1 : 0)}</Badge> : null}
            </Button>
            <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground" htmlFor="sort-results">
              Sort by
              <select className="h-10 rounded-xl border border-input bg-white px-3 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm" id="sort-results" onChange={(event) => setSortBy(event.target.value as SortOption)} value={sortBy}>
                <option value="price">Lowest price</option>
                <option value="departure">Departure</option>
                <option value="rating">Highest rated</option>
                <option value="duration">Shortest duration</option>
              </select>
            </label>
          </div>
        </div>

        {mobileFiltersOpen ? (
          <div className="mb-4 lg:hidden">
            <FilterPanel {...filterProps} idPrefix="mobile" />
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
            {selectedBusId ? (
              <p aria-live="polite" className="mb-3 flex items-center gap-2 rounded-xl border border-success/20 bg-success/5 px-4 py-3 text-sm font-medium text-success">
                <Check aria-hidden="true" className="size-4" /> {mockBuses.find((bus) => bus.id === selectedBusId)?.name} selected. Seat selection is the next step.
              </p>
            ) : null}
            {filteredBuses.length ? (
              <div className="space-y-3.5">
                {filteredBuses.map((bus) => (
                  <BusCard bus={bus} key={bus.id} onViewSeats={() => setSelectedBusId(bus.id)} selected={selectedBusId === bus.id} />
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
