import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiSelect } from "../../../design-system/atoms/SushiSelect.jsx";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { SushiPagination } from "../../../design-system/molecules/SushiPagination.jsx";
import { adminApi } from "../../../services/api/admin.api.js";
import { AdminPageHeader } from "../components/AdminPageHeader.jsx";

const statusOptions = ["visible", "hidden", "deleted"];
const appealOptions = ["none", "submitted", "under_review", "accepted", "rejected", "withdrawn"];

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString();
}

export default function AdminCommentsPage() {
  const queryClient = useQueryClient();
  const [params, setParams] = useState({ page: 1, limit: 10, search: "", status: "" });

  const query = useQuery({
    queryKey: ["admin-comments", params],
    queryFn: () => adminApi.comments(params)
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }) => adminApi.moderateComment(id, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-comments"] }),
    onError: (error) => window.alert(error?.message || "Unable to update comment.")
  });

  const appealMutation = useMutation({
    mutationFn: ({ id, status }) => adminApi.updateCommentAppeal(id, { appeal: { status } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-comments"] }),
    onError: (error) => window.alert(error?.message || "Unable to update appeal.")
  });

  const items = query.data?.items ?? [];
  const meta = query.data?.meta;

  return (
    <section className="flex flex-col gap-sushi-loose">
      <AdminPageHeader
        title="Comment Moderation"
        badge="MODERATION"
        description="Review comments, hide or delete abusive content, and resolve user appeals."
        actionLabel="Refresh"
        onAction={() => query.refetch()}
      />

      <div className="grid gap-sushi-base md:grid-cols-[1fr_220px]">
        <div className="flex flex-col gap-sushi-nano">
          <SushiText as="label" scale={200} weight="medium" htmlFor="comment-search">
            Search comments
          </SushiText>
          <input
            id="comment-search"
            type="search"
            value={params.search}
            onChange={(event) => setParams((previous) => ({ ...previous, search: event.target.value, page: 1 }))}
            placeholder="Search comment content"
            className="w-full rounded border border-sushi-grey-200 bg-white px-sushi-base py-sushi-small text-sushi-coal-500 dark:border-sushi-grey-700 dark:bg-sushi-coal-600 dark:text-white"
          />
        </div>
        <div className="flex flex-col gap-sushi-nano">
          <SushiText as="label" scale={200} weight="medium" htmlFor="comment-status">
            Status
          </SushiText>
          <select
            id="comment-status"
            value={params.status}
            onChange={(event) => setParams((previous) => ({ ...previous, status: event.target.value, page: 1 }))}
            className="w-full rounded border border-sushi-grey-200 bg-white px-sushi-base py-sushi-small text-sushi-coal-500 dark:border-sushi-grey-700 dark:bg-sushi-coal-600 dark:text-white"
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
        <SushiStateCard state="loading" title="Loading comments" description="Fetching moderation queue." />
      ) : null}

      {query.isError ? (
        <SushiStateCard
          state="error"
          title="Unable to load comments"
          description="Check your admin session and try again."
          actionLabel="Retry"
          onAction={() => query.refetch()}
        />
      ) : null}

      {query.data && items.length === 0 ? (
        <SushiStateCard
          state="empty"
          title="No comments found"
          description="Adjust the filters or wait for new comments."
        />
      ) : null}

      {query.data && items.length > 0 ? (
        <div className="flex flex-col gap-sushi-base">
          <div className="overflow-x-auto rounded-lg border border-sushi-grey-200 bg-white shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
            <table className="w-full min-w-[1000px] border-collapse text-left">
              <thead>
                <tr className="border-b border-sushi-grey-200 bg-sushi-grey-50 dark:border-sushi-grey-700 dark:bg-sushi-coal-700">
                  {["User", "Comment", "Post", "Status", "Appeal", "Updated", "Actions"].map((heading) => (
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
                {items.map((comment) => (
                  <tr
                    key={comment._id}
                    className="border-b border-sushi-grey-100 align-top hover:bg-sushi-grey-50 dark:border-sushi-grey-800 dark:hover:bg-sushi-coal-700"
                  >
                    <td className="px-sushi-base py-sushi-small text-sushi-coal-500 dark:text-white">
                      {comment.userId?.name || "Unknown user"}
                      {comment.userId?.email ? (
                        <SushiText scale={100} className="block text-sushi-grey-400 dark:text-sushi-grey-300">
                          {comment.userId.email}
                        </SushiText>
                      ) : null}
                    </td>
                    <td className="max-w-[360px] px-sushi-base py-sushi-small text-sushi-coal-500 dark:text-white">
                      {comment.content}
                    </td>
                    <td className="px-sushi-base py-sushi-small text-sushi-coal-500 dark:text-white">
                      {comment.postId?.title || "-"}
                    </td>
                    <td className="px-sushi-base py-sushi-small">
                      <SushiSelect
                        aria-label="Comment status"
                        value={comment.status}
                        onChange={(event) =>
                          statusMutation.mutate({ id: comment._id, status: event.target.value })
                        }
                        disabled={statusMutation.isPending}
                        className="w-auto py-nano text-xs"
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </SushiSelect>
                    </td>
                    <td className="px-sushi-base py-sushi-small">
                      <div className="flex flex-wrap items-center gap-sushi-nano">
                        <SushiSelect
                          aria-label="Appeal status"
                          value={comment.appeal?.status || "none"}
                          onChange={(event) =>
                            appealMutation.mutate({ id: comment._id, status: event.target.value })
                          }
                          disabled={appealMutation.isPending}
                          className="w-auto py-nano text-xs"
                        >
                          {appealOptions.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </SushiSelect>
                        <SushiTag tone={comment.appeal?.status === "accepted" ? "success" : "neutral"}>
                          {comment.appeal?.status || "none"}
                        </SushiTag>
                      </div>
                    </td>
                    <td className="px-sushi-base py-sushi-small text-sushi-grey-400 dark:text-sushi-grey-300">
                      {formatDate(comment.updatedAt)}
                    </td>
                    <td className="px-sushi-base py-sushi-small">
                      <SushiButton
                        variant="outline"
                        size="sm"
                        onClick={() => statusMutation.mutate({ id: comment._id, status: "deleted" })}
                      >
                        Delete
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
            onPageChange={(page) => setParams((previous) => ({ ...previous, page }))}
          />
        </div>
      ) : null}
    </section>
  );
}