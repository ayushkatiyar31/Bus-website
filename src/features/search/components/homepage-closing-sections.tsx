"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, BusFront, ChevronDown, Facebook, Instagram, Linkedin, MessageCircleQuestion, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const benefits = [
  ["Free Cancellation", "Choose eligible trips that let you cancel when your plans change."],
  ["Flexi Ticket", "Keep room to adjust your journey on selected services."],
  ["Earn Rewards", "Explore demo reward ideas as you plan your next ride."],
  ["Booking for Women", "Use the optional preference to explore women-friendly seat choices."],
  ["Premium Operators", "Compare operators with comfort features and clear service details."],
  ["24/7 Support", "Find help for common questions at any time in the booking flow."],
  ["Instant Refund", "Eligible cancellations can show refund progress without extra steps."],
  ["Live Bus Tracking", "Check trip updates and keep an eye on your ride where tracking is available."],
];

const bookingSteps = [
  "Choose your departure city, destination, and travel date.",
  "Compare available services by departure time, duration, and fare.",
  "Open a service to review its amenities and trip information.",
  "Select your seats and choose boarding and dropping points.",
  "Enter each traveller's details and your contact information.",
  "Review the fare summary and confirm that the trip details are right.",
  "Complete the demo payment step and keep the confirmation handy.",
];

const faqCategories = ["General", "Ticket-related", "Payment", "Cancellation & Refund"] as const;
type FaqCategory = (typeof faqCategories)[number];
type FaqItem = { question: string; answer: string };

const faqContent: Record<FaqCategory, FaqItem[]> = {
  General: [
    { question: "How do I find buses for my route?", answer: "Choose your starting city, destination, and journey date in the search card, then select Search buses to view matching services." },
    { question: "Can I compare departure times before booking?", answer: "Yes. Search results show departure and arrival times, trip duration, service type, rating, and fare so you can compare options." },
    { question: "Can I book a seat for a future date?", answer: "The demo lets you choose an upcoming date in the search form. Available dates and trips are sample data." },
    { question: "Do I need an account to explore trips?", answer: "No account is needed to browse the demo. Account actions show a preview message because no sign-in service is connected." },
    { question: "Where can I see bus amenities?", answer: "Open View Seats on a service and choose the Amenities tab to see its sample onboard features." },
    { question: "Can I select my boarding point?", answer: "Yes. In the seat panel, choose a boarding and dropping point before continuing to the passenger form." },
  ],
  "Ticket-related": [
    { question: "Where can I review my ticket after booking?", answer: "The success page shows a printable ticket summary with the route, selected seats, and passenger details." },
    { question: "Can I choose more than one seat?", answer: "Yes. The seat selection demo allows up to six seats in one booking." },
    { question: "What passenger details are needed?", answer: "Add a name, age, and gender for each selected seat, plus an email address and a 10-digit phone number." },
    { question: "Can I correct a passenger name?", answer: "Review passenger details on the booking page before continuing. This demo does not connect to a live ticketing service." },
    { question: "How do I find my boarding location?", answer: "Open Boarding & Dropping in the seat panel to view sample stops and their departure times." },
    { question: "What if I cannot find a route?", answer: "Return to search and try another city pair or travel date. The available services are mock data for this demo." },
  ],
  Payment: [
    { question: "Which payment methods are available?", answer: "The RajBus demo shows the review and confirmation flow only; it does not collect payment details or process a charge." },
    { question: "Why is a fare breakdown shown?", answer: "The booking summary separates the sample base fare, GST, convenience fee, and total before the demo confirmation step." },
    { question: "Will I be charged when I continue?", answer: "No. Continuing completes a mock flow and does not contact a payment provider." },
    { question: "What should I do if a payment appears incomplete?", answer: "Since payments are not connected in this demo, no transaction is created. You can return to search and try another sample trip." },
    { question: "Are taxes included in the displayed total?", answer: "The booking summary displays sample GST and fees as separate line items so you can see how the total is calculated." },
    { question: "Can I use a coupon code?", answer: "Offer cards include mock codes for the visual demo. They are not applied to the booking fare." },
  ],
  "Cancellation & Refund": [
    { question: "How can I cancel a booked ticket?", answer: "The demo does not create live reservations. Use the cancellation option in the footer to view a preview message." },
    { question: "When would a refund arrive?", answer: "Refund timing depends on the operator and payment provider in a real booking. This demo does not process payments or refunds." },
    { question: "Does every trip allow free cancellation?", answer: "Cancellation terms can vary by operator and trip. Review the sample cancellation policy in Bus Info before booking." },
    { question: "Can I cancel only one seat?", answer: "Partial cancellation rules depend on the service. The current demo does not issue live tickets or handle cancellations." },
    { question: "Can I change my travel date instead?", answer: "Date changes depend on the operator's ticket rules. The sample Flexi Ticket card illustrates a possible flexible option." },
    { question: "Where can I ask for cancellation help?", answer: "Use Help in the navigation or footer to see the RajBus demo notice. No support team is connected yet." },
  ],
};

