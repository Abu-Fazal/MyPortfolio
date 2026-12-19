import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiModal } from "../../../design-system/molecules/SushiModal.jsx";
import { SushiPagination } from "../../../design-system/molecules/SushiPagination.jsx";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { adminApi } from "../../../services/api/admin.api.js";
import { AdminPageHeader } from "../components/AdminPageHeader.jsx";

const statusOptions = ["new", "in_progress", "resolved", "rejected"];

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleString();
}

export default function AdminIssueReportsPage() {
  const queryClient = useQueryClient();
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState("new");
  const [notes, setNotes] = useState("");
  const [page, setPage] = useState(1);

  const query = useQuery({
    queryKey: ["admin-issue-reports", page],
    queryFn: () => adminApi.issueReports({ page, limit: 10 })
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => adminApi.updateIssueReport(id, payload),
    onSuccess: (data) => {
      setSelected(data);
      setStatus(data.status);
      setNotes(data.adminNotes || "");
      queryClient.invalidateQueries({ queryKey: ["admin-issue-reports"] });
    },
    onError: (error) => window.alert(error?.message || "Unable to update issue report.")
  });

  const openReport = (report) => {
    setSelected(report);
    setStatus(report.status);
    setNotes(report.adminNotes || "");
  };

  const items = query.data?.items ?? [];
  const meta = query.data?.meta;

  return (
    <section className="flex flex-col gap-sushi-loose">
      <AdminPageHeader
        title="Issue Reports"
        badge="SUPPORT"
        description="Track submitted website issues, add internal notes, and move reports through resolution."
        actionLabel="Refresh"
        onAction={() => query.refetch()}
      />

      {query.isLoading ? (
        <SushiStateCard state="loading" title="Loading issue reports" description="Fetching support reports." />
      ) : null}

      {query.isError ? (
        <SushiStateCard
          state="error"
          title="Unable to load issue reports"
          description="Check your admin session and try again."
          actionLabel="Retry"
          onAction={() => query.refetch()}
        />
      ) : null}

      {query.data && items.length === 0 ? (
        <SushiStateCard state="empty" title="No issue reports" description="New reports will appear here." />
      ) : null}

      {query.data && items.length > 0 ? (
        <div className="flex flex-col gap-sushi-base">
          <div className="overflow-x-auto rounded-lg border border-sushi-grey-200 bg-white shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="border-b border-sushi-grey-200 bg-sushi-grey-50 dark:border-sushi-grey-700 dark:bg-sushi-coal-700">
                  {["Title", "Type", "Status", "Affected URL", "Received", "Actions"].map((heading) => (
                    <th
                      key={heading}
                      className="px-sushi-base py-sushi-small text-sushi-100 font-sushi-semibold uppercase tracking-wider text-sushi-grey-500 dark:text-sushi-grey-300"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((report) => (
                  <tr
                    key={report._id}
                    className="border-b border-sushi-grey-100 align-top hover:bg-sushi-grey-50 dark:border-sushi-grey-800 dark:hover:bg-sushi-coal-700"
                  >
                    <td className="max-w-[320px] px-sushi-base py-sushi-small text-sushi-coal-500 dark:text-white">
                      {report.title}
                    </td>
                    <td className="px-sushi-base py-sushi-small">
                      <SushiTag tone="info">{report.issueType}</SushiTag>
                    </td>
                    <td className="px-sushi-base py-sushi-small">
                      <SushiTag
                        tone={
                          report.status === "resolved"
                            ? "success"
                            : report.status === "rejected"
                              ? "neutral"
                              : "warning"
                        }
                      >
                        {report.status}
                      </SushiTag>
                    </td>
                    <td className="max-w-[280px] truncate px-sushi-base py-sushi-small text-sushi-grey-400 dark:text-sushi-grey-300">
                      {report.affectedUrl || "-"}
                    </td>
                    <td className="px-sushi-base py-sushi-small text-sushi-grey-400 dark:text-sushi-grey-300">
                      {formatDate(report.createdAt)}
                    </td>
                    <td className="px-sushi-base py-sushi-small">
                      <SushiButton variant="outline" size="sm" onClick={() => openReport(report)}>
                        Review
                      </SushiButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <SushiPagination
            page={meta?.page ?? 1}
            totalPages={meta?.totalPages ?? 1}
            onPageChange={(nextPage) => setPage(nextPage)}
          />
        </div>
      ) : null}

      <SushiModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || "Issue report"}
        description={selected ? `Received ${formatDate(selected.createdAt)}` : ""}
      >
        {selected ? (
          <div className="flex flex-col gap-sushi-base">
            <div className="flex flex-wrap items-center gap-sushi-small">
              <SushiTag tone="info">{selected.issueType}</SushiTag>
              <SushiTag tone={status === "resolved" ? "success" : "warning"}>{status}</SushiTag>
            </div>
            <div className="whitespace-pre-wrap rounded-lg bg-sushi-grey-50 p-sushi-base text-sushi-coal-500 dark:bg-sushi-coal-700 dark:text-white">
              {selected.description}
            </div>
            {selected.affectedUrl ? (
              <SushiText scale={200} className="break-all text-sushi-grey-400 dark:text-sushi-grey-300">
                Affected URL: {selected.affectedUrl}
              </SushiText>
            ) : null}
            {selected.reporterEmail ? (
              <SushiText scale={200} className="text-sushi-grey-400 dark:text-sushi-grey-300">
                Reporter email: {selected.reporterEmail}
              </SushiText>
            ) : null}

            <div className="flex flex-col gap-sushi-small border-t border-sushi-grey-200 pt-sushi-base dark:border-sushi-grey-700">
              <SushiText as="label" scale={200} weight="medium" htmlFor="issue-status">
                Status
              </SushiText>
              <select
                id="issue-status"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="rounded border border-sushi-grey-200 bg-white px-sushi-base py-sushi-small text-sushi-coal-500 dark:border-sushi-grey-700 dark:bg-sushi-coal-600 dark:text-white"
              >
                {statusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>

              <SushiText as="label" scale={200} weight="medium" htmlFor="issue-notes">
                Admin notes
              </SushiText>
              <textarea
                id="issue-notes"
                rows={4}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                className="w-full resize-y rounded border border-sushi-grey-200 bg-white px-sushi-base py-sushi-small text-sushi-coal-500 dark:border-sushi-grey-700 dark:bg-sushi-coal-600 dark:text-white"
              />

              <SushiButton
                variant="solid"
                loading={updateMutation.isPending}
                onClick={() =>
                  updateMutation.mutate({ id: selected._id, payload: { status, adminNotes: notes } })
                }
              >
                Save report
              </SushiButton>
            </div>
          </div>
        ) : null}
      </SushiModal>
    </section>
  );
}