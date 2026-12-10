import { Drawer } from "@base-ui/react/drawer";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { ExploreSort } from "@/api/generated/models";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  EXPLORE_SORT_LABELS,
  EXPLORE_FILTER_MESSAGES as MESSAGES,
} from "@/features/explore/explore-filter-options";
import {
  DEFAULT_EXPLORE_FILTER,
  type ExploreFilter,
  exploreFilterSchema,
} from "@/features/explore/lib/explore-filter";

export function ExploreFilterSheet({
  filter,
  onApplyFilter,
  onClose,
}: {
  filter: ExploreFilter;
  onApplyFilter: (filter: ExploreFilter) => void;
  onClose: () => void;
}) {
  const form = useForm<ExploreFilter>({
    resolver: zodResolver(exploreFilterSchema),
    defaultValues: filter,
  });
  return (
    <Drawer.Root
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Drawer.Portal>
        <Drawer.Backdrop className="fixed inset-0 z-50 bg-overlay" />
        <Drawer.Viewport className="fixed inset-0 z-50 flex min-w-app-min items-end justify-center">
          <Drawer.Popup className="flex max-h-[90dvh] w-full max-w-app translate-y-(--drawer-swipe-movement-y) flex-col gap-4 overflow-y-auto rounded-t-2xl bg-popover pt-2 pb-[max(env(safe-area-inset-bottom),1rem)] outline-none">
            <div
              aria-hidden="true"
              className="mx-auto h-1 w-9 shrink-0 rounded-full bg-secondary"
            />
            <form onSubmit={form.handleSubmit(onApplyFilter)} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <Drawer.Title className="px-4 py-2 text-title-md font-semibold">
                  {MESSAGES.title}
                </Drawer.Title>
                <Drawer.Description className="sr-only">{MESSAGES.description}</Drawer.Description>
                <div className="flex flex-col gap-3 px-page-inset">
                  <fieldset className="min-w-0">
                    <legend className="mb-1.5 pl-0.5 text-label-md font-semibold">
                      {MESSAGES.sort}
                    </legend>
                    <Controller
                      control={form.control}
                      name="sort"
                      render={({ field }) => (
                        <ToggleGroup
                          aria-label={MESSAGES.sort}
                          value={[field.value]}
                          className="flex-wrap overflow-visible p-0"
                          onValueChange={(selected) => {
                            const nextSort = Object.values(ExploreSort).find(
                              (sort) => sort === selected[0],
                            );
                            if (nextSort) field.onChange(nextSort);
                          }}
                        >
                          {Object.values(ExploreSort).map((sort) => (
                            <ToggleGroupItem
                              key={sort}
                              value={sort}
                              size="chip"
                              className="text-label-md"
                            >
                              {EXPLORE_SORT_LABELS[sort]}
                            </ToggleGroupItem>
                          ))}
                        </ToggleGroup>
                      )}
                    />
                  </fieldset>
                  {(["excludeParticipated", "excludeProfileMismatch"] as const).map((name) => (
                    <label
                      key={name}
                      className="flex items-center justify-between gap-3 border-t border-line-subtle pt-4 pb-1 text-body-md"
                    >
                      {MESSAGES[name]}
                      <Controller
                        control={form.control}
                        name={name}
                        render={({ field }) => (
                          <Switch
                            className="border-0 p-0.5 [--switch-height:--spacing(6)] [--switch-thumb-offset:--spacing(4)] [--switch-width:--spacing(10)] *:data-[slot=switch-thumb]:size-5 data-unchecked:bg-border"
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            aria-label={MESSAGES[name]}
                          />
                        )}
                      />
                    </label>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 px-4">
                <Button
                  type="button"
                  variant="secondary"
                  className="h-10"
                  onClick={() =>
                    form.reset({ ...DEFAULT_EXPLORE_FILTER, duration: filter.duration })
                  }
                >
                  {MESSAGES.reset}
                </Button>
                <Button type="submit" variant="inverse" className="col-span-2 h-10">
                  {MESSAGES.apply}
                </Button>
              </div>
            </form>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
