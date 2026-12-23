import { UI_MESSAGES } from "@/lib/ui-messages";

export function ExploreEmptyState() {
  return (
    <p
      role="status"
      className="px-page-inset py-20 text-center text-body-md text-foreground-secondary"
    >
      {UI_MESSAGES.emptyState.noMatches.title}
    </p>
  );
}
