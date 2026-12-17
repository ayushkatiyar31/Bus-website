import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type SkeletonProps = ComponentProps<"div">;

function Skeleton({ className, ...props }: SkeletonProps) {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-md bg-muted", className)} {...props} />;
}

export { Skeleton };
export type { SkeletonProps };
