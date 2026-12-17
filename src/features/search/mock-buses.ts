import type { BusResult } from "./types";

export const mockBuses: BusResult[] = [
  { id: "rb-101", operator: "PinkCity Mobility", name: "PinkCity Express", type: "AC Sleeper", from: "Jaipur", to: "Udaipur", departure: "21:15", arrival: "04:00", durationMinutes: 405, rating: 4.7, price: 649, seatsLeft: 8 },
  { id: "rb-102", operator: "DesertLine Coaches", name: "Desert Star", type: "AC Seater", from: "Jaipur", to: "Udaipur", departure: "07:30", arrival: "14:45", durationMinutes: 435, rating: 4.4, price: 529, seatsLeft: 12 },
  { id: "rb-103", operator: "Royal Rajasthan Travels", name: "Royal Sleeper", type: "AC Sleeper", from: "Jaipur", to: "Udaipur", departure: "22:00", arrival: "05:30", durationMinutes: 450, rating: 4.8, price: 799, seatsLeft: 5 },
  { id: "rb-104", operator: "Mewar Roadways", name: "Mewar Comfort", type: "Non-AC Sleeper", from: "Jaipur", to: "Udaipur", departure: "20:45", arrival: "04:15", durationMinutes: 450, rating: 4.1, price: 449, seatsLeft: 16 },
  { id: "rb-105", operator: "Aravali Travels", name: "Aravali Volvo", type: "AC Seater", from: "Jaipur", to: "Udaipur", departure: "15:00", arrival: "22:10", durationMinutes: 430, rating: 4.6, price: 599, seatsLeft: 6 },
  { id: "rb-106", operator: "PinkCity Mobility", name: "PinkCity Night Rider", type: "AC Sleeper", from: "Jaipur", to: "Delhi", departure: "22:30", arrival: "04:30", durationMinutes: 360, rating: 4.7, price: 699, seatsLeft: 9 },
  { id: "rb-107", operator: "North Star Coaches", name: "North Star Deluxe", type: "AC Seater", from: "Jaipur", to: "Delhi", departure: "06:15", arrival: "12:00", durationMinutes: 345, rating: 4.3, price: 549, seatsLeft: 14 },
  { id: "rb-108", operator: "RoadTrip India", name: "RoadTrip Executive", type: "Non-AC Seater", from: "Jaipur", to: "Delhi", departure: "13:40", arrival: "20:00", durationMinutes: 380, rating: 3.9, price: 399, seatsLeft: 18 },
  { id: "rb-109", operator: "Royal Rajasthan Travels", name: "Royal Nightline", type: "AC Sleeper", from: "Jaipur", to: "Delhi", departure: "23:10", arrival: "05:15", durationMinutes: 365, rating: 4.9, price: 899, seatsLeft: 4 },
  { id: "rb-110", operator: "Marwar Express", name: "Marwar Superfast", type: "AC Seater", from: "Jaipur", to: "Jodhpur", departure: "08:00", arrival: "13:45", durationMinutes: 345, rating: 4.5, price: 479, seatsLeft: 11 },
  { id: "rb-111", operator: "DesertLine Coaches", name: "Desert Moon Sleeper", type: "Non-AC Sleeper", from: "Jaipur", to: "Jodhpur", departure: "21:30", arrival: "03:45", durationMinutes: 375, rating: 4.2, price: 429, seatsLeft: 7 },
  { id: "rb-112", operator: "Western Route Travels", name: "Western Crown", type: "AC Sleeper", from: "Jodhpur", to: "Ahmedabad", departure: "20:20", arrival: "05:10", durationMinutes: 530, rating: 4.6, price: 849, seatsLeft: 10 },
  { id: "rb-113", operator: "Mewar Roadways", name: "Mewar Link", type: "AC Seater", from: "Udaipur", to: "Jodhpur", departure: "09:10", arrival: "14:25", durationMinutes: 315, rating: 4.4, price: 459, seatsLeft: 13 },
  { id: "rb-114", operator: "Aravali Travels", name: "Aravali Night Coach", type: "Non-AC Sleeper", from: "Udaipur", to: "Jodhpur", departure: "22:15", arrival: "04:00", durationMinutes: 345, rating: 4.0, price: 379, seatsLeft: 15 },
  { id: "rb-115", operator: "Ajmer Roadlines", name: "Ajmer Roadliner", type: "Non-AC Seater", from: "Ajmer", to: "Jaipur", departure: "16:20", arrival: "19:15", durationMinutes: 175, rating: 3.8, price: 249, seatsLeft: 20 },
];
