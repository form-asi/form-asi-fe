"use client";

import { useRef, useSyncExternalStore } from "react";

function subscribeToScroll(handleScroll: () => void) {
  document.addEventListener("scroll", handleScroll, { capture: true, passive: true });
  return () => document.removeEventListener("scroll", handleScroll, true);
}

/** @description 문서 또는 헤더 바로 옆 본문 스크롤에만 구분선 표시. 소개 등 중첩 스크롤은 제외한다. */
export function useHeaderScroll() {
  const headerRef = useRef<HTMLElement>(null);
  const isScrolled = useSyncExternalStore(
    subscribeToScroll,
    () => {
      const header = headerRef.current;
      const siblings = header?.parentElement?.children ?? [];
      return (
        window.scrollY > 0 ||
        Array.from(siblings).some((sibling) => sibling !== header && sibling.scrollTop > 0)
      );
    },
    () => false,
  );
  return { headerRef, isScrolled };
}
