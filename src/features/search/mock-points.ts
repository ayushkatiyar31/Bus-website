export type JourneyPoint = {
  id: string;
  name: string;
  address: string;
  time: string;
};

export type JourneyPoints = {
  boarding: JourneyPoint[];
  dropping: JourneyPoint[];
};

export const mockJourneyPoints: Record<string, JourneyPoints> = {
  "Jaipur-Udaipur": {
    boarding: [
      { id: "jai-gandhi", name: "Sindhi Camp Bus Stand", address: "Station Road, Jaipur", time: "8:45 PM" },
      { id: "jai-durgapura", name: "Durgapura Bus Stop", address: "Tonk Road, near Gopalpura Flyover", time: "9:15 PM" },
      { id: "jai-ajmer-road", name: "200 Feet Bypass", address: "Ajmer Road, Bhankrota", time: "9:40 PM" },
    ],
    dropping: [
      { id: "udaipr-city", name: "Udaipur City Station", address: "Surajpole Circle, Udaipur", time: "4:00 AM" },
      { id: "udaipr-gulab", name: "Gulab Bagh Road", address: "Near Udiapole Circle", time: "4:20 AM" },
      { id: "udaipr-pratap", name: "Pratap Nagar Circle", address: "Airport Road, Udaipur", time: "4:45 AM" },
    ],
  },
  "Jaipur-Delhi": {
    boarding: [
      { id: "del-jai-camp", name: "Sindhi Camp Bus Stand", address: "Station Road, Jaipur", time: "9:45 PM" },
      { id: "del-jai-bypass", name: "Jaipur Delhi Highway", address: "Kukas, Jaipur", time: "10:20 PM" },
    ],
    dropping: [
      { id: "del-kashmere", name: "Kashmere Gate ISBT", address: "Maharana Pratap Inter State Bus Terminal", time: "4:30 AM" },
      { id: "del-majnu", name: "Majnu Ka Tila", address: "Outer Ring Road, Delhi", time: "4:55 AM" },
    ],
  },
  "Jaipur-Jodhpur": {
    boarding: [
      { id: "jdh-jai-camp", name: "Sindhi Camp Bus Stand", address: "Station Road, Jaipur", time: "7:20 AM" },
      { id: "jdh-jai-tonk", name: "Tonk Road Pickup Point", address: "Gopalpura Bypass, Jaipur", time: "7:45 AM" },
    ],
    dropping: [
      { id: "jdh-puliya", name: "Paota Bus Stand", address: "Paota Circle, Jodhpur", time: "1:45 PM" },
      { id: "jdh-station", name: "Jodhpur Railway Station", address: "Station Road, Jodhpur", time: "2:00 PM" },
    ],
  },
  "Jodhpur-Ahmedabad": {
    boarding: [
      { id: "amd-paota", name: "Paota Bus Stand", address: "Paota Circle, Jodhpur", time: "7:50 PM" },
      { id: "amd-railway", name: "Jodhpur Railway Station", address: "Station Road, Jodhpur", time: "8:10 PM" },
    ],
    dropping: [
      { id: "amd-geeta", name: "Geeta Mandir Bus Stand", address: "Central Bus Station, Ahmedabad", time: "5:10 AM" },
      { id: "amd-satellite", name: "Satellite Bus Stop", address: "Mansi Circle, Ahmedabad", time: "5:35 AM" },
    ],
  },
  "Udaipur-Jodhpur": {
    boarding: [
      { id: "udaipr-suraj", name: "Surajpole Circle", address: "Surajpole, Udaipur", time: "8:40 AM" },
      { id: "udaipr-udiyapole", name: "Udiapole Bus Stand", address: "Udiapole Circle, Udaipur", time: "9:10 AM" },
    ],
    dropping: [
      { id: "jodh-paota", name: "Paota Bus Stand", address: "Paota Circle, Jodhpur", time: "2:25 PM" },
      { id: "jodh-station", name: "Jodhpur Railway Station", address: "Station Road, Jodhpur", time: "2:45 PM" },
    ],
  },
  "Ajmer-Jaipur": {
    boarding: [
      { id: "ajmer-station", name: "Ajmer Bus Stand", address: "Near Ajmer Junction", time: "3:50 PM" },
      { id: "ajmer-bypass", name: "Parbatpura Bypass", address: "National Highway 48, Ajmer", time: "4:20 PM" },
    ],
    dropping: [
      { id: "jaipur-sindhi", name: "Sindhi Camp Bus Stand", address: "Station Road, Jaipur", time: "7:15 PM" },
      { id: "jaipur-durgapura", name: "Durgapura Bus Stop", address: "Tonk Road, Jaipur", time: "7:35 PM" },
    ],
  },
};

export function getJourneyPoints(from: string, to: string): JourneyPoints {
  return mockJourneyPoints[`${from}-${to}`] ?? { boarding: [], dropping: [] };
}
