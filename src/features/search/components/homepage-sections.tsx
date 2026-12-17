"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BadgeCheck, BedDouble, BriefcaseBusiness, BusFront, CalendarDays, Check, ChevronRight, CircleCheck, Heart, Luggage, Quote, ShieldCheck, Sparkles, Star, Ticket, TrainFront, WalletCards, Wifi } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type OfferCategory = "Bus" | "Train" | "Hotel";
type Offer = { category: OfferCategory; title: string; validity: string; code: string; tone: string; icon: typeof BusFront };

function useSectionReveal() {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRevealed(true);
        observer.unobserve(section);
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return { ref, className: cn("transition-[opacity,transform] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none", revealed ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0") };
}

const offers: Offer[] = [
  { category: "Bus", title: "A brighter start to your next ride", validity: "Valid through 31 January", code: "FIRSTTRIP", tone: "bg-[#fff0df]", icon: BusFront },
  { category: "Bus", title: "More miles, more moments together", validity: "Valid through 15 February", code: "TRAVEL2GETHER", tone: "bg-[#fff0f1]", icon: Heart },
  { category: "Train", title: "Take the scenic way to celebrations", validity: "Valid through 28 February", code: "FESTIVEWAY", tone: "bg-[#edf5ff]", icon: TrainFront },
  { category: "Hotel", title: "Stay a little longer and unwind", validity: "Valid through 31 March", code: "RESTEASY", tone: "bg-[#f3efff]", icon: BedDouble },
];

const filterOptions = ["All", "Bus", "Train", "Hotel"] as const;
type OfferFilter = (typeof filterOptions)[number];

export function OffersSection() {
  const [filter, setFilter] = useState<OfferFilter>("All");
  const { ref: revealRef, className: revealClassName } = useSectionReveal();
  const visibleOffers = filter === "All" ? offers : offers.filter((offer) => offer.category === filter);
  return <section aria-labelledby="offers-title" className={cn("mx-auto max-w-7xl scroll-mt-24 px-page py-10 sm:py-14 lg:py-16", revealClassName)} id="offers" ref={revealRef}>
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
      <div><p className="mb-1.5 text-xs font-bold tracking-[0.14em] text-brand uppercase">A little extra for the road</p><h2 className="text-2xl font-extrabold tracking-[-0.045em] text-foreground sm:text-3xl" id="offers-title">Offers for you</h2></div>
      <a className="inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-sm font-semibold text-brand transition-colors hover:bg-brand-soft" href="#offers-grid">View more <ChevronRight aria-hidden="true" className="size-4" /></a>
    </div>
    <div aria-label="Filter offers" className="mb-5 flex gap-2 overflow-x-auto pb-1" role="group">
      {filterOptions.map((option) => <button aria-pressed={filter === option} className={cn("min-h-10 shrink-0 rounded-xl border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", filter === option ? "border-brand/20 bg-brand-soft text-brand" : "border-border bg-white text-muted-foreground hover:border-brand/30 hover:text-brand")} key={option} onClick={() => setFilter(option)} type="button">{option}</button>)}
    </div>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" id="offers-grid" aria-live="polite">
      {visibleOffers.map(({ category, title, validity, code, tone, icon: Icon }, index) => <Card className={cn("group relative min-h-56 overflow-hidden rounded-3xl border-0 p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-5", tone)} key={code} style={{ animationDelay: `${index * 55}ms` }}>
        <span aria-hidden="true" className="absolute -right-8 -top-10 size-32 rounded-full border-[18px] border-white/40 transition-transform duration-500 group-hover:scale-110" />
        <div className="relative flex h-full flex-col"><Badge className="w-fit rounded-lg bg-white/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand shadow-none">{category}</Badge>
          <div className="mt-5 flex items-start gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/85 text-brand shadow-sm"><Icon aria-hidden="true" className="size-5" /></span><h3 className="max-w-[14rem] text-lg leading-6 font-extrabold tracking-tight text-foreground">{title}</h3></div>
          <p className="mt-3 text-xs font-medium text-muted-foreground">{validity}</p>
          <div className="mt-auto flex items-center justify-between gap-2 pt-5"><span className="inline-flex min-h-10 items-center gap-2 rounded-full border border-dashed border-brand/25 bg-white/70 px-3 text-[11px] font-bold tracking-wide text-foreground"><Ticket aria-hidden="true" className="size-3.5 text-brand" />{code}</span><a aria-label={`Use ${code} offer`} className="grid size-10 place-items-center rounded-full bg-white text-brand shadow-sm transition-transform hover:translate-x-0.5" href="#search-buses"><ArrowRight aria-hidden="true" className="size-4" /></a></div>
        </div>
      </Card>)}
    </div>
    <p className="mt-3 text-xs text-muted-foreground">RajBus demo offers. Mock codes are for display only.</p>
  </section>;
}

export function FestivalTrainStrip() {
  const [notice, setNotice] = useState("");
  const { ref: revealRef, className: revealClassName } = useSectionReveal();
  return <section aria-labelledby="festival-title" className={cn("mx-auto max-w-7xl scroll-mt-24 px-page pb-10 sm:pb-14", revealClassName)} id="festival-trains" ref={revealRef}>
    <div className="relative overflow-hidden rounded-3xl border border-orange-100 bg-gradient-to-r from-[#fff1e2] via-[#fff9f1] to-[#fdf0ee] p-5 shadow-card sm:p-7 lg:p-8">
      <span aria-hidden="true" className="absolute -right-16 -top-24 size-64 rounded-full border-[36px] border-orange-200/30" />
      <div className="relative grid items-center gap-5 lg:grid-cols-[1fr_auto_auto] lg:gap-8">
        <div className="flex items-start gap-3"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-brand shadow-sm"><TrainFront aria-hidden="true" className="size-6" /></span><div><p className="text-xs font-bold tracking-[0.13em] text-brand uppercase">Make the season a journey</p><h2 className="mt-1 text-xl font-extrabold tracking-tight text-foreground sm:text-2xl" id="festival-title">Book trains for festivals</h2><p className="mt-1 text-sm text-muted-foreground">Take the easy way to meet up with your favourite people.</p></div></div>
        <div className="flex flex-wrap items-center gap-2"><span className="mr-1 text-sm text-foreground">Save with code <strong className="font-extrabold text-brand">MEETONTHEROAD</strong></span><span className="rounded-xl border border-brand/15 bg-white/80 px-3 py-2 text-center"><span className="block text-xs font-bold text-foreground">Jan 10–20</span><span className="mt-0.5 block text-[10px] text-muted-foreground">Winter break</span></span><span className="rounded-xl border border-orange-300/60 bg-white/80 px-3 py-2 text-center"><span className="block text-xs font-bold text-foreground">Mar 10–18</span><span className="mt-0.5 block text-[10px] text-muted-foreground">Spring gathering</span></span></div>
        <Button className="h-11 rounded-full bg-brand-gradient px-5 text-xs font-bold text-white shadow-sm hover:shadow-md sm:text-sm" onClick={() => setNotice("Train reservations are shown as a preview. The RajBus demo focuses on bus booking.")} type="button">Book trains now <ArrowRight aria-hidden="true" className="size-4" /></Button>
      </div>
      {notice ? <p className="relative mt-4 text-xs font-medium text-muted-foreground" role="status">{notice} <button className="ml-1 underline underline-offset-2" onClick={() => setNotice("")} type="button">Dismiss</button></p> : null}
    </div>
  </section>;
}

const newFeatures = [
  { icon: CircleCheck, title: "Free cancellation", body: "Plans can change. Flexible choices help you book with more confidence.", tone: "bg-[#fff1ee] text-[#9e3425]", iconTone: "bg-white" },
  { icon: CalendarDays, title: "Flexi ticket", body: "Keep your options open with more room to adjust your travel plans.", tone: "bg-[#eef5ff] text-[#244c7a]", iconTone: "bg-white" },
  { icon: BadgeCheck, title: "Premium service", body: "Find thoughtful touches and a more comfortable trip on select routes.", tone: "bg-[#f3efff] text-[#5b3d91]", iconTone: "bg-white" },
  { icon: BriefcaseBusiness, title: "Business travel", body: "Make work trips easier with clear details and a smoother booking flow.", tone: "bg-[#edf7f2] text-[#236448]", iconTone: "bg-white" },
];

export function WhatsNewSection() {
  const { ref: revealRef, className: revealClassName } = useSectionReveal();
  return <section aria-labelledby="whats-new-title" className={cn("mx-auto max-w-7xl scroll-mt-24 px-page py-10 sm:py-14 lg:py-16", revealClassName)} id="whats-new" ref={revealRef}>
    <div className="mb-6"><p className="mb-1.5 text-xs font-bold tracking-[0.14em] text-brand uppercase">Little upgrades for every journey</p><h2 className="text-2xl font-extrabold tracking-[-0.045em] text-foreground sm:text-3xl" id="whats-new-title">What&apos;s new</h2></div>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{newFeatures.map(({ icon: Icon, title, body, tone, iconTone }, index) => <Card className={cn("group relative min-h-56 overflow-hidden rounded-3xl border-0 p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-6", tone)} key={title} style={{ animationDelay: `${index * 50}ms` }}>
      <span aria-hidden="true" className="absolute -right-9 -bottom-16 size-36 rounded-full bg-white/45 transition-transform duration-500 group-hover:scale-110" />
      <div className="relative"><span className={cn("grid size-12 place-items-center rounded-2xl shadow-sm", iconTone)}><Icon aria-hidden="true" className="size-5" /></span><h3 className="mt-4 text-lg font-extrabold tracking-tight">{title}</h3><p className="mt-2 min-h-[3rem] text-sm leading-6 opacity-80">{body}</p><a className="mt-4 inline-flex min-h-10 items-center gap-1 rounded-lg text-xs font-bold transition-all hover:gap-2" href="#search-buses">Know more <ArrowRight aria-hidden="true" className="size-3.5" /></a></div>
    </Card>)}</div>
  </section>;
}

const partners = [
  { name: "Aravalli Lines", rating: "4.7", services: "120+", color: "bg-[#fff1e8] text-[#a64b24]", icon: BusFront },
  { name: "Maru Express", rating: "4.6", services: "85+", color: "bg-[#eef3ff] text-[#35558d]", icon: Sparkles },
  { name: "Kesar Roadways", rating: "4.8", services: "64+", color: "bg-[#fdf1f3] text-[#a3324a]", icon: Heart },
  { name: "Pink City Travels", rating: "4.5", services: "92+", color: "bg-[#f2efff] text-[#5f4b99]", icon: ShieldCheck },
];

export function PartnerSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const { ref: revealRef, className: revealClassName } = useSectionReveal();
  function moveRail(direction: -1 | 1) { railRef.current?.scrollBy({ left: direction * 320, behavior: "smooth" }); }
  return <section aria-labelledby="partners-title" className={cn("mx-auto max-w-7xl scroll-mt-24 px-page py-10 sm:py-14 lg:py-16", revealClassName)} id="bus-partners" ref={revealRef}>
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="mb-1.5 text-xs font-bold tracking-[0.14em] text-brand uppercase">Good people behind the wheel</p><h2 className="text-2xl font-extrabold tracking-[-0.045em] text-foreground sm:text-3xl" id="partners-title">Our Bus Partners</h2><p className="mt-2 text-sm text-muted-foreground">A few of the fictional operators in our demo network.</p></div>
      <div className="hidden gap-2 sm:flex"><button aria-label="Scroll partners left" className="grid size-11 place-items-center rounded-full border border-border bg-white text-foreground shadow-sm transition-colors hover:border-brand/30 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => moveRail(-1)} type="button"><ArrowLeft aria-hidden="true" className="size-4" /></button><button aria-label="Scroll partners right" className="grid size-11 place-items-center rounded-full border border-border bg-white text-foreground shadow-sm transition-colors hover:border-brand/30 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => moveRail(1)} type="button"><ArrowRight aria-hidden="true" className="size-4" /></button></div>
    </div>
    <div className="-mx-4 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] sm:mx-0 sm:px-0" ref={railRef} tabIndex={0} aria-label="Bus partner cards" role="region"><div className="flex w-max gap-3 sm:gap-4">{partners.map(({ name, rating, services, color, icon: Icon }) => <Card className="w-[min(82vw,19rem)] overflow-hidden rounded-3xl border-border/80 p-0 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:w-[19rem]" key={name}>
      <div className="flex items-center gap-3 p-4 sm:p-5"><span className={cn("grid size-12 shrink-0 place-items-center rounded-2xl", color)}><Icon aria-hidden="true" className="size-5" /></span><div className="min-w-0 flex-1"><h3 className="truncate text-sm font-extrabold text-foreground">{name}</h3><p className="mt-1 text-xs text-muted-foreground">Intercity bus operator</p></div><Badge className="shrink-0 gap-1 rounded-lg bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-800 shadow-none"><Star aria-hidden="true" className="size-3 fill-current" />{rating}</Badge></div>
      <div className="border-t border-border px-4 py-3 sm:px-5"><p className="text-sm font-semibold text-foreground">{services} services</p><p className="mt-1 text-xs text-muted-foreground">Across popular regional routes</p></div>
      <div className="mx-4 mb-4 flex min-h-10 items-center gap-2 rounded-xl bg-muted px-3 text-[11px] font-semibold text-muted-foreground sm:mx-5"><span className="grid size-6 place-items-center rounded-lg bg-white text-brand"><BusFront aria-hidden="true" className="size-3.5" /></span><span>Official booking partner</span><Check aria-hidden="true" className="ml-auto size-3.5 text-emerald-700" /></div>
    </Card>)}</div></div>
    <div className="mt-2 flex justify-center gap-3 sm:hidden"><button aria-label="Scroll partners left" className="grid size-11 place-items-center rounded-full border border-border bg-white" onClick={() => moveRail(-1)} type="button"><ArrowLeft aria-hidden="true" className="size-4" /></button><button aria-label="Scroll partners right" className="grid size-11 place-items-center rounded-full border border-border bg-white" onClick={() => moveRail(1)} type="button"><ArrowRight aria-hidden="true" className="size-4" /></button></div>
  </section>;
}

