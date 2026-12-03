import { AppHeader } from "@/components/common/app-header";
import { CurrentHelpTime } from "@/components/domain/current-help-time";
import { MyPage } from "@/features/my-page/my-page";
import { MY_PAGE_MESSAGES } from "@/features/my-page/my-page-messages";

export default function MyPagePage() {
  return (
    <>
      <AppHeader title={MY_PAGE_MESSAGES.title} rightSlot={<CurrentHelpTime />} />
      <MyPage />
    </>
  );
}
