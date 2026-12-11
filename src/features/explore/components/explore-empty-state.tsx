import { type ExploreSort } from "@/api/generated/models";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg";
import { Button } from "@/components/ui/button";
import { EXPLORE_SORT_LABELS } from "@/features/explore/explore-filter-options";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";
import { UI_MESSAGES } from "@/lib/ui-messages";

export function ExploreEmptyState({
  sort,
  onOpenFilter,
}: {
  sort: ExploreSort;
  onOpenFilter: () => void;
}) {
  return (
    <div className="mt-2.5 border-t border-line-subtle">
      <div className="flex items-center justify-between gap-4 pt-2.5 pr-3 pl-page-inset text-foreground-secondary">
        <p className="text-label-sm font-medium">{EXPLORE_MESSAGES.emptyCount}</p>
        <Button
          variant="ghost"
          className="h-auto! gap-0.5 rounded-sm border-0 p-0 text-label-md font-normal"
          aria-label={EXPLORE_MESSAGES.changeSort}
          aria-haspopup="dialog"
          onClick={onOpenFilter}
        >
          {EXPLORE_SORT_LABELS[sort]}
          <ChevronDownIcon className="size-3.5" aria-hidden="true" />
        </Button>
      </div>
      <p
        role="status"
        className="px-page-inset py-20 text-center text-body-md text-foreground-secondary"
      >
        {UI_MESSAGES.emptyState.noMatches.title}
      </p>
    </div>
  );
}
