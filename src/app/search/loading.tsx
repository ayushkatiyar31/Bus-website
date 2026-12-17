import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function ResultCardSkeleton() {
  return (
    <Card aria-hidden="true" className="rounded-2xl p-4 shadow-card sm:p-5">
      <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
        <div className="flex flex-1 items-start gap-3"><Skeleton className="size-10 shrink-0 rounded-xl" /><div className="flex-1 space-y-2"><Skeleton className="h-4 w-40 max-w-full" /><Skeleton className="h-3 w-28" /><Skeleton className="h-5 w-20 rounded-md" /></div></div>
        <Skeleton className="h-7 w-14 rounded-md" />
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-5"><Skeleton className="h-7 w-24 max-w-full" /><Skeleton className="h-9 w-20 rounded-full" /><Skeleton className="ml-auto h-7 w-24 max-w-full" /></div>
      <div className="flex items-center justify-between border-t border-border pt-4"><Skeleton className="h-4 w-24" /><Skeleton className="h-10 w-32 rounded-xl" /></div>
    </Card>
  );
}

export default function SearchLoading() {
  return (
    <main aria-busy="true" aria-label="Loading bus results" className="min-h-screen bg-[#f7f8fa]">
      <header className="sticky top-0 z-40 border-b border-border bg-white/95 px-page py-3 shadow-sm backdrop-blur-xl">
        <div className="mx-auto max-w-7xl">
          <div className="mb-3 flex items-center justify-between"><Skeleton className="h-8 w-28 rounded-lg" /><Skeleton className="h-4 w-24" /></div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-[1fr_auto_1fr_1fr_auto]">
            <Skeleton className="h-10 rounded-lg" /><Skeleton className="hidden size-9 sm:block" /><Skeleton className="h-10 rounded-lg" /><Skeleton className="h-10 rounded-lg" /><Skeleton className="col-span-2 h-10 rounded-lg sm:col-span-1" />
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-page py-7">
        <div className="mb-7 space-y-3"><Skeleton className="h-3 w-36" /><Skeleton className="h-8 w-80 max-w-full" /><Skeleton className="h-4 w-48" /></div>
        <div className="grid items-start gap-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <Card aria-hidden="true" className="hidden space-y-5 rounded-2xl p-5 lg:block"><Skeleton className="h-5 w-28" /><Skeleton className="h-px w-full" />{Array.from({ length: 4 }, (_, index) => <div className="space-y-3" key={index}><Skeleton className="h-4 w-32" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-4/5" /></div>)}</Card>
          <div className="space-y-4"><div className="flex justify-between"><Skeleton className="h-4 w-28" /><Skeleton className="h-10 w-36 rounded-xl" /></div>{Array.from({ length: 3 }, (_, index) => <ResultCardSkeleton key={index} />)}</div>
        </div>
      </div>
    </main>
  );
}
