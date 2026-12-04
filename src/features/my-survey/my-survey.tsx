"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PlusIcon from "@/assets/icons/plus-small.svg";
import { buttonVariants } from "@/components/ui/button";
import { RegisteredSurveyList } from "@/features/my-survey/components/registered-survey-list";
import { RespondedSurveyList } from "@/features/my-survey/components/responded-survey-list";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function MySurvey() {
  const searchParams = useSearchParams();
  const isResponded = searchParams.get("tab") === "responded";
  return (
    <>
      <nav
        aria-label={MESSAGES.title}
        className="sticky top-[calc(var(--header-height)+env(safe-area-inset-top,0px))] z-10 flex bg-background"
      >
        {[
          { href: ROUTES.mySurvey, label: MESSAGES.registeredTab, selected: !isResponded },
          { href: ROUTES.mySurveyResponded, label: MESSAGES.respondedTab, selected: isResponded },
        ].map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            replace
            aria-current={tab.selected ? "page" : undefined}
            className={cn(
              "flex h-12 flex-1 items-center justify-center border-b text-label-lg",
              tab.selected
                ? "border-b-2 border-foreground font-semibold"
                : "border-line-subtle text-foreground-secondary",
            )}
          >
            {tab.label}
          </Link>
        ))}
      </nav>
      <div className="p-page-inset pb-24">
        {isResponded ? <RespondedSurveyList /> : <RegisteredSurveyList />}
      </div>
      <div className="pointer-events-none fixed bottom-[calc(var(--app-bottom-height)+(--spacing(4)))] left-app-center z-20 flex w-full max-w-app min-w-app-min -translate-x-1/2 justify-end px-page-inset">
        <Link
          href={ROUTES.surveyRegister}
          className={cn(
            buttonVariants({
              size: null,
              className:
                "pointer-events-auto h-11.5 gap-1 rounded-full pr-4 pl-3 shadow-md text-label-lg",
            }),
          )}
        >
          <PlusIcon className="size-4.5" />
          {MESSAGES.newSurvey}
        </Link>
      </div>
    </>
  );
}
