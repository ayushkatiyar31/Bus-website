"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDownUp, BedDouble, BusFront, CalendarDays, CircleHelp, Menu, Search, TrainFront, UserRound, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { cities } from "../data";
import { AppDownloadBanner, FestivalTrainStrip, OffersSection, PartnerSection, TestimonialsSection, WhatsNewSection } from "./homepage-sections";
import { HomepageClosingSections } from "./homepage-closing-sections";

function BrandMark() {
  return (
    <Link className="group inline-flex shrink-0 items-center gap-2.5" href="/" aria-label="RajBus home">
      <span className="bg-brand-gradient grid size-10 place-items-center rounded-xl text-white shadow-sm transition-transform group-hover:-rotate-3 group-hover:scale-105">
        <BusFront aria-hidden="true" className="size-5" strokeWidth={2.3} />
      </span>
      <span className="text-[1.35rem] font-extrabold tracking-[-0.055em] text-foreground">Raj<span className="text-brand">Bus</span><span className="text-brand-orange">.</span></span>
    </Link>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [demoNotice, setDemoNotice] = useState("");

  function showDemoNotice(message: string) {
    setDemoNotice(message);
    setMenuOpen(false);
  }

  const services = [
    { label: "Bus tickets", icon: BusFront, active: true },
    { label: "Train tickets", icon: TrainFront, active: false },
    { label: "Hotels", icon: BedDouble, active: false },
  ];
  const actions = [
    { label: "Bookings", icon: CalendarDays },
    { label: "Help", icon: CircleHelp },
    { label: "Account", icon: UserRound },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-white/95 shadow-[0_4px_20px_-16px_rgba(32,33,36,0.28)] backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-page sm:min-h-[4.5rem]">
        <BrandMark />
        <nav aria-label="Travel services" className="hidden h-full flex-1 justify-center gap-2 md:flex">
          {services.map(({ label, icon: Icon, active }) => (
            <a aria-current={active ? "page" : undefined} className={cn("relative flex min-h-16 min-w-28 flex-col items-center justify-center gap-1 px-4 text-xs font-semibold transition-colors hover:text-brand sm:min-h-[4.5rem] sm:text-sm", active ? "text-brand" : "text-muted-foreground")} href={active ? "#search-buses" : "#offers"} key={label}>
              <Icon aria-hidden="true" className="size-5" />{label}
              {active ? <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-brand-gradient" /> : null}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-1 lg:flex">
          {actions.map(({ label, icon: Icon }) => (
            <button className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" key={label} onClick={() => showDemoNotice(`${label} is a preview feature in this RajBus demo.`)} type="button">
              <Icon aria-hidden="true" className="size-[1.15rem]" />{label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <Button asChild size="sm" className="h-11 rounded-full px-3.5 text-xs"><a href="#search-buses">Search buses</a></Button>
          <button aria-controls="mobile-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"} className="grid size-11 place-items-center rounded-xl text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => setMenuOpen((open) => !open)} type="button">
            {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>
      {menuOpen ? <div className="border-t border-border bg-white px-page py-3 shadow-lg lg:hidden" id="mobile-navigation">
        <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col">
          {services.map(({ label, active }) => <a aria-current={active ? "page" : undefined} className={cn("min-h-11 rounded-lg px-3 py-3 text-sm font-semibold hover:bg-muted", active ? "text-brand" : "text-foreground")} href={active ? "#search-buses" : "#offers"} key={label} onClick={() => setMenuOpen(false)}>{label}</a>)}
          {actions.map(({ label, icon: Icon }) => <button className="flex min-h-11 items-center gap-2 rounded-lg px-3 py-3 text-left text-sm font-semibold text-foreground hover:bg-muted" key={label} onClick={() => showDemoNotice(`${label} is a preview feature in this RajBus demo.`)} type="button"><Icon aria-hidden="true" className="size-4" />{label}</button>)}
        </nav>
      </div> : null}
      {demoNotice ? <div aria-live="polite" className="animate-fade-up absolute inset-x-4 top-full z-[60] mx-auto mt-2 flex max-w-md items-start gap-3 rounded-2xl border border-border bg-white p-4 text-sm text-foreground shadow-popover sm:inset-x-auto sm:right-5" role="status">
        <CircleHelp aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
        <p className="flex-1 leading-5">{demoNotice}</p>
        <button aria-label="Dismiss message" className="grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => setDemoNotice("")} type="button"><X aria-hidden="true" className="size-4" /></button>
      </div> : null}
    </header>
  );
}

type SearchFormProps = { route: { from: string; to: string }; onRouteChange: (route: { from: string; to: string }) => void };

function SearchForm({ route, onRouteChange }: SearchFormProps) {
  const router = useRouter();
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, "0")}-${String(tomorrow.getDate()).padStart(2, "0")}`;
  });
  const [womenBooking, setWomenBooking] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const fromRef = useRef<HTMLSelectElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (route.from === route.to) {
      setError("Choose two different cities to find your bus.");
      fromRef.current?.focus();
      return;
    }
    setError("");
    router.push(`/search?${new URLSearchParams({ from: route.from, to: route.to, date }).toString()}`);
  }

  const selectClass = "h-12 w-full min-w-0 appearance-none rounded-xl border border-border bg-white px-3.5 text-sm font-bold text-foreground shadow-xs transition-[border-color,box-shadow] hover:border-brand/30 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20 focus-visible:outline-none";

  return <Card className="relative z-10 mx-auto max-w-7xl overflow-visible rounded-3xl border-white p-4 shadow-[0_22px_70px_-28px_rgba(25,28,35,0.25)] sm:p-6 lg:p-7">
    <form aria-label="Search bus tickets" className="grid gap-3 md:grid-cols-2 xl:grid-cols-[1fr_auto_1fr_1.15fr_1.25fr] xl:items-end" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground" htmlFor="from-city"><span className="text-brand">From</span></label>
        <div className="relative"><select className={selectClass} id="from-city" onChange={(event) => onRouteChange({ ...route, from: event.target.value })} ref={fromRef} value={route.from}>{cities.map((city) => <option key={city.code} value={city.name}>{city.name}</option>)}</select><span aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-muted-foreground">{cities.find((city) => city.name === route.from)?.code}</span></div>
      </div>
      <button aria-label="Swap departure and destination" className="hidden size-11 place-items-center self-end rounded-full border border-border bg-white text-brand shadow-sm transition-colors hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:grid" onClick={() => onRouteChange({ from: route.to, to: route.from })} type="button"><ArrowDownUp aria-hidden="true" className="size-4" /></button>
      <div className="space-y-2">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground" htmlFor="to-city"><span className="text-brand">To</span></label>
        <div className="relative"><select className={selectClass} id="to-city" onChange={(event) => onRouteChange({ ...route, to: event.target.value })} value={route.to}>{cities.map((city) => <option key={city.code} value={city.name}>{city.name}</option>)}</select><span aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-muted-foreground">{cities.find((city) => city.name === route.to)?.code}</span></div>
      </div>
      <div className="space-y-2">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground" htmlFor="travel-date"><CalendarDays aria-hidden="true" className="size-3.5 text-brand" /> Date of Journey</label>
        <Input className="h-12 rounded-xl px-3.5 font-semibold" id="travel-date" min={date} onChange={(event) => setDate(event.target.value)} required type="date" value={date} />
      </div>
      <div className="flex min-h-16 items-center justify-between gap-3 rounded-xl border border-border bg-white px-3.5 py-2.5 md:col-span-2 xl:col-span-1">
        <div className="min-w-0"><p className="text-sm font-semibold text-foreground">Booking for women</p><button className="min-h-8 text-left text-xs font-semibold text-brand underline-offset-2 hover:underline" onClick={() => setNotice("This optional preference can help highlight women-friendly seat choices in the demo.")} type="button">Know more</button></div>
        <button aria-checked={womenBooking} aria-label="Booking for women" className={cn("relative h-7 w-12 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", womenBooking ? "bg-brand" : "bg-slate-300")} onClick={() => setWomenBooking((value) => !value)} role="switch" type="button"><span className={cn("absolute top-1 size-5 rounded-full bg-white shadow-sm transition-transform", womenBooking ? "left-6" : "left-1")} /></button>
      </div>
      <Button className="h-12 w-full rounded-full bg-brand-gradient px-8 text-sm font-bold shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg md:col-span-2 xl:col-span-5 xl:mx-auto xl:mt-1 xl:w-auto xl:min-w-64">
        <Search aria-hidden="true" className="size-4" />Search buses
      </Button>
    </form>
    {error ? <p className="mt-3 text-center text-sm font-medium text-destructive" role="alert">{error}</p> : null}
    {notice ? <p className="mt-3 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground" role="status"><CircleHelp aria-hidden="true" className="size-4 text-brand" />{notice}<button aria-label="Dismiss" className="ml-1 grid size-8 place-items-center rounded-full hover:bg-muted" onClick={() => setNotice("")} type="button"><X aria-hidden="true" className="size-3.5" /></button></p> : null}
  </Card>;
}

function Hero({ route, onRouteChange }: SearchFormProps) {
  return <>
    <section className="relative isolate overflow-hidden bg-brand-gradient text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute -right-20 -top-36 size-[28rem] rounded-full border-[46px] border-white/10" />
        <div className="absolute -bottom-40 left-[34%] size-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-black/20 to-transparent" />
      </div>
      <div className="mx-auto grid min-h-[23rem] max-w-7xl items-center gap-5 px-page pb-24 pt-10 sm:min-h-[26rem] sm:grid-cols-[1.2fr_0.8fr] sm:pb-28 sm:pt-12 lg:min-h-[28rem] lg:pb-32">
        <div className="relative z-10 max-w-2xl">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white/95 backdrop-blur-sm"><span className="size-2 rounded-full bg-orange-200" />Every trip starts with a little excitement</span>
          <h1 className="text-balance text-3xl leading-[1.08] font-extrabold tracking-[-0.05em] sm:text-4xl md:text-5xl lg:text-[3.5rem]">India&apos;s trusted online bus ticket booking site</h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-white/85 sm:text-base sm:leading-7">Your next adventure is closer than it feels. Find a ride, pick your seat, and get moving.</p>
        </div>
        <div className="relative hidden min-h-56 items-center justify-center sm:flex lg:min-h-72">
          <FestiveBadge />
          <BusIllustration />
        </div>
        <div className="relative flex h-36 justify-end sm:hidden"><FestiveBadge /></div>
      </div>
    </section>
    <div className="relative z-10 mx-auto -mt-16 max-w-7xl scroll-mt-24 px-page sm:-mt-20 lg:-mt-24" id="search-buses"><SearchForm route={route} onRouteChange={onRouteChange} /></div>
    <div className="h-10 sm:h-12" />
  </>;
}

function FestiveBadge() {
  return <div className="absolute right-1 top-0 z-10 grid size-36 rotate-3 place-items-center rounded-full border-4 border-orange-100/80 bg-[#ffe6b8] text-center text-[#74331b] shadow-[0_16px_45px_rgba(66,20,10,0.18)] sm:size-40 lg:right-4 lg:size-48">
    <div aria-hidden="true" className="absolute inset-2 rounded-full border border-dashed border-orange-500/40" />
    <div className="relative px-4"><span className="block text-[10px] font-extrabold tracking-[0.15em] uppercase">Season of</span><span className="mt-1 block text-xl leading-5 font-black tracking-tight sm:text-2xl">Happy<br />Getaways</span><span className="mt-2 inline-flex rounded-full bg-brand px-3 py-1 text-[10px] font-bold text-white">UP TO 20% OFF</span></div>
    <span aria-hidden="true" className="absolute -left-1 top-1/2 size-4 -translate-y-1/2 rounded-full bg-white/80" /><span aria-hidden="true" className="absolute -right-1 top-1/2 size-4 -translate-y-1/2 rounded-full bg-white/80" />
  </div>;
}

function BusIllustration() {
  return <svg aria-hidden="true" className="absolute bottom-1 left-0 w-[82%] max-w-[33rem] drop-shadow-[0_18px_24px_rgba(42,12,16,0.3)] lg:bottom-3" fill="none" viewBox="0 0 560 210" xmlns="http://www.w3.org/2000/svg">
    <path d="M30 178H530" stroke="white" strokeOpacity=".36" strokeWidth="3" strokeDasharray="12 10" />
    <path d="M52 146c0-13 10-23 23-23h331c28 0 54 15 68 39l22 39H52v-55Z" fill="#fff7f2" />
    <path d="M74 132h329c20 0 39 10 50 27H74v-27Z" fill="#2c3750" />
    <path d="M63 169h425v23H63v-23Z" fill="#ef6a39" />
    <path d="M94 137h55v19H94v-19Zm67 0h55v19h-55v-19Zm67 0h55v19h-55v-19Zm67 0h55v19h-55v-19Zm67 0h34l13 19h-47v-19Z" fill="#a9d5e9" />
    <path d="M42 158h16v31H42v-31Zm438 0h24l15 31h-39v-31Z" fill="#e33b39" />
    <circle cx="145" cy="192" r="23" fill="#262833" /><circle cx="145" cy="192" r="10" fill="#e7e8eb" /><circle cx="418" cy="192" r="23" fill="#262833" /><circle cx="418" cy="192" r="10" fill="#e7e8eb" />
    <path d="M46 155h12v9H46z" fill="#ffe8a3" /><path d="M485 161h16l4 8h-20z" fill="#ffe8a3" />
  </svg>;
}

type SearchHomeProps = { className?: string };

export function SearchHome({ className }: SearchHomeProps) {
  const [route, setRoute] = useState({ from: "Jaipur", to: "Udaipur" });
  return <div className={cn("animate-fade-in min-h-screen bg-background", className)} id="top">
    <SiteHeader />
    <main>
      <Hero route={route} onRouteChange={setRoute} />
      <OffersSection />
      <FestivalTrainStrip />
      <WhatsNewSection />
      <PartnerSection />
      <TestimonialsSection />
      <AppDownloadBanner />
    </main>
    <HomepageClosingSections />
  </div>;
}