const testimonials = [
  { quote: "The booking was clear from start to finish, and finding my pickup point was easy.", name: "Ananya Mehta", since: "2022" },
  { quote: "I found a comfortable overnight option and reached my weekend plans right on time.", name: "Rohan Saini", since: "2021" },
  { quote: "A simple way to compare rides. I had my seat picked out in just a few minutes.", name: "Mira Joshi", since: "2023" },
];

export function TestimonialsSection() {
  const { ref: revealRef, className: revealClassName } = useSectionReveal();
  return <section aria-labelledby="testimonials-title" className={cn("mx-auto max-w-7xl px-page py-10 sm:py-14 lg:py-16", revealClassName)} ref={revealRef}>
    <div className="mb-6"><p className="mb-1.5 text-xs font-bold tracking-[0.14em] text-brand uppercase">Kind words from the road</p><h2 className="text-2xl font-extrabold tracking-[-0.045em] text-foreground sm:text-3xl" id="testimonials-title">Travel stories, shared</h2><p className="mt-2 text-sm text-muted-foreground">Sample notes from the RajBus demo community.</p></div>
    <div className="grid gap-3 md:grid-cols-3">{testimonials.map(({ quote, name, since }, index) => <Card className="flex min-h-48 flex-col rounded-3xl border-border/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-6" key={name}>
      <Quote aria-hidden="true" className={cn("size-6", index === 1 ? "text-orange-500" : "text-brand")} /><p className="mt-4 flex-1 text-sm leading-6 text-foreground">“{quote}”</p><div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4"><div><p className="text-sm font-bold text-foreground">{name}</p><p className="mt-0.5 text-xs text-muted-foreground">RajBus customer since {since}</p></div><span aria-label="5 out of 5 stars" className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800"><Star aria-hidden="true" className="size-3 fill-current" />5.0</span></div>
    </Card>)}</div>
  </section>;
}

