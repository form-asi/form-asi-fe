import { expect, test } from "bun:test";
import { getScreenshotUrl, parseScreenshotAccess } from "./screenshot-url";

test("원본 보기는 로컬 경로와 HTTP(S) 이미지만 허용", () => {
  for (const url of ["/mocks/proof.png", "https://storage.example.com/proof.png?signature=abc"])
    expect(getScreenshotUrl(url)).toBe(url);
  for (const url of [
    "javascript:alert(1)",
    "data:text/html,test",
    "//example.com",
    "/\\example.com",
    "https://user:password@example.com",
    "invalid",
  ])
    expect(getScreenshotUrl(url)).toBeNull();
});

test("원본 주소 누락·안전하지 않은 URL은 오류로 처리", () => {
  expect(
    parseScreenshotAccess({ data: { viewUrl: "https://storage.example.com/original.png" } }),
  ).toBe("https://storage.example.com/original.png");
  expect(() => parseScreenshotAccess({ data: {} })).toThrow();
  expect(() => parseScreenshotAccess({ data: { viewUrl: "javascript:alert(1)" } })).toThrow();
});
