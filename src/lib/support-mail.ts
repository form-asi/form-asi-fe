import { z } from "zod";

const supportEmailSchema = z.email();

/** @description 공개 문의 주소가 유효할 때만 받는 주소가 지정된 메일 링크를 만든다. */
export function getSupportMailHref(): string | null {
  const recipient = supportEmailSchema.safeParse(process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim());
  if (!recipient.success) return null;

  return `mailto:${recipient.data}`;
}
