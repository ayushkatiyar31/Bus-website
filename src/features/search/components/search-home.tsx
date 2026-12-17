"use client";

import { useRef, useState, type FormEvent, type Ref } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDownUp,
  ArrowRight,
  BusFront,
  CalendarDays,
  Clock3,
  CircleHelp,
  Headphones,
  IndianRupee,
  Menu,
  MapPin,
  ShieldCheck,
  Sparkles,
  TicketCheck,
  UserRound,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { cities, popularRoutes, promotions } from "../data";

const benefits = [
  { icon: ShieldCheck, title: "Travel with confidence", detail: "Verified operators, every time" },
  { icon: TicketCheck, title: "Easy cancellations", detail: "Plans change. We understand." },
  { icon: Headphones, title: "Here when you need us", detail: "Friendly support, around the clock" },
];

const whyRajBus = [
  { icon: ShieldCheck, title: "Rides you can count on", detail: "Explore trusted bus partners with clear trip details before you book." },
  { icon: TicketCheck, title: "Your trip, your way", detail: "Choose a route and date that fit your plans, all in one easy place." },
  { icon: Headphones, title: "A helping hand, always", detail: "Get friendly support when a plan changes or a question comes up." },
];

function BrandMark() {
  return (
    <Link className="group inline-flex items-center gap-2.5" href="/" aria-label="Raj Bus home">
      <span className="bg-brand-gradient grid size-10 place-items-center rounded-xl text-white shadow-sm transition-transform group-hover:-rotate-3 group-hover:scale-105">
        <BusFront aria-hidden="true" className="size-5" strokeWidth={2.3} />
      </span>
      <span className="text-[1.35rem] font-extrabold tracking-[-0.055em] text-foreground">
        Raj <span className="text-brand">Bus</span>
        <span className="ml-0.5 text-brand-orange">.</span>
      </span>
    </Link>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [demoNotice, setDemoNotice] = useState("");
  const links = [
    { label: "Bus Tickets", href: "#search-buses" },
    { label: "Offers", href: "#offers" },
  ];

  function showDemoNotice(message: string) {
    setDemoNotice(message);
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-white/90 shadow-[0_4px_20px_-16px_rgba(32,33,36,0.28)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-page sm:h-[4.5rem]">
        <BrandMark />
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {links.map((link, index) => (
            <a
              aria-current={index === 0 ? "page" : undefined}
              className={cn(
                "py-3 text-sm transition-colors hover:text-brand",
                index === 0 ? "font-semibold text-brand" : "font-medium text-muted-foreground",
              )}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </a>
          ))}
          <button className="py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-brand focus-visible:rounded-sm" onClick={() => showDemoNotice("Help is part of this Raj Bus demo. No support service is connected yet.")} type="button">Help</button>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Button onClick={() => showDemoNotice("Login is a demo feature and isn’t connected yet.")} size="sm" variant="outline" className="h-11 rounded-full px-4" type="button">
            <UserRound aria-hidden="true" className="size-4" /> Log in
          </Button>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <Button asChild size="sm" className="h-11 rounded-full px-3.5 text-xs">
            <a href="#search-buses">Book a bus</a>
          </Button>
          <button
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-xl text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <div className="border-t border-border/70 bg-white px-page py-3 shadow-lg md:hidden" id="mobile-navigation">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col">
            {links.map((link) => (
              <a
                className="rounded-lg px-3 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted hover:text-brand"
                href={link.href}
                key={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button className="flex min-h-11 items-center gap-2 rounded-lg px-3 py-3 text-left text-sm font-semibold text-foreground transition-colors hover:bg-muted hover:text-brand focus-visible:rounded-lg" onClick={() => showDemoNotice("Help is part of this Raj Bus demo. No support service is connected yet.")} type="button">
              <CircleHelp aria-hidden="true" className="size-4" /> Help
            </button>
            <Button className="mt-2 h-11 justify-center rounded-xl" variant="outline" type="button" onClick={() => showDemoNotice("Login is a demo feature and isn’t connected yet.")}>
              <UserRound aria-hidden="true" className="size-4" /> Log in
            </Button>
          </nav>
        </div>
      ) : null}
      {demoNotice ? (
        <div aria-live="polite" className="animate-fade-up absolute inset-x-4 top-full z-[60] mx-auto mt-2 flex max-w-md items-start gap-3 rounded-2xl border border-border bg-white p-4 text-sm text-foreground shadow-popover sm:inset-x-auto sm:right-5" role="status">
          <CircleHelp aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
          <p className="flex-1 leading-5">{demoNotice}</p>
          <button aria-label="Dismiss message" className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => setDemoNotice("")} type="button"><X aria-hidden="true" className="size-4" /></button>
        </div>
      ) : null}
    </header>
  );
}

function OffersSection() {
  const tones = {
    brand: {
      card: "bg-brand-gradient text-white",
      badge: "border-white/25 bg-white/15 text-white",
      code: "border-white/30 bg-white/10 text-white",
      orb: "border-white/15",
      accent: "text-white",
      action: "text-white hover:bg-white/15",
    },
    peach: {
      card: "bg-[#fff2e8] text-foreground",
      badge: "border-brand/10 bg-white/75 text-brand",
      code: "border-brand/20 bg-white/65 text-brand",
      orb: "border-brand/10",
      accent: "text-muted-foreground",
      action: "text-brand hover:bg-white/70",
    },
    night: {
      card: "bg-[#292541] text-white",
      badge: "border-white/20 bg-white/10 text-white",
      code: "border-white/25 bg-white/10 text-white",
      orb: "border-white/10",
      accent: "text-white/70",
      action: "text-white hover:bg-white/10",
    },
  } as const;

  return (
    <section aria-labelledby="offers-title" className="mx-auto max-w-7xl scroll-mt-20 px-page py-12 sm:py-16 lg:py-20" id="offers">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
        <div>
          <p className="mb-2 text-xs font-bold tracking-[0.14em] text-brand uppercase">A little extra joy</p>
          <h2 className="text-2xl font-extrabold tracking-[-0.045em] text-foreground sm:text-3xl" id="offers-title">Good trips come with good offers</h2>
          <p className="mt-2 text-sm text-muted-foreground">A few ways to make your next ride even sweeter.</p>
        </div>
        <Badge variant="brand" className="rounded-full px-3 py-1.5">Made for your next trip</Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {promotions.map((offer) => {
          const tone = tones[offer.tone];
          return (
            <Card className={cn("group relative isolate min-h-64 overflow-hidden rounded-2xl border-0 p-0 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover", tone.card)} key={offer.code}>
              <div aria-hidden="true" className={cn("absolute -right-12 -top-14 -z-10 size-44 rounded-full border-[22px] opacity-60 transition-transform duration-500 group-hover:scale-110", tone.orb)} />
              <div aria-hidden="true" className={cn("absolute -right-4 -top-7 -z-10 size-28 rounded-full border opacity-50", tone.orb)} />
              <div className="flex h-full min-h-64 flex-col p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <Badge variant="outline" className={cn("rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide", tone.badge)}>
                    {offer.highlight}
                  </Badge>
                  <TicketCheck aria-hidden="true" className={cn("size-5", tone.accent)} />
                </div>
                <div className="mt-6">
                  <h3 className="max-w-[16rem] text-xl font-extrabold leading-tight tracking-[-0.035em]">{offer.title}</h3>
                  <p className={cn("mt-2 max-w-[18rem] text-sm leading-6", tone.accent)}>{offer.description}</p>
                </div>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-current/15 pt-4">
                  <span className={cn("rounded-lg border border-dashed px-3 py-2 font-mono text-xs font-bold tracking-[0.12em]", tone.code)}>{offer.code}</span>
                  <a className={cn("inline-flex min-h-11 items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-bold transition-colors", tone.action)} href="#search-buses">
                    Book now <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Offers shown for this demo. Terms may apply.</p>
    </section>
  );
}

function WhyRajBusSection() {
  return (
    <section aria-labelledby="why-title" className="scroll-mt-20 bg-[#fff8f4]" id="why-rajbus">
      <div className="mx-auto max-w-7xl px-page py-12 sm:py-16 lg:py-20">
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <p className="mb-2 text-xs font-bold tracking-[0.14em] text-brand uppercase">The Raj Bus feeling</p>
          <h2 className="text-2xl font-extrabold tracking-[-0.045em] text-foreground sm:text-3xl" id="why-title">Why travel with Raj Bus?</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">We take care of the little details, so you can enjoy the miles that matter.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {whyRajBus.map(({ icon: Icon, title, detail }, index) => (
            <Card className="group rounded-2xl border-white bg-white/85 p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-6" key={title}>
              <div className={cn("mb-5 grid size-12 place-items-center rounded-2xl text-white shadow-sm transition-transform group-hover:scale-105", index === 1 ? "bg-[#ed562c]" : "bg-brand-gradient")}>
                <Icon aria-hidden="true" className="size-5" />
              </div>
              <h3 className="text-base font-bold tracking-tight text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  const groups = [
    { title: "Travel", links: [{ label: "Bus tickets", href: "#search-buses" }, { label: "Popular routes", href: "#popular-routes" }, { label: "Offers", href: "#offers" }] },
    { title: "Raj Bus", links: [{ label: "Why Raj Bus", href: "#why-rajbus" }, { label: "Back to top", href: "#top" }] },
    { title: "We’re here to help", links: [{ label: "Help & support", href: "#help" }, { label: "Email us", href: "mailto:help@rajbus.example" }] },
  ];

  return (
    <footer className="scroll-mt-20 border-t border-border bg-white" id="help">
      <div className="mx-auto max-w-7xl px-page pb-6 pt-10 sm:pb-7 sm:pt-12">
        <div className="grid gap-9 sm:grid-cols-[1.4fr_1fr_1fr_1.15fr] sm:gap-8">
          <div>
            <BrandMark />
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">Made for the miles, little moments, and memories in between.</p>
          </div>
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs font-bold tracking-wide text-foreground uppercase">{group.title}</h3>
              <ul className="mt-3 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a className="inline-flex min-h-11 items-center py-2 text-sm text-muted-foreground transition-colors hover:text-brand focus-visible:rounded-sm" href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-9 flex flex-col gap-2 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Raj Bus. All good roads lead somewhere.</p>
          <p>Designed for easy journeys.</p>
        </div>
      </div>
    </footer>
  );
}

type SearchFormProps = {
  route: { from: string; to: string };
  onRouteChange: (route: { from: string; to: string }) => void;
};

function SearchForm({ route, onRouteChange }: SearchFormProps) {
  const router = useRouter();
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, "0")}-${String(tomorrow.getDate()).padStart(2, "0")}`;
  });
  const [error, setError] = useState("");
  const fromRef = useRef<HTMLSelectElement>(null);

  function handleRouteChange(from: string, to: string) {
    onRouteChange({ from, to });
    setError("");
  }

  function swapCities() {
    handleRouteChange(route.to, route.from);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (route.from === route.to) {
      setError("Choose two different cities to find your bus.");
      fromRef.current?.focus();
      return;
    }
    setError("");
    const params = new URLSearchParams({ from: route.from, to: route.to, date });
    router.push(`/search?${params.toString()}`);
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
            className="mx-auto -my-1 grid size-11 place-items-center rounded-full border border-border bg-white text-brand shadow-sm transition-all hover:rotate-180 hover:border-brand/30 hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:mb-0.5"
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
    <div id="top" className={cn("animate-fade-in min-h-screen bg-background", className)}>
      <SiteHeader />

      <main>
      <section className="animate-fade-up relative isolate bg-[#fff8f4]">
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

          <div className="mx-auto mt-9 max-w-5xl scroll-mt-20 sm:mt-11 lg:mt-14" id="search-buses">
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

      <section aria-labelledby="popular-title" className="mx-auto max-w-7xl scroll-mt-20 px-page py-12 sm:py-16 lg:py-20" id="popular-routes">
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

      <OffersSection />
      <WhyRajBusSection />

      <span className="sr-only" aria-live="polite">Selected route: {route.from} to {route.to}</span>
      </main>
      <SiteFooter />
    </div>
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
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-brand transition-all hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
