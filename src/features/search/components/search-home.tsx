"use client";

import { useRef, useState, type FormEvent, type Ref } from "react";
import {
  ArrowDownUp,
  ArrowRight,
  BusFront,
  CalendarDays,
  Check,
  Clock3,
  Headphones,
  IndianRupee,
  MapPin,
  ShieldCheck,
  Sparkles,
  TicketCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { cities, popularRoutes } from "../data";

const benefits = [
  { icon: ShieldCheck, title: "Travel with confidence", detail: "Verified operators, every time" },
  { icon: TicketCheck, title: "Easy cancellations", detail: "Plans change. We understand." },
  { icon: Headphones, title: "Here when you need us", detail: "Friendly support, around the clock" },
];

function BrandMark() {
  return (
    <a className="group inline-flex items-center gap-2.5" href="#top" aria-label="Raj Bus home">
      <span className="bg-brand-gradient grid size-10 place-items-center rounded-xl text-white shadow-sm transition-transform group-hover:-rotate-3 group-hover:scale-105">
        <BusFront aria-hidden="true" className="size-5" strokeWidth={2.3} />
      </span>
      <span className="text-[1.35rem] font-extrabold tracking-[-0.055em] text-foreground">
        Raj <span className="text-brand">Bus</span>
        <span className="ml-0.5 text-brand-orange">.</span>
      </span>
    </a>
  );
}

function SiteHeader() {
  return (
    <header className="relative z-10 border-b border-border/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-page">
        <BrandMark />
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          <a className="text-sm font-semibold text-brand" href="#search-buses" aria-current="page">
            Bus tickets
          </a>
          <a className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" href="#popular-routes">
            Popular routes
          </a>
          <a className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" href="#why-rajbus">
            Why Raj Bus
          </a>
        </nav>
        <Button asChild size="sm" variant="outline" className="hidden rounded-full px-4 sm:inline-flex">
          <a href="#why-rajbus">Need help?</a>
        </Button>
        <a className="text-sm font-semibold text-brand sm:hidden" href="#search-buses">Book a bus</a>
      </div>
    </header>
  );
}

type SearchFormProps = {
  route: { from: string; to: string };
  onRouteChange: (route: { from: string; to: string }) => void;
};

function SearchForm({ route, onRouteChange }: SearchFormProps) {
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, "0")}-${String(tomorrow.getDate()).padStart(2, "0")}`;
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const fromRef = useRef<HTMLSelectElement>(null);

  function handleRouteChange(from: string, to: string) {
    onRouteChange({ from, to });
    setMessage("");
    setError("");
  }

  function swapCities() {
    handleRouteChange(route.to, route.from);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (route.from === route.to) {
      setError("Choose two different cities to find your bus.");
      setMessage("");
      fromRef.current?.focus();
      return;
    }
    setError("");
    const displayDate = date
      ? new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
      : "your selected date";
    setMessage(`Your ${route.from} to ${route.to} search is ready for ${displayDate}.`);
  }

  return (
    <Card className="relative z-10 overflow-visible rounded-2xl border-white/80 p-4 shadow-[0_22px_70px_-28px_rgba(25,28,35,0.22)] sm:p-6 lg:p-7">
      <form aria-label="Search bus tickets" onSubmit={handleSubmit}>
        <div className="mb-4 flex items-center justify-between gap-4 sm:mb-5">
          <div>
            <p className="text-sm font-bold text-foreground sm:text-base">Where are you headed?</p>
            <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">Find the right ride for your next trip</p>
          </div>
          <Badge variant="brand" className="hidden gap-1.5 rounded-full px-3 py-1 sm:inline-flex">
            <Sparkles aria-hidden="true" /> Easy booking
          </Badge>
        </div>

        <div className="grid gap-3 lg:grid-cols-[1fr_auto_1fr_1fr_auto] lg:items-end lg:gap-2">
          <CityField
            ref={fromRef}
            id="from-city"
            label="From"
            value={route.from}
            onChange={(value) => handleRouteChange(value, route.to)}
          />
          <button
            aria-label="Swap departure and destination"
            className="mx-auto -my-1 grid size-10 place-items-center rounded-full border border-border bg-white text-brand shadow-sm transition-all hover:rotate-180 hover:border-brand/30 hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:mb-0.5"
            onClick={swapCities}
            type="button"
          >
            <ArrowDownUp aria-hidden="true" className="size-4" />
          </button>
          <CityField
            id="to-city"
            label="To"
            value={route.to}
            onChange={(value) => handleRouteChange(route.from, value)}
          />
          <div className="space-y-2">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground" htmlFor="travel-date">
              <CalendarDays aria-hidden="true" className="size-3.5 text-brand" /> Departure date
            </label>
            <Input
              aria-label="Departure date"
              className="h-[3.35rem] rounded-xl border-border bg-white px-3.5 font-semibold"
              id="travel-date"
              min={date || undefined}
              onChange={(event) => {
                setDate(event.target.value);
                setMessage("");
              }}
              required
              type="date"
              value={date}
            />
          </div>
          <Button className="h-[3.35rem] w-full rounded-xl px-6 text-sm font-bold lg:min-w-40" size="lg" type="submit">
            Find buses <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
        </div>
        {error ? <p className="mt-3 text-sm font-medium text-destructive" role="alert">{error}</p> : null}
        {message ? (
          <p className="mt-3 flex items-center gap-2 text-sm font-medium text-success" aria-live="polite">
            <Check aria-hidden="true" className="size-4" /> {message}
          </p>
        ) : null}
      </form>
    </Card>
  );
}

type CityFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  ref?: Ref<HTMLSelectElement>;
};

function CityField({ id, label, value, onChange, ref }: CityFieldProps) {
  const city = cities.find((item) => item.name === value);

  return (
    <div className="space-y-2">
      <label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground" htmlFor={id}>
        <MapPin aria-hidden="true" className="size-3.5 text-brand" /> {label}
      </label>
      <div className="relative">
        <select
          className="h-[3.35rem] w-full appearance-none rounded-xl border border-border bg-white pl-3.5 pr-10 text-sm font-bold text-foreground shadow-xs transition-[border-color,box-shadow] hover:border-brand/30 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20 focus-visible:outline-none"
          id={id}
          onChange={(event) => onChange(event.target.value)}
          ref={ref}
          value={value}
        >
          {cities.map((option) => (
            <option key={option.code} value={option.name}>{option.name}</option>
          ))}
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground">
          {city?.code}
        </span>
      </div>
    </div>
  );
}

type SearchHomeProps = {
  className?: string;
};

export function SearchHome({ className }: SearchHomeProps) {
  const [route, setRoute] = useState({ from: "Jaipur", to: "Udaipur" });

  function selectPopularRoute(from: string, to: string) {
    setRoute({ from, to });
    document.getElementById("search-buses")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <main id="top" className={cn("min-h-screen overflow-hidden bg-background", className)}>
      <SiteHeader />

      <section className="relative isolate bg-[#fff8f4]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-28 -top-36 size-[27rem] rounded-full bg-orange-200/35 blur-3xl" />
          <div className="absolute -left-28 top-40 size-[24rem] rounded-full bg-rose-200/30 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.32] [background-image:radial-gradient(#e8c9b7_0.7px,transparent_0.7px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
        </div>

        <div className="mx-auto max-w-7xl px-page pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-[4.5rem]">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="brand" className="mb-5 gap-1.5 rounded-full border border-brand/10 bg-white/75 px-3.5 py-1.5 text-xs shadow-sm backdrop-blur sm:mb-6">
              <Sparkles aria-hidden="true" className="size-3.5 text-brand-orange" /> Little trips. Big memories.
            </Badge>
            <h1 className="text-balance text-[2.65rem] leading-[1.06] font-extrabold tracking-[-0.065em] text-foreground sm:text-6xl lg:text-[4.35rem]">
              The road is calling.
              <span className="mt-1 block bg-brand-gradient bg-clip-text text-transparent">Let&apos;s get you there.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-sm leading-6 text-muted-foreground sm:mt-6 sm:text-base sm:leading-7">
              Pick your destination, settle in, and leave the rest to us. Your next good story starts on the way.
            </p>
          </div>

          <div className="mx-auto mt-9 max-w-5xl scroll-mt-8 sm:mt-11 lg:mt-14" id="search-buses">
            <SearchForm route={route} onRouteChange={setRoute} />
            <p className="mt-3 text-center text-xs font-medium text-muted-foreground">
              <span className="text-brand">●</span> Rajasthan &amp; beyond &nbsp;·&nbsp; Trusted rides, happy roads
            </p>
          </div>

          <div className="mx-auto mt-11 grid max-w-4xl grid-cols-1 gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-5">
            {benefits.map(({ icon: Icon, title, detail }) => (
              <div className="flex items-center gap-3 rounded-xl border border-white/80 bg-white/55 px-4 py-3 backdrop-blur-sm sm:justify-center sm:border-transparent sm:bg-transparent sm:px-2" key={title}>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-brand shadow-sm">
                  <Icon aria-hidden="true" className="size-[1.15rem]" />
                </span>
                <span>
                  <span className="block text-xs font-bold text-foreground sm:text-sm">{title}</span>
                  <span className="mt-0.5 block text-[11px] text-muted-foreground sm:text-xs">{detail}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="popular-title" className="mx-auto max-w-7xl px-page py-12 sm:py-16 lg:py-20" id="popular-routes">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.14em] text-brand uppercase">A good place to start</p>
            <h2 className="text-2xl font-extrabold tracking-[-0.045em] text-foreground sm:text-3xl" id="popular-title">Popular road trips</h2>
            <p className="mt-2 text-sm text-muted-foreground">The routes travellers are loving right now.</p>
          </div>
          <a className="group hidden items-center gap-1.5 pb-1 text-sm font-semibold text-brand transition-colors hover:text-brand-hover sm:inline-flex" href="#search-buses">
            Explore all routes <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {popularRoutes.map((item, index) => (
            <PopularRouteCard
              duration={item.duration}
              from={item.from}
              index={index}
              key={`${item.from}-${item.to}`}
              onSelect={() => selectPopularRoute(item.from, item.to)}
              startingFare={item.startingFare}
              tag={item.tag}
              to={item.to}
            />
          ))}
        </div>
        <div className="mt-4 text-center sm:hidden">
          <a className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand" href="#search-buses">
            Explore all routes <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </section>

      <section aria-label="Plan your next bus journey" className="mx-auto max-w-7xl px-page pb-12 sm:pb-16" id="why-rajbus">
        <div className="relative overflow-hidden rounded-2xl bg-brand-gradient px-6 py-7 text-white shadow-[0_18px_40px_-22px_rgba(217,35,46,0.62)] sm:flex sm:items-center sm:justify-between sm:px-9 sm:py-8">
          <div aria-hidden="true" className="absolute -right-8 -top-20 size-56 rounded-full border border-white/15 sm:right-36" />
          <div aria-hidden="true" className="absolute -right-2 -top-14 size-44 rounded-full border border-white/15 sm:right-42" />
          <div className="relative">
            <p className="mb-1 flex items-center gap-1.5 text-xs font-bold tracking-wide text-white/80 uppercase"><Clock3 aria-hidden="true" className="size-3.5" /> Your next getaway is closer than you think</p>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">A seat, a window, a little bit of wonder.</h2>
          </div>
          <Button asChild className="relative mt-5 h-11 rounded-xl bg-white px-5 font-bold text-brand shadow-sm hover:bg-white/90 sm:mt-0">
            <a href="#search-buses">Plan your trip <ArrowRight aria-hidden="true" className="size-4" /></a>
          </Button>
        </div>
      </section>

      <footer className="border-t border-border/70 bg-muted/40">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-page py-5 text-center text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <BrandMark />
          <p>Made for the miles and memories in between.</p>
          <p>© {new Date().getFullYear()} Raj Bus</p>
        </div>
      </footer>

      <span className="sr-only" aria-live="polite">Selected route: {route.from} to {route.to}</span>
    </main>
  );
}

type PopularRouteCardProps = {
  from: string;
  to: string;
  duration: string;
  startingFare: number;
  tag: string;
  index: number;
  onSelect: () => void;
};

function PopularRouteCard({ from, to, duration, startingFare, tag, index, onSelect }: PopularRouteCardProps) {
  return (
    <Card className="group overflow-hidden rounded-2xl p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <div className={cn("relative h-1.5 bg-brand-gradient", index === 1 && "h-1.5 opacity-75", index === 2 && "h-1.5 opacity-55")} />
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <Badge variant="secondary" className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{tag}</Badge>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground"><Clock3 aria-hidden="true" className="size-3.5" /> {duration}</span>
        </div>
        <div className="my-5 flex items-center gap-2.5 sm:gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-lg font-extrabold tracking-tight text-foreground">{from}</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">Departure city</p>
          </div>
          <span aria-hidden="true" className="relative flex w-10 items-center justify-center text-brand/70">
            <span className="absolute w-full border-t border-dashed border-brand/35" />
            <BusFront className="relative size-4 bg-card px-0.5" />
          </span>
          <div className="min-w-0 flex-1 text-right">
            <p className="truncate text-lg font-extrabold tracking-tight text-foreground">{to}</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">Arrival city</p>
          </div>
        </div>
        <div className="flex items-end justify-between border-t border-border/80 pt-4">
          <div>
            <p className="text-[11px] text-muted-foreground">Starting from</p>
            <p className="mt-0.5 flex items-center text-lg font-extrabold tracking-tight text-foreground"><IndianRupee aria-hidden="true" className="size-4" />{startingFare}<span className="ml-1 text-xs font-medium text-muted-foreground">/ seat</span></p>
          </div>
          <button
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-brand transition-all hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={onSelect}
            type="button"
          >
            Choose route <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </Card>
  );
}
