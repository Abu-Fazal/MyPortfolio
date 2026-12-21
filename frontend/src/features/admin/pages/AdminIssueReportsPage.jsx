import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Modal } from "../../../design-system/molecules/Modal.jsx";
import { Pagination } from "../../../design-system/molecules/Pagination.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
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
    <section className="flex flex-col gap-mono-loose">
      <AdminPageHeader
        title="Issue Reports"
        badge="SUPPORT"
        description="Track submitted website issues, add internal notes, and move reports through resolution."
        actionLabel="Refresh"
        onAction={() => query.refetch()}
      />

      {query.isLoading ? (
        <StateCard state="loading" title="Loading issue reports" description="Fetching support reports." />
      ) : null}

      {query.isError ? (
        <StateCard
          state="error"
          title="Unable to load issue reports"
          description="Check your admin session and try again."
          actionLabel="Retry"
          onAction={() => query.refetch()}
        />
      ) : null}

      {query.data && items.length === 0 ? (
        <StateCard state="empty" title="No issue reports" description="New reports will appear here." />
      ) : null}

      {query.data && items.length > 0 ? (
        <div className="flex flex-col gap-mono-base">
          <div className="overflow-x-auto rounded-lg border border-mono-grey-200 bg-white shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="border-b border-mono-grey-200 bg-mono-grey-50 dark:border-mono-grey-700 dark:bg-mono-coal-700">
                  {["Title", "Type", "Status", "Affected URL", "Received", "Actions"].map((heading) => (
                    <th
                      key={heading}
                      className="px-mono-base py-mono-small text-mono-100 font-mono-semibold uppercase tracking-wider text-mono-grey-500 dark:text-mono-grey-300"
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
                    className="border-b border-mono-grey-100 align-top hover:bg-mono-grey-50 dark:border-mono-grey-800 dark:hover:bg-mono-coal-700"
                  >
                    <td className="max-w-[320px] px-mono-base py-mono-small text-mono-coal-500 dark:text-white">
                      {report.title}
                    </td>
                    <td className="px-mono-base py-mono-small">
                      <Tag tone="info">{report.issueType}</Tag>
                    </td>
                    <td className="px-mono-base py-mono-small">
                      <Tag
                        tone={
                          report.status === "resolved"
                            ? "success"
                            : report.status === "rejected"
                              ? "neutral"
                              : "warning"
                        }
                      >
                        {report.status}
                      </Tag>
                    </td>
                    <td className="max-w-[280px] truncate px-mono-base py-mono-small text-mono-grey-400 dark:text-mono-grey-300">
                      {report.affectedUrl || "-"}
                    </td>
                    <td className="px-mono-base py-mono-small text-mono-grey-400 dark:text-mono-grey-300">
                      {formatDate(report.createdAt)}
                    </td>
                    <td className="px-mono-base py-mono-small">
                      <Button variant="outline" size="sm" onClick={() => openReport(report)}>
                        Review
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            page={meta?.page ?? 1}
            totalPages={meta?.totalPages ?? 1}
            onPageChange={(nextPage) => setPage(nextPage)}
          />
        </div>
      ) : null}

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || "Issue report"}
        description={selected ? `Received ${formatDate(selected.createdAt)}` : ""}
      >
        {selected ? (
          <div className="flex flex-col gap-mono-base">
            <div className="flex flex-wrap items-center gap-mono-small">
              <Tag tone="info">{selected.issueType}</Tag>
              <Tag tone={status === "resolved" ? "success" : "warning"}>{status}</Tag>
            </div>
            <div className="whitespace-pre-wrap rounded-lg bg-mono-grey-50 p-mono-base text-mono-coal-500 dark:bg-mono-coal-700 dark:text-white">
              {selected.description}
            </div>
            {selected.affectedUrl ? (
              <Text scale={200} className="break-all text-mono-grey-400 dark:text-mono-grey-300">
                Affected URL: {selected.affectedUrl}
              </Text>
            ) : null}
            {selected.reporterEmail ? (
              <Text scale={200} className="text-mono-grey-400 dark:text-mono-grey-300">
                Reporter email: {selected.reporterEmail}
              </Text>
            ) : null}

            <div className="flex flex-col gap-mono-small border-t border-mono-grey-200 pt-mono-base dark:border-mono-grey-700">
              <Text as="label" scale={200} weight="medium" htmlFor="issue-status">
                Status
              </Text>
              <select
                id="issue-status"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="rounded border border-mono-grey-200 bg-white px-mono-base py-mono-small text-mono-coal-500 dark:border-mono-grey-700 dark:bg-mono-coal-600 dark:text-white"
              >
                {statusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>

              <Text as="label" scale={200} weight="medium" htmlFor="issue-notes">
                Admin notes
              </Text>
              <textarea
                id="issue-notes"
                rows={4}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                className="w-full resize-y rounded border border-mono-grey-200 bg-white px-mono-base py-mono-small text-mono-coal-500 dark:border-mono-grey-700 dark:bg-mono-coal-600 dark:text-white"
              />

              <Button
                variant="solid"
                loading={updateMutation.isPending}
                onClick={() =>
                  updateMutation.mutate({ id: selected._id, payload: { status, adminNotes: notes } })
                }
              >
                Save report
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