const popularRoutes = ["Jaipur to Udaipur", "Jaipur to Delhi", "Jodhpur to Ahmedabad", "Kota to Jaipur", "Ajmer to Delhi", "Udaipur to Ahmedabad"];
const popularCities = ["Jaipur", "Udaipur", "Jodhpur", "Delhi", "Ahmedabad", "Kota", "Ajmer", "Jaisalmer"];
const popularOperators = ["Aravalli Lines", "Maru Express", "Kesar Roadways", "Pink City Travels", "Desert Dawn Coaches", "Lakeview Transit"];

function useReveal() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.unobserve(element);
      }
    }, { threshold: 0.06, rootMargin: "0px 0px -5% 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return {
    ref,
    className: cn("transition-[opacity,transform] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none", visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"),
  };
}

export function SeoContentSection() {
  const { ref, className } = useReveal();
  return <section aria-labelledby="seo-title" className={cn("mx-auto max-w-7xl px-page py-10 sm:py-14", className)} ref={ref}>
    <div className="mx-auto max-w-4xl space-y-8 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
      <div>
        <h2 className="text-xl font-extrabold leading-tight tracking-tight text-foreground sm:text-2xl" id="seo-title">RajBus: India&apos;s Trusted Online Bus Booking Platform</h2>
        <p className="mt-4">RajBus makes it simple to plan a road journey from the first search to the final seat choice. Compare sample services, check trip details, and choose the option that suits your schedule.</p>
        <p className="mt-3">Explore routes across cities, review boarding points, and keep passenger and journey information together in one clear booking flow. The RajBus website is a frontend demo, so all services and offers shown are examples.</p>
      </div>
      <div>
        <h3 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">Why Choose RajBus for Bus Booking?</h3>
        <p className="mt-2">Useful details and flexible choices help make trip planning easier.</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-brand">
          {benefits.map(([label, description]) => <li className="pl-1" key={label}><strong className="font-bold text-foreground">{label}</strong><span> — {description}</span></li>)}
        </ul>
      </div>
      <div>
        <h3 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">How to Book Bus Tickets Online on RajBus?</h3>
        <p className="mt-2">Follow these steps to explore a trip in the RajBus demo.</p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 marker:font-bold marker:text-brand">
          {bookingSteps.map((step) => <li className="pl-1" key={step}>{step}</li>)}
        </ol>
      </div>
      <div>
        <h3 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">Exclusive Offers on RajBus</h3>
        <p className="mt-2">Visit Offers for you to browse sample savings for selected bus trips and travel plans. Promo codes in this demo are illustrative and are not applied to a live booking.</p>
      </div>
    </div>
  </section>;
}

export function RajDealsSection() {
  const { ref, className } = useReveal();
  return <section aria-labelledby="deals-title" className={cn("mx-auto max-w-7xl scroll-mt-24 px-page py-8 sm:py-10", className)} ref={ref}>
    <div className="mx-auto max-w-5xl">
      <p className="mb-1.5 text-xs font-bold tracking-[0.14em] text-brand uppercase">A little extra for the journey</p>
      <h2 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl" id="deals-title">Bus Booking RajDeals</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">Find a sample deal and get inspired for your next trip around India.</p>
      <Card className="mt-5 flex flex-col gap-5 rounded-3xl border-border/80 p-5 shadow-card transition-shadow hover:shadow-card-hover sm:flex-row sm:items-center sm:p-6">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <span aria-hidden="true" className="bg-brand-gradient grid size-12 shrink-0 place-items-center rounded-2xl text-white shadow-sm sm:size-14"><BusFront className="size-6" /></span>
          <div className="min-w-0"><p className="text-base font-extrabold leading-snug tracking-tight text-foreground sm:text-lg">Unlock Exclusive RajDeals! <span className="text-brand">20% OFF</span></p><p className="mt-2 text-xs leading-5 text-muted-foreground sm:text-sm">120+ sample deals <span aria-hidden="true">·</span> 48+ operators <span aria-hidden="true">·</span> 350+ routes</p></div>
        </div>
        <a className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-auto sm:min-w-40" href="#search-buses">Book now <ArrowRight aria-hidden="true" className="size-4" /></a>
      </Card>
    </div>
  </section>;
}

