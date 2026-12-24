import { afterEach, describe, expect, test } from "bun:test";
import { getSupportMailHref } from "@/lib/support-mail";

const originalSupportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;
afterEach(() => {
  if (originalSupportEmail === undefined) delete process.env.NEXT_PUBLIC_SUPPORT_EMAIL;
  else process.env.NEXT_PUBLIC_SUPPORT_EMAIL = originalSupportEmail;
});

describe("문의 메일 링크", () => {
  test("주소가 없거나 비어 있으면 링크를 만들지 않는다", () => {
    delete process.env.NEXT_PUBLIC_SUPPORT_EMAIL;
    expect(getSupportMailHref()).toBeNull();
    for (const supportEmail of ["", "  "]) {
      process.env.NEXT_PUBLIC_SUPPORT_EMAIL = supportEmail;
      expect(getSupportMailHref()).toBeNull();
    }
  });

  test("잘못된 이메일·추가 수신자·쿼리 삽입을 거부한다", () => {
    for (const supportEmail of [
      "teumdap",
      "teumdap@gmail",
      "mailto:teumdap@gmail.com",
      "teumdap@gmail.com,other@example.com",
      "teumdap@gmail.com?bcc=other@example.com",
      "teumdap@gmail.com\r\nBcc:other@example.com",
    ]) {
      process.env.NEXT_PUBLIC_SUPPORT_EMAIL = supportEmail;
      expect(getSupportMailHref()).toBeNull();
    }
  });

  test("주소 양끝 공백을 제거하고 제목·본문 없이 수신자만 지정한다", () => {
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL = "  teumdap@gmail.com  ";
    expect(getSupportMailHref()).toBe("mailto:teumdap@gmail.com");
  });
});
