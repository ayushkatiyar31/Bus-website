import type { Metadata } from "next";
import { SearchResults } from "@/features/search/components/search-results";

export const metadata: Metadata = {
  title: "Bus search results",
  description: "Compare Raj Bus routes, timings, fares and seats to find the right bus for your trip.",
};

type SearchPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const from = firstValue(params.from);
  const to = firstValue(params.to);
  const date = firstValue(params.date);
  const busId = firstValue(params.busId);
  const seats = firstValue(params.seats);
  const boarding = firstValue(params.boarding);
  const dropping = firstValue(params.dropping);

  return (
    <SearchResults
      key={`${from}:${to}:${date}`}
      initialSearch={{ from, to, date }}
      initialSelection={{
        busId,
        seatIds: seats ? seats.split(",").filter(Boolean) : [],
        boardingPointId: boarding,
        droppingPointId: dropping,
      }}
    />
  );
}
