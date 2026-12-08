import { type ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: NonNullable<ComponentProps<typeof Button>["onClick"]>;
    disabled?: boolean;
    /** 다음 행동을 권하는 버튼. 주황 테두리, 글자 길이에 맞춘 폭 */
    tone?: "brand";
  };
};

/** @description C-04 목록 없음·검색 결과 없음·불러오기 실패의 공통 틀 */
function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <Card variant="empty">
      <CardContent>
        <div className="flex flex-col items-center gap-empty-state text-center">
          <h2 className="text-label-md font-semibold">{title}</h2>
          <p className="text-caption-lg text-muted-foreground">{description}</p>
          {action && (
            <div className={cn("pt-layout-gap", action.tone !== "brand" && "w-empty-state-action")}>
              <Button
                type="button"
                variant={action.tone === "brand" ? "outline" : "secondary"}
                size="lg"
                fullWidth={action.tone !== "brand"}
                className={cn(
                  action.tone === "brand" &&
                    "border-primary text-accent-foreground hover:text-accent-foreground",
                )}
                onClick={action.onClick}
                disabled={action.disabled}
              >
                {action.label}
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export { EmptyState };
