import { expect, test } from "bun:test";
import { IMAGE_MAX_BYTES } from "@/api/image-upload";
import { screenshotSchema, surveyCertificationSchema } from "./survey-certification-schema";

test("JPG·PNG만 허용하고 빈 파일·10MB 초과·누락을 거절", () => {
  for (const type of ["image/jpeg", "image/png"]) {
    expect(
      screenshotSchema.safeParse(new File([new Uint8Array(IMAGE_MAX_BYTES)], "proof", { type }))
        .success,
    ).toBe(true);
  }
  for (const file of [
    undefined,
    null,
    "proof.png",
    new File(["x"], "proof.png", { type: "image/gif" }),
    new File([], "proof.png", { type: "image/png" }),
    new File([new Uint8Array(IMAGE_MAX_BYTES + 1)], "proof.jpg", { type: "image/jpeg" }),
  ]) {
    expect(screenshotSchema.safeParse(file).success).toBe(false);
  }
});

test("이미지와 유효한 체감 시간 선택이 모두 있어야 제출 가능", () => {
  const screenshot = new File(["png"], "proof.png", { type: "image/png" });
  expect(
    surveyCertificationSchema.safeParse({ screenshot, perceivedDuration: "ABOUT_THE_SAME" })
      .success,
  ).toBe(true);
  expect(
    surveyCertificationSchema.safeParse({ screenshot, perceivedDuration: "UNSURE" }).success,
  ).toBe(true);
  for (const submission of [
    {},
    { screenshot },
    { perceivedDuration: "ABOUT_THE_SAME" },
    { screenshot, perceivedDuration: "INVALID" },
  ]) {
    expect(surveyCertificationSchema.safeParse(submission).success).toBe(false);
  }
});
