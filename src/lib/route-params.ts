import { notFound } from "next/navigation";

/** @description URL의 양의 정수 ID를 검증하고 잘못된 경로는 404로 처리한다. */
export function requireRouteId(segment: string): number {
  const routeId = Number(segment);
  if (!/^\d+$/.test(segment) || !Number.isSafeInteger(routeId) || routeId <= 0) notFound();
  return routeId;
}
