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