function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
  const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("[role='tab']"));
  const target = event.target instanceof HTMLButtonElement ? event.target : null;
  if (!target) return;
  const current = tabs.indexOf(target);
  let next = current;
  if (event.key === "ArrowRight") next = (current + 1) % tabs.length;
  else if (event.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = tabs.length - 1;
  else return;
  event.preventDefault();
  tabs[next]?.focus();
  tabs[next]?.click();
}

export function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>(faqCategories[0]);
  const [openItem, setOpenItem] = useState<number | null>(null);
  const { ref, className } = useReveal();
  const categoryIndex = faqCategories.indexOf(activeCategory);
  const items = faqContent[activeCategory];

  return <section aria-labelledby="faq-title" className={cn("mx-auto max-w-7xl scroll-mt-24 px-page py-10 sm:py-14", className)} id="faqs" ref={ref}>
    <div className="mx-auto max-w-5xl">
      <p className="mb-1.5 text-xs font-bold tracking-[0.14em] text-brand uppercase">Answers for the road ahead</p>
      <h2 className="text-2xl font-extrabold tracking-[-0.04em] text-foreground sm:text-3xl" id="faq-title">FAQs related to Bus Tickets Booking</h2>
      <div aria-label="FAQ categories" className="mt-5 flex gap-2 overflow-x-auto border-b border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" onKeyDown={handleTabKeyDown} role="tablist">
        {faqCategories.map((category, index) => <button aria-controls={`faq-panel-${index}`} aria-selected={activeCategory === category} className={cn("relative min-h-11 shrink-0 px-3 text-sm font-semibold transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-4", activeCategory === category ? "text-brand" : "text-muted-foreground")} id={`faq-tab-${index}`} key={category} onClick={() => { setActiveCategory(category); setOpenItem(null); }} role="tab" tabIndex={activeCategory === category ? 0 : -1} type="button">{category}{activeCategory === category ? <span aria-hidden="true" className="absolute inset-x-2 bottom-0 h-[3px] rounded-t-full bg-brand-gradient" /> : null}</button>)}
      </div>
      <div aria-labelledby={`faq-tab-${categoryIndex}`} className="divide-y divide-border" id={`faq-panel-${categoryIndex}`} role="tabpanel" tabIndex={0}>
        {items.map(({ question, answer }, index) => {
          const expanded = openItem === index;
          const triggerId = `faq-question-${categoryIndex}-${index}`;
          const answerId = `faq-answer-${categoryIndex}-${index}`;
          return <div className="py-0.5" key={question}>
            <h3><button aria-controls={answerId} aria-expanded={expanded} className="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left text-sm font-semibold leading-6 text-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:min-h-16 sm:text-base" id={triggerId} onClick={() => setOpenItem(expanded ? null : index)} type="button"><span>{question}</span><ChevronDown aria-hidden="true" className={cn("size-5 shrink-0 text-muted-foreground transition-transform duration-200", expanded && "rotate-180 text-brand")} /></button></h3>
            {expanded ? <div aria-labelledby={triggerId} className="pb-4 pr-8 text-sm leading-6 text-muted-foreground sm:pb-5" id={answerId} role="region">{answer}</div> : null}
          </div>;
        })}
      </div>
    </div>
  </section>;
}

type LinkItem = { label: string; href?: string };
type LinkGroup = { title: string; items: LinkItem[] };

const linkGroups: LinkGroup[] = [
  { title: "RajBus", items: [{ label: "About us" }, { label: "Careers" }, { label: "Contact us" }, { label: "Download RajBus App", href: "#download-title" }] },
  { title: "Book", items: [{ label: "Bus Tickets", href: "#search-buses" }, { label: "Hotels" }] },
  { title: "Support & Legal", items: [{ label: "Help & FAQ", href: "#faqs" }, { label: "Terms & Conditions" }, { label: "Privacy policy" }, { label: "User agreement" }, { label: "Report Security Issues" }] },
  { title: "Explore", items: [{ label: "Offers", href: "#offers" }, { label: "Blog" }, { label: "Sitemap" }, { label: "Bus operator registration" }, { label: "Agent registration" }, { label: "Insurance partner" }] },
  { title: "Traveller Tools", items: [{ label: "Cancellation" }, { label: "Print E-Ticket" }] },
  { title: "Apps", items: [{ label: "RajBus", href: "#download-title" }] },
];

function LogoMark() {
  return <a aria-label="RajBus home" className="inline-flex items-center gap-2.5" href="#top"><span aria-hidden="true" className="bg-brand-gradient grid size-10 place-items-center rounded-xl text-white shadow-sm"><BusFront className="size-5" /></span><span className="text-xl font-extrabold tracking-tight text-foreground">Raj<span className="text-brand">Bus</span></span></a>;
}