export function AppDownloadBanner() {
  const { ref: revealRef, className: revealClassName } = useSectionReveal();
  return <section aria-labelledby="download-title" className={cn("mx-auto max-w-7xl px-page pb-12 pt-4 sm:pb-16 lg:pb-20", revealClassName)} ref={revealRef}>
    <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-[#18232c] text-white shadow-[0_20px_55px_-25px_rgba(15,23,42,.5)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden"><div className="absolute inset-0 bg-gradient-to-r from-[#18232c] via-[#18232c]/90 to-[#243b3c]/50" /><div className="absolute -bottom-28 left-[24%] h-64 w-[65%] -rotate-6 rounded-[50%] bg-emerald-900/40 blur-[2px]" /><div className="absolute -bottom-36 left-[38%] h-56 w-[68%] rotate-6 rounded-[50%] bg-[#355d4d]/50" /><div className="absolute right-[10%] top-0 size-64 rounded-full bg-orange-400/10 blur-3xl" /><div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:19px_19px]" /></div>
      <div className="relative grid gap-7 p-6 sm:p-9 lg:grid-cols-[1.05fr_1.45fr] lg:items-center lg:gap-10 lg:p-12">
        <div><Badge className="gap-1.5 rounded-full border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-wide text-white shadow-none"><WalletCards aria-hidden="true" className="size-3.5" /> A little more value</Badge><h2 className="mt-4 max-w-lg text-3xl leading-tight font-extrabold tracking-[-0.045em] sm:text-4xl" id="download-title">Grab 10% off now</h2><p className="mt-2 max-w-md text-sm leading-6 text-white/75 sm:text-base">Get the RajBus app preview and keep your next trip close at hand.</p><div className="mt-5 flex flex-wrap gap-2"><a className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/20" href="#download-title">Google Play <ArrowRight aria-hidden="true" className="ml-2 size-3.5" /></a><a className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/20" href="#download-title">App Store <ArrowRight aria-hidden="true" className="ml-2 size-3.5" /></a></div></div>
        <div className="grid grid-cols-[1fr_auto] items-center gap-4 rounded-2xl border border-white/10 bg-black/20 p-4 backdrop-blur-sm sm:grid-cols-[1fr_1fr_auto] sm:gap-5 sm:p-5">
          <div className="space-y-3"><div className="flex items-center gap-2"><span className="grid size-9 place-items-center rounded-xl bg-white/10"><Star aria-hidden="true" className="size-4 fill-amber-300 text-amber-300" /></span><div><p className="text-lg font-extrabold leading-5">4.8 <span className="text-xs font-medium text-white/60">/ 5</span></p><p className="text-[10px] text-white/65">Sample app rating</p></div></div><div className="flex items-center gap-2"><span className="grid size-9 place-items-center rounded-xl bg-white/10"><Luggage aria-hidden="true" className="size-4 text-orange-200" /></span><div><p className="text-sm font-bold">1M+ trips</p><p className="text-[10px] text-white/65">Demo downloads count</p></div></div></div>
          <div className="hidden h-16 w-px bg-white/15 sm:block" aria-hidden="true" />
          <div aria-label="QR placeholder" className="grid size-24 place-items-center rounded-xl border border-dashed border-white/40 bg-white/5 p-2 text-center sm:size-28"><div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-white/15"><Wifi aria-hidden="true" className="size-5 text-orange-200" /><span className="mt-1 text-[9px] font-bold tracking-wide text-white/80">APP PREVIEW</span><span className="mt-1 text-[8px] text-white/55">QR placeholder</span></div></div>
        </div>
      </div>
    </div>
  </section>;
}
