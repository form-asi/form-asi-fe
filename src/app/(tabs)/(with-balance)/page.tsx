import { UI_MESSAGES } from "@/lib/ui-messages";

export default function HomePage() {
  return (
    <>
      <AppHeader variant="home" rightSlot={<CurrentHelpTime />} />
      <div className="flex flex-1 items-center justify-center p-page-inset">
        <h1 className="text-title-md font-medium">{UI_MESSAGES.comingSoon}</h1>
      </div>
    </>
  );
}

import { AppHeader } from "@/components/common/app-header";
import { CurrentHelpTime } from "@/components/domain/current-help-time";
