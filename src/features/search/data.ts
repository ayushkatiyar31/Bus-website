export type City = {
  name: string;
  code: string;
  region: string;
};

export type PopularRoute = {
  from: string;
  to: string;
  duration: string;
  startingFare: number;
  tag: string;
};

export type Promotion = {
  title: string;
  description: string;
  code: string;
  detail: string;
  highlight: string;
  tone: "brand" | "peach" | "night";
};

export const cities: City[] = [
  { name: "Jaipur", code: "JAI", region: "Rajasthan" },
  { name: "Udaipur", code: "UDR", region: "Rajasthan" },
  { name: "Jodhpur", code: "JDH", region: "Rajasthan" },
  { name: "Jaisalmer", code: "JSA", region: "Rajasthan" },
  { name: "Ajmer", code: "AII", region: "Rajasthan" },
  { name: "Kota", code: "KOT", region: "Rajasthan" },
  { name: "Delhi", code: "DEL", region: "Delhi NCR" },
  { name: "Ahmedabad", code: "AMD", region: "Gujarat" },
];

export const popularRoutes: PopularRoute[] = [
  { from: "Jaipur", to: "Delhi", duration: "5h 30m", startingFare: 399, tag: "Most travelled" },
  { from: "Jaipur", to: "Udaipur", duration: "6h 45m", startingFare: 499, tag: "Overnight favourite" },
  { from: "Jodhpur", to: "Ahmedabad", duration: "8h 10m", startingFare: 599, tag: "Great value" },
];

export const promotions: Promotion[] = [
  {
    title: "Your first ride, on us",
    description: "A little welcome treat for your first Raj Bus booking.",
    code: "HELLO10",
    detail: "Save 10% on your first trip",
    highlight: "10% OFF",
    tone: "brand",
  },
  {
    title: "Make it a weekend",
    description: "More time away, less to spend getting there.",
    code: "WEEKEND",
    detail: "Save up to ₹150 on weekend rides",
    highlight: "UP TO ₹150 OFF",
    tone: "peach",
  },
  {
    title: "Good trips are better shared",
    description: "Bring your favourite travel buddy along for less.",
    code: "TRAVELTOGETHER",
    detail: "Save 12% when you book two seats",
    highlight: "12% OFF TWO SEATS",
    tone: "night",
  },
];
