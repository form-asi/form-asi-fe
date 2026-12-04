export function getScreenshotUrl(screenshotUrl: string) {
  if (
    screenshotUrl.startsWith("/") &&
    !screenshotUrl.startsWith("//") &&
    !screenshotUrl.includes("\\")
  )
    return screenshotUrl;
  try {
    const parsed = new URL(screenshotUrl);
    if (["https:", "http:"].includes(parsed.protocol) && !parsed.username && !parsed.password)
      return parsed.href;
  } catch {
    /* 유효하지 않은 이미지 주소는 실패 화면으로 표시 */
  }
  return null;
}
