import { ExploreSort } from "@/api/generated/models";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg";
import { EXPLORE_SORT_LABELS } from "@/features/explore/explore-filter-options";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";

export function ExploreSortSelect({
  sort,
  onSelectSort,
}: {
  sort: ExploreSort;
  onSelectSort: (sort: ExploreSort) => void;
}) {
  return (
    <div className="relative ml-auto">
      <select
        aria-label={EXPLORE_MESSAGES.changeSort}
        value={sort}
        onChange={(event) => {
          const nextSort = Object.values(ExploreSort).find((sort) => sort === event.target.value);
          if (nextSort) onSelectSort(nextSort);
        }}
        className="cursor-pointer appearance-none rounded-sm bg-background py-1 pr-5 pl-1 text-label-md text-foreground-secondary outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {Object.values(ExploreSort).map((sort) => (
          <option key={sort} value={sort}>
            {EXPLORE_SORT_LABELS[sort]}
          </option>
        ))}
      </select>
      <ChevronDownIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 size-3.5 -translate-y-1/2"
      />
    </div>
  );
}
