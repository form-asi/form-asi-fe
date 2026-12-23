"use client";

import dayjs from "dayjs";
import { type ReactNode } from "react";
import { useReportDetail as useReportDetailQuery } from "@/api/generated/endpoints/survey/survey";
import { ReportStatus } from "@/api/generated/models";
import { type ResponseId, type SurveyId } from "@/api/survey-response";
import { AppHeader } from "@/components/common/app-header";
import { EmptyState } from "@/components/common/empty-state";
import { CurrentHelpTime } from "@/components/domain/current-help-time";
import { Badge } from "@/components/ui/badge";
import { ReportSkeleton } from "@/features/my-survey/components/my-survey-skeletons";
import {
  getReportReasonLabel,
  parseReportDetail,
  type ReportDetail as ReportDetailData,
} from "@/features/my-survey/lib/report-detail";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";
import { ROUTES } from "@/lib/routes";
import { getSupportMailHref } from "@/lib/support-mail";
import { UI_MESSAGES } from "@/lib/ui-messages";

const MESSAGES = MY_SURVEY_MESSAGES.reportDetail;
const DATE_TIME_FORMAT = "YYYY.MM.DD HH:mm";

function ReportDetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <dt className="text-label-md font-semibold">{label}</dt>
      <dd className="text-body-lg">{children}</dd>
    </div>
  );
}

function ReportDetailContent({ report }: { report: ReportDetailData }) {
  // shortcut: 처리 결과(반환 완료·반려·신고 취소) 안내와 색은 다음 스프린트 신고 처리 작업에서 디자인대로 추가한다.
  const isPending = report.status === ReportStatus.PENDING_REVIEW;
  const supportMailHref = getSupportMailHref();
  return (
    <div className="flex flex-col gap-4 px-page-inset pb-6">
      {isPending && (
        <p
          role="status"
          className="rounded-sm bg-cautionary-subtle p-3 text-body-lg font-medium text-cautionary"
        >
          {MESSAGES.pendingNotice}
        </p>
      )}
      <dl className="flex flex-col gap-6">
        <ReportDetailRow label={MESSAGES.reportedAt}>
          <time dateTime={report.reportedAt}>
            {dayjs(report.reportedAt).format(DATE_TIME_FORMAT)}
          </time>
        </ReportDetailRow>
        <ReportDetailRow label={MESSAGES.status}>
          <Badge
            className={
              isPending
                ? "h-5.5 rounded-[--spacing(1)] bg-cautionary-subtle px-1.5 text-label-sm font-medium text-cautionary"
                : "h-5.5 rounded-[--spacing(1)] bg-muted px-1.5 text-label-sm font-medium text-foreground-secondary"
            }
          >
            {MESSAGES.statusLabels[report.status]}
          </Badge>
        </ReportDetailRow>
        <ReportDetailRow label={MESSAGES.target}>{report.nickname}</ReportDetailRow>
        <ReportDetailRow label={MESSAGES.survey}>
          <span className="flex flex-col gap-0.5">
            <span className="wrap-break-word">{report.surveyTitle}</span>
            <time dateTime={report.submittedAt} className="text-body-sm text-foreground-quaternary">
              {MESSAGES.submittedAt(dayjs(report.submittedAt).format(DATE_TIME_FORMAT))}
            </time>
          </span>
        </ReportDetailRow>
        <ReportDetailRow label={MESSAGES.reason}>
          <span className="wrap-break-word">{getReportReasonLabel(report)}</span>
        </ReportDetailRow>
        {report.details && (
          <ReportDetailRow label={MESSAGES.details}>
            <span className="wrap-break-word whitespace-pre-line">{report.details}</span>
          </ReportDetailRow>
        )}
        {report.evidenceImages.length > 0 && (
          <ReportDetailRow label={MESSAGES.evidence}>
            <span className="flex flex-wrap gap-1.5">
              {report.evidenceImages.map((evidenceImage, index) => (
                <a
                  key={evidenceImage.url}
                  href={evidenceImage.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={MESSAGES.evidenceImage(index + 1)}
                  className="h-25.5 w-30 overflow-hidden rounded-[--spacing(1)] bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- 만료되는 서명 URL을 브라우저에서 직접 조회한다. */}
                  <img
                    src={evidenceImage.url}
                    alt=""
                    className="size-full object-cover object-top"
                  />
                </a>
              ))}
            </span>
          </ReportDetailRow>
        )}
      </dl>
      <p className="text-body-sm text-foreground-tertiary">
        {MESSAGES.inquiry.beforeLink}
        {supportMailHref ? (
          <a
            href={supportMailHref}
            className="underline focus-visible:outline-2 focus-visible:outline-ring"
          >
            {UI_MESSAGES.supportMail.label}
          </a>
        ) : (
          UI_MESSAGES.supportMail.label
        )}
        {MESSAGES.inquiry.afterLink}
      </p>
    </div>
  );
}

export function ReportDetail({
  surveyId,
  responseId,
}: {
  surveyId: SurveyId;
  responseId: ResponseId;
}) {
  const reportQuery = useReportDetailQuery<ReportDetailData, Error>(surveyId, responseId, {
    // 증거 이미지 서명 URL이 만료되므로 들어올 때마다 새로 받는다.
    query: { select: parseReportDetail, staleTime: 0, refetchOnMount: "always" },
  });

  let content;
  if (reportQuery.isPending) content = <ReportSkeleton />;
  else if (reportQuery.isError)
    content = (
      <EmptyState
        title={UI_MESSAGES.emptyState.loadFailed.title}
        description={reportQuery.error.message}
        action={{
          label: UI_MESSAGES.retry,
          onClick: () => void reportQuery.refetch(),
          disabled: reportQuery.isFetching,
        }}
      />
    );
  else content = <ReportDetailContent report={reportQuery.data} />;

  return (
    <>
      <AppHeader
        title={MESSAGES.title}
        back={{ href: ROUTES.receivedResponse(surveyId, responseId) }}
        rightSlot={<CurrentHelpTime />}
      />
      {content}
    </>
  );
}
