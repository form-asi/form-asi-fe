import { ExploreDuration } from "@/api/generated/models";
import TuneIcon from "@/assets/icons/tune.svg";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  EXPLORE_DURATION_LABELS,
  EXPLORE_FILTER_MESSAGES as MESSAGES,
} from "@/features/explore/explore-filter-options";

export function ExploreFilterChips({
  duration,
  onSelectDuration,
  onOpenFilter,
  filterOpen,
}: {
  duration: ExploreDuration;
  onSelectDuration: (duration: ExploreDuration) => void;
  onOpenFilter: () => void;
  filterOpen: boolean;
}) {
  return (
    <div className="relative">
      <div className="flex items-center gap-2 overflow-x-auto px-page-inset py-1.5">
        <Button
          variant="inverse"
          size="sm"
          className="h-8.5! rounded-full px-3 text-label-lg"
          aria-haspopup="dialog"
          aria-expanded={filterOpen}
          onClick={onOpenFilter}
        >
          {MESSAGES.title}
          <TuneIcon className="size-4" />
        </Button>
        <ToggleGroup
          aria-label={MESSAGES.duration}
          value={[duration]}
          className="max-w-none shrink-0 overflow-visible p-0"
          onValueChange={(selected) => {
            const nextDuration = Object.values(ExploreDuration).find(
              (duration) => duration === selected[0],
            );
            if (nextDuration) onSelectDuration(nextDuration);
          }}
        >
          {Object.values(ExploreDuration).map((duration) => (
            <ToggleGroupItem
              key={duration}
              value={duration}
              size="chip"
              className="h-8.5! transition-none"
            >
              {EXPLORE_DURATION_LABELS[duration]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-r from-transparent to-background"
      />
    </div>
  );
}
