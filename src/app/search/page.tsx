import { SearchResults } from "@/features/search/components/search-results";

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

  return <SearchResults key={`${from}:${to}:${date}`} initialSearch={{ from, to, date }} />;
}
