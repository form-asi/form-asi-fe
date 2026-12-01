import Link from "next/link";
import ArrowRightIcon from "@/assets/icons/arrow-right.svg";
import ChevronUpIcon from "@/assets/icons/chevron-up.svg";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import { type TargetMismatch } from "@/features/explore/mocks/explore-survey-types";
import { ROUTES } from "@/lib/routes";

export function SurveyTargetMismatch({ mismatches }: { mismatches: TargetMismatch[] }) {
  return (
    <Collapsible className="rounded-[--spacing(1)] bg-destructive-subtle px-3 py-1">
      <CollapsibleTrigger className="group flex min-h-10 w-full items-center justify-between gap-2 py-1.5 text-left text-label-md font-semibold text-destructive outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {MESSAGES.notTarget}
        <ChevronUpIcon className="shrink-0 rotate-180 text-foreground-secondary group-data-panel-open:rotate-0" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <dl className="flex flex-col gap-2.5 py-1 text-body-md font-medium">
          {mismatches.map((mismatch) => (
            <div key={mismatch.condition} className="flex items-start justify-between gap-4">
              <dt className="shrink-0">{mismatch.label}</dt>
              <dd className="min-w-0 text-right wrap-anywhere text-foreground-secondary">
                {mismatch.profileValue}
              </dd>
            </div>
          ))}
        </dl>
        <Link
          href={ROUTES.profileEdit}
          className="mt-1 flex min-h-8 items-center justify-center gap-0.5 border-t border-line-subtle text-label-sm font-medium text-foreground-secondary outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {MESSAGES.editProfile}
          <ArrowRightIcon className="shrink-0" />
        </Link>
      </CollapsibleContent>
    </Collapsible>
  );
}
