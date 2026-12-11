import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";
import { HOME_MESSAGES } from "@/features/home/home-messages";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function HomeEmptyState() {
  return (
    <section className="mt-2.5 flex flex-col items-center gap-5 px-8 py-20 text-center">
      <div className="flex flex-col gap-1">
        <h1 className="text-title-md font-semibold break-keep">{HOME_MESSAGES.empty.title}</h1>
        <p className="text-body-md text-foreground-secondary">
          {HOME_MESSAGES.empty.description}
          <br />
          {HOME_MESSAGES.empty.refreshNotice}
        </p>
      </div>
      <Link
        href={ROUTES.explore}
        className={cn(
          buttonVariants({ variant: "outline", size: "lg" }),
          "border-primary text-brand hover:text-brand",
        )}
      >
        {EXPLORE_MESSAGES.goToList}
      </Link>
    </section>
  );
}
