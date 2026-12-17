import Link from "next/link";
import { ArrowLeft, BusFront, CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export function InvalidBooking({ message }: { message: string }) {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f7f8fa] px-4 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-border bg-white p-6 text-center shadow-card sm:p-9">
        <Link className="mx-auto mb-8 inline-flex items-center gap-2 text-lg font-extrabold tracking-tight text-foreground" href="/">
          <span className="bg-brand-gradient grid size-9 place-items-center rounded-xl text-white"><BusFront aria-hidden="true" className="size-5" /></span>
          Raj <span className="-ml-2 text-brand">Bus</span>
        </Link>
        <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-amber-50 text-amber-700"><CircleAlert aria-hidden="true" className="size-7" /></span>
        <h1 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">Let’s get your trip back on track</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{message}</p>
        <Button asChild className="mt-6 h-11 rounded-xl px-5">
          <Link href="/"><ArrowLeft aria-hidden="true" className="size-4" /> Back to search</Link>
        </Button>
      </div>
    </main>
  );
}
