import { AppHeader } from "@/components/common/app-header";
import { CurrentHelpTime } from "@/components/domain/current-help-time";
import { Explore } from "@/features/explore/explore";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";

export default function ExplorePage() {
  return (
    <>
      <AppHeader title={EXPLORE_MESSAGES.title} rightSlot={<CurrentHelpTime />} />
      <Explore />
    </>
  );
}
