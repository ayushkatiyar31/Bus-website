import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BusFront, MapPinOff } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This stop is not on the Raj Bus route. Return home to plan your next trip.",
};

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f7f8fa] px-4 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-border bg-white p-6 text-center shadow-card sm:p-9">
        <Link aria-label="Raj Bus home" className="mx-auto mb-8 inline-flex items-center gap-2 text-lg font-extrabold tracking-tight text-foreground" href="/">
          <span className="bg-brand-gradient grid size-10 place-items-center rounded-xl text-white shadow-sm"><BusFront aria-hidden="true" className="size-5" /></span>
          Raj <span className="-ml-2 text-brand">Bus</span>
        </Link>
        <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand"><MapPinOff aria-hidden="true" className="size-7" /></span>
        <p className="text-xs font-bold tracking-[0.14em] text-brand uppercase">404 · Wrong turn</p>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">This stop isn’t on our route</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">That page may have moved. Head back and plan a different ride.</p>
        <Button asChild className="mt-6 h-11 rounded-xl px-5"><Link href="/"><ArrowLeft aria-hidden="true" className="size-4" /> Back to Raj Bus</Link></Button>
      </div>
    </main>
  );
}
