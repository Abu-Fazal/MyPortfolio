import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Select } from "../../../design-system/atoms/Select.jsx";
import { Pagination } from "../../../design-system/molecules/Pagination.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { adminApi } from "../../../services/api/admin.api.js";
import { AdminPageHeader } from "../components/AdminPageHeader.jsx";
import { Modal } from "../../../design-system/molecules/Modal.jsx";
import { FormField } from "../../../design-system/molecules/FormField.jsx";

const statusOptions = ["visible", "hidden", "deleted"];
const appealOptions = ["none", "submitted", "under_review", "accepted", "rejected", "withdrawn"];
const moderationReasons = ["spam", "abusive", "privacy", "misleading", "off_topic", "copyright", "other"];

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString();
}

export default function AdminCommentsPage() {
  const queryClient = useQueryClient();
  const [params, setParams] = useState({ page: 1, limit: 10, search: "", status: "" });
  const [hideTarget, setHideTarget] = useState(null);
  const [hideReason, setHideReason] = useState("other");
  const [hideExplanation, setHideExplanation] = useState("");

  const query = useQuery({
    queryKey: ["admin-comments", params],
    queryFn: () => adminApi.comments(params)
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status, moderation }) => adminApi.moderateComment(id, { status, ...(moderation ? { moderation } : {}) }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-comments"] }),
    onError: (error) => window.alert(error?.message || "Unable to update comment.")
  });

  const appealMutation = useMutation({
    mutationFn: ({ id, status, adminExplanation }) => adminApi.updateCommentAppeal(id, { appeal: { status, ...(adminExplanation ? { adminExplanation } : {}) } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-comments"] }),
    onError: (error) => window.alert(error?.message || "Unable to update appeal.")
  });

  const items = query.data?.items ?? [];
  const meta = query.data?.meta;

  return (
    <section className="flex flex-col gap-space-6">
      <AdminPageHeader
        title="Comment Moderation"
        badge="MODERATION"
        description="Review comments, hide or delete abusive content, and resolve user appeals."
        actionLabel="Refresh"
        onAction={() => query.refetch()}
      />

      <div className="grid gap-space-3 md:grid-cols-[1fr_220px]">
        <div className="flex flex-col gap-space-1">
          <Text as="label" scale={200} weight="medium" htmlFor="comment-search">
            Search comments
          </Text>
          <input
            id="comment-search"
            type="search"
            value={params.search}
            onChange={(event) => setParams((previous) => ({ ...previous, search: event.target.value, page: 1 }))}
            placeholder="Search comment content"
            className="w-full rounded border border-mono-grey-200 bg-white px-space-3 py-space-2 text-mono-coal-500 dark:border-mono-grey-700 dark:bg-mono-coal-600 dark:text-white"
          />
        </div>
        <div className="flex flex-col gap-space-1">
          <Text as="label" scale={200} weight="medium" htmlFor="comment-status">
            Status
          </Text>
          <select
            id="comment-status"
            value={params.status}
            onChange={(event) => setParams((previous) => ({ ...previous, status: event.target.value, page: 1 }))}
            className="w-full rounded border border-mono-grey-200 bg-white px-space-3 py-space-2 text-mono-coal-500 dark:border-mono-grey-700 dark:bg-mono-coal-600 dark:text-white"
          >
            <option value="">All statuses</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {query.isLoading ? (
        <StateCard state="loading" title="Loading comments" description="Fetching moderation queue." skeletonVariant="table" skeletonColumns={7} />
      ) : null}

      {query.isError ? (
        <StateCard
          state="error"
          title="Unable to load comments"
          description="Check your admin session and try again."
          actionLabel="Retry"
          onAction={() => query.refetch()}
        />
      ) : null}

      {query.data && items.length === 0 ? (
        <StateCard
          state="empty"
          title="No comments found"
          description="Adjust the filters or wait for new comments."
        />
      ) : null}

      {query.data && items.length > 0 ? (
        <div className="flex flex-col gap-space-3">
          <div className="overflow-x-auto rounded-lg border border-mono-grey-200 bg-white shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600">
            <table className="w-full min-w-[1000px] border-collapse text-left">
              <thead>
                <tr className="border-b border-mono-grey-200 bg-mono-grey-50 dark:border-mono-grey-700 dark:bg-mono-coal-700">
                  {["User", "Comment", "Post", "Status", "Appeal", "Updated", "Actions"].map((heading) => (
                    <th
                      key={heading}
                      className="px-space-3 py-space-2 text-overline technical-label font-semibold uppercase tracking-wider text-mono-grey-500 dark:text-mono-grey-300"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((comment) => (
                  <tr
                    key={comment._id}
                    className="border-b border-mono-grey-100 align-top hover:bg-mono-grey-50 dark:border-mono-grey-800 dark:hover:bg-mono-coal-700"
                  >
                    <td className="px-space-3 py-space-2 text-mono-coal-500 dark:text-white">
                      {comment.userId?.name || "Unknown user"}
                      {comment.userId?.email ? (
                        <Text scale={100} className="block text-mono-grey-400 dark:text-mono-grey-300">
                          {comment.userId.email}
                        </Text>
                      ) : null}
                    </td>
                    <td className="max-w-[360px] px-space-3 py-space-2 text-mono-coal-500 dark:text-white">
                      {comment.content}
                    </td>
                    <td className="px-space-3 py-space-2 text-mono-coal-500 dark:text-white">
                      {comment.postId?.title || "-"}
                    </td>
                    <td className="px-space-3 py-space-2">
                      <Select
                        aria-label="Comment status"
                        value={comment.status}
                        onChange={(event) => {
                          if (event.target.value === "hidden") { setHideTarget(comment); setHideReason("other"); setHideExplanation(""); }
                          else statusMutation.mutate({ id: comment._id, status: event.target.value });
                        }}
                        disabled={statusMutation.isPending}
                        className="w-auto py-nano text-xs"
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </Select>
                    </td>
                    <td className="px-space-3 py-space-2">
                      <div className="flex flex-wrap items-center gap-space-1">
                        <Select
                          aria-label="Appeal status"
                          value={comment.appeal?.status || "none"}
                          onChange={(event) => {
                            const status = event.target.value;
                            const adminExplanation = ["accepted", "rejected"].includes(status) ? window.prompt("Optional explanation for the author:") || "" : "";
                            appealMutation.mutate({ id: comment._id, status, adminExplanation });
                          }}
                          disabled={appealMutation.isPending}
                          className="w-auto py-nano text-xs"
                        >
                          {appealOptions.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </Select>
                        <Tag tone={comment.appeal?.status === "accepted" ? "success" : "neutral"}>
                          {comment.appeal?.status || "none"}
                        </Tag>
                      </div>
                    </td>
                    <td className="px-space-3 py-space-2 text-mono-grey-400 dark:text-mono-grey-300">
                      {formatDate(comment.updatedAt)}
                    </td>
                    <td className="px-space-3 py-space-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => statusMutation.mutate({ id: comment._id, status: "deleted" })}
                      >
                        Delete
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
            onPageChange={(page) => setParams((previous) => ({ ...previous, page }))}
          />
        </div>
      ) : null}

      <Modal open={Boolean(hideTarget)} onClose={() => setHideTarget(null)} title="Hide comment" description="Record the moderation reason and a short explanation for the author.">
        <label htmlFor="moderation-reason" className="font-body-sm font-semibold text-mono-coal-500 dark:text-white">Reason</label>
        <Select id="moderation-reason" value={hideReason} onChange={(event) => setHideReason(event.target.value)}>{moderationReasons.map((reason) => <option key={reason} value={reason}>{reason}</option>)}</Select>
        <FormField id="moderation-explanation" label="Explanation" multiline rows={3} inputProps={{ value: hideExplanation, onChange: (event) => setHideExplanation(event.target.value), maxLength: 1000 }} />
        <div className="flex justify-end gap-space-2"><Button variant="outline" onClick={() => setHideTarget(null)}>Cancel</Button><Button disabled={statusMutation.isPending} onClick={() => { statusMutation.mutate({ id: hideTarget._id, status: "hidden", moderation: { reason: hideReason, explanation: hideExplanation.trim() } }); setHideTarget(null); }}>Hide comment</Button></div>
      </Modal>
    </section>
  );
}