function FooterLink({ item, onPlaceholder }: { item: LinkItem; onPlaceholder: (label: string) => void }) {
  if (item.href) return <a className="inline-flex min-h-10 items-center py-1 text-sm text-slate-700 transition-colors hover:text-brand focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" href={item.href}>{item.label}</a>;
  return <a className="inline-flex min-h-10 items-center py-1 text-sm text-slate-700 transition-colors hover:text-brand focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" href="#footer-links" onClick={(event) => { event.preventDefault(); onPlaceholder(item.label); }}>{item.label}</a>;
}

function FooterAccordion({ title, items, onPlaceholder }: { title: string; items: string[]; onPlaceholder: (label: string) => void }) {
  return <details className="group border-b border-[#dedee8] py-0.5">
    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden sm:text-base"><span>{title}</span><ChevronDown aria-hidden="true" className="size-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180 group-open:text-brand" /></summary>
    <ul className="grid gap-x-4 pb-4 pl-0 sm:grid-cols-2">{items.map((label) => <li key={label}><FooterLink item={{ label }} onPlaceholder={onPlaceholder} /></li>)}</ul>
  </details>;
}

export function SiteFooter() {
  const [notice, setNotice] = useState("");
  const showPlaceholder = (label: string) => setNotice(`${label} is a preview link in this RajBus demo.`);
  const { ref, className } = useReveal();
  const socialLinks: { label: string; icon: typeof Facebook | null }[] = [
    { label: "Facebook", icon: Facebook },
    { label: "LinkedIn", icon: Linkedin },
    { label: "X", icon: null },
    { label: "Instagram", icon: Instagram },
  ];
  const footerAccordions = [
    { title: "Popular Bus Routes", items: popularRoutes },
    { title: "Popular Cities", items: popularCities },
    { title: "Popular Bus Operators", items: popularOperators },
  ];

  return <footer className={cn("relative scroll-mt-20 bg-[#f3f2f8]", className)} id="help" ref={ref}>
    <div className="mx-auto max-w-7xl px-page pb-6 pt-8 sm:pb-8 sm:pt-10">
      <div className="border-y border-[#dedee8]">
        {footerAccordions.map(({ title, items }) => <FooterAccordion items={items} key={title} onPlaceholder={showPlaceholder} title={title} />)}
      </div>
      <nav aria-label="Footer links" className="grid grid-cols-2 gap-x-5 gap-y-7 py-8 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-6 lg:gap-x-5" id="footer-links">
        {linkGroups.map(({ title, items }) => <div className="min-w-0" key={title}><h2 className="mb-2 text-sm font-extrabold text-slate-900">{title}</h2><ul className="space-y-0.5">{items.map((item) => <li key={item.label}><FooterLink item={item} onPlaceholder={showPlaceholder} /></li>)}</ul></div>)}
      </nav>
      <div className="flex flex-col gap-4 border-t border-[#d8d8e3] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0"><LogoMark /><p className="mt-2 max-w-2xl text-xs leading-5 text-slate-600">RajBus helps make bus trip planning feel clear and comfortable, from choosing a route to settling into your seat.</p></div>
        <div className="flex items-center gap-2" aria-label="RajBus social links">
          {socialLinks.map(({ label, icon: Icon }) => <button aria-label={`RajBus on ${label}`} className="grid size-10 place-items-center rounded-full text-slate-600 transition-colors hover:bg-white hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" key={label} onClick={() => showPlaceholder(`${label} social page`)} type="button">{Icon ? <Icon aria-hidden="true" className="size-[1.15rem]" /> : <svg aria-hidden="true" className="size-[1.1rem]" fill="currentColor" viewBox="0 0 24 24"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.7 5.7 22H2.5l7.3-8.4L1.9 2h6.4l4.5 6.7L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" /></svg>}</button>)}
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-3 border-t border-[#d8d8e3] pt-4 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between"><p>© 2026 RajBus. Demo version. All rights reserved.</p><p>Thoughtful travel, made simple.</p></div>
    </div>
    {notice ? <div aria-live="polite" className="animate-fade-up fixed inset-x-4 bottom-4 z-[70] mx-auto flex max-w-md items-start gap-3 rounded-2xl border border-border bg-white p-4 text-sm text-foreground shadow-popover sm:inset-x-auto sm:right-5" role="status"><MessageCircleQuestion aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" /><p className="flex-1 leading-5">{notice}</p><button aria-label="Dismiss message" className="grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => setNotice("")} type="button"><X aria-hidden="true" className="size-4" /></button></div> : null}
  </footer>;
}

export function HomepageClosingSections() {
  return <>
    <SeoContentSection />
    <RajDealsSection />
    <FaqSection />
    <SiteFooter />
  </>;
}

