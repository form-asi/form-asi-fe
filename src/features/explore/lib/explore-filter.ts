import { z } from "zod";
import { ExploreDuration, ExploreSort } from "@/api/generated/models";
import { ROUTES } from "@/lib/routes";

export const exploreFilterSchema = z.object({
  duration: z.enum(ExploreDuration),
  sort: z.enum(ExploreSort),
  excludeParticipated: z.boolean(),
  excludeProfileMismatch: z.boolean(),
});
export type ExploreFilter = z.infer<typeof exploreFilterSchema>;
export const DEFAULT_EXPLORE_FILTER = {
  duration: ExploreDuration.ALL,
  sort: ExploreSort.NEWEST,
  excludeParticipated: false,
  excludeProfileMismatch: false,
} satisfies ExploreFilter;

export function parseExploreFilter(query: Pick<URLSearchParams, "get">): ExploreFilter {
  return {
    duration: exploreFilterSchema.shape.duration
      .catch(ExploreDuration.ALL)
      .parse(query.get("duration")),
    sort: exploreFilterSchema.shape.sort.catch(ExploreSort.NEWEST).parse(query.get("sort")),
    excludeParticipated: query.get("excludeParticipated") === "true",
    excludeProfileMismatch: query.get("excludeProfileMismatch") === "true",
  };
}
export function serializeExploreFilter(filter: ExploreFilter) {
  const query = new URLSearchParams();
  if (filter.duration !== DEFAULT_EXPLORE_FILTER.duration) query.set("duration", filter.duration);
  if (filter.sort !== DEFAULT_EXPLORE_FILTER.sort) query.set("sort", filter.sort);
  if (filter.excludeParticipated) query.set("excludeParticipated", "true");
  if (filter.excludeProfileMismatch) query.set("excludeProfileMismatch", "true");
  return query.toString();
}
export function isDefaultExploreFilter(filter: ExploreFilter) {
  return serializeExploreFilter(filter) === "";
}
export function getExploreFilterRoute(filter: ExploreFilter) {
  const query = serializeExploreFilter(filter);
  return query ? `${ROUTES.explore}?${query}` : ROUTES.explore;
}
