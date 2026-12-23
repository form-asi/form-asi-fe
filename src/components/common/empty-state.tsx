import { type ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type EmptyStateAppearance = "card" | "plain";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: NonNullable<ComponentProps<typeof Button>["onClick"]>;
    disabled?: boolean;
  };
  /** `plain`: 최신 디자인(S-30). 카드 없이 본문 위에 놓고, 큰 제목과 주황 테두리 버튼을 쓴다 */
  appearance?: EmptyStateAppearance;
};

const appearanceStyles = {
  card: {
    card: "",
    content: "gap-empty-state",
    title: "text-label-md",
    description: "text-caption-lg text-muted-foreground",
    actionSlot: "w-empty-state-action pt-layout-gap",
    button: "",
  },
  plain: {
    card: "border-0 bg-transparent",
    content: "gap-1",
    title: "text-title-md",
    description: "text-body-md text-foreground-secondary",
    actionSlot: "pt-4",
    button: "border-primary text-accent-foreground hover:text-accent-foreground",
  },
} as const satisfies Record<EmptyStateAppearance, Record<string, string>>;

/** @description C-04 목록 없음·검색 결과 없음·불러오기 실패의 공통 틀 */
function EmptyState({ title, description, action, appearance = "card" }: EmptyStateProps) {
  const styles = appearanceStyles[appearance];
  return (
    <Card variant="empty" className={styles.card}>
      <CardContent>
        <div className={cn("flex flex-col items-center text-center", styles.content)}>
          <h2 className={cn("font-semibold", styles.title)}>{title}</h2>
          <p className={styles.description}>{description}</p>
          {action && (
            <div className={styles.actionSlot}>
              <Button
                type="button"
                variant={appearance === "plain" ? "outline" : "secondary"}
                size="lg"
                fullWidth={appearance === "card"}
                className={styles.button}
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
