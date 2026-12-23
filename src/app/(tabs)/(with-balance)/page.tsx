import { AppHeader } from "@/components/common/app-header";
import { CurrentHelpTime } from "@/components/domain/current-help-time";
import { Home } from "@/features/home/home";

export default function HomePage() {
  return (
    <>
      <AppHeader variant="home" rightSlot={<CurrentHelpTime />} />
      <Home />
    </>
  );
}
