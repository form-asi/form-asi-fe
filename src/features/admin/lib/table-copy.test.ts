import { describe, expect, test } from "bun:test";
import { createTableTsv, type TableCopyColumn } from "@/features/admin/lib/table-copy";

type SurveyRow = { title: string; minutes?: number; active: boolean };
const columns = [
  { header: "설문 제목", getCellText: (row) => row.title },
  { header: "소요 시간", getCellText: (row) => row.minutes },
  { header: "모집 중", getCellText: (row) => row.active },
] satisfies TableCopyColumn<SurveyRow>[];

describe("표 전체 복사", () => {
  test("전달한 열·행 순서와 숫자 0·false·한글을 유지한다", () => {
    expect(
      createTableTsv(columns, [
        { title: "두 번째", minutes: 0, active: false },
        { title: "첫 번째", active: true },
      ]),
    ).toBe("설문 제목\t소요 시간\t모집 중\n두 번째\t0\tfalse\n첫 번째\t\ttrue");
  });
  test("헤더와 셀의 탭·개행을 공백으로 바꾼다", () => {
    expect(
      createTableTsv(
        [{ header: "제목\t설명\r\n", getCellText: (title: string | null) => title }],
        ["A\tB\nC\rD\r\nE", null],
      ),
    ).toBe("제목 설명 \nA B C D E\n");
  });
  test("빈 행은 헤더만, 빈 열은 빈 문자열을 만든다", () => {
    expect(createTableTsv(columns, [])).toBe("설문 제목\t소요 시간\t모집 중");
    expect(createTableTsv([], [{ title: "설문" }])).toBe("");
  });
});
