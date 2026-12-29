import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ThemeCtaButton } from "../atoms/Button.jsx";
import { Text } from "../atoms/Text.jsx";
import { FormField } from "../molecules/FormField.jsx";
import { StateCard } from "../molecules/StateCard.jsx";
import { contentApi } from "../../services/api/content.api.js";
import { useAuthStore } from "../../shared/store/auth.store.js";

const commentSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Comment cannot be empty")
    .max(2000, "Comment cannot exceed 2000 characters")
});

function formatDate(value) {
  if (!value) {
    return "";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function getInitials(name) {
  if (!name) {
    return "U";
  }

  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export function CommentSection({ postId, commentsCount = 0, onCountChange }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const userName = useAuthStore((state) => state.user?.name);
  const queryClient = useQueryClient();
  const [replyingTo, setReplyingTo] = useState(null);
  const [feedback, setFeedback] = useState("");

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(commentSchema),
    defaultValues: { content: "" }
  });

  const commentsQuery = useInfiniteQuery({
    queryKey: ["journal-comments", postId],
    queryFn: async ({ pageParam = 1 }) =>
      (await contentApi.listJournalComments(postId, { page: pageParam, limit: 10 })).data.data,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => (lastPage.meta?.hasMore ? lastPage.meta.page + 1 : undefined),
    enabled: Boolean(postId)
  });

  const comments = useMemo(
    () => commentsQuery.data?.pages.flatMap((page) => page.items) ?? [],
    [commentsQuery.data]
  );
  const total = commentsQuery.data?.pages[0]?.meta?.total ?? commentsCount;
  const topComments = comments.filter((comment) => !comment.parentId);

  const repliesByParent = useMemo(() => {
    const map = new Map();
    for (const comment of comments) {
      if (!comment.parentId) {
        continue;
      }
      const replies = map.get(comment.parentId) ?? [];
      replies.push(comment);
      map.set(comment.parentId, replies);
    }
    return map;
  }, [comments]);

  const submitMutation = useMutation({
    mutationFn: async ({ content, parentId }) => {
      const response = parentId
        ? await contentApi.replyJournalComment(postId, parentId, content)
        : await contentApi.addJournalComment(postId, content, parentId);
      return response.data.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["journal-comments", postId] });
      onCountChange?.(data?.commentsCount ?? (total ?? 0) + 1);
      setFeedback(parentId ? "Reply posted." : "Comment posted.");
      reset();
      setReplyingTo(null);
    }
  });

  const onSubmit = (values) => {
    setFeedback("");
    submitMutation.mutate({
      content: values.content,
      parentId: replyingTo?._id ?? null
    });
  };

  const startReply = (comment) => {
    setReplyingTo(comment);
    setFeedback("");
  };

  if (!postId) {
    return null;
  }

  return (
    <section
      className="flex flex-col gap-space-3 rounded-md border border-mono-grey-200 bg-white p-space-6 dark:border-mono-grey-700 dark:bg-mono-coal-600"
      aria-labelledby="comments-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-space-2">
        <Text as="h2" id="comments-title" scale={600} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Comments ({total})
        </Text>
        {isAuthenticated ? (
          <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
            Signed in as {userName || "user"}
          </Text>
        ) : (
          <ThemeCtaButton
            as={Link}
            to="/login"
            variant="inverse"
            size="sm"
            pulse={false}
            label="Sign in with Google"
            data-no-reveal
          />
        )}
      </div>

      {isAuthenticated ? (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-space-2 rounded-md bg-mono-grey-50 p-space-3 dark:bg-mono-coal-700">
          <Text scale={300} weight="semibold" className="text-mono-coal-500 dark:text-white">
            {replyingTo ? `Reply to ${replyingTo.userId?.name || "Deleted User"}` : "Add a comment"}
          </Text>
          <FormField
            id="comment-content"
            label="Comment"
            required
            multiline
            rows={4}
            placeholder="Share your thoughts..."
            error={errors.content?.message}
            inputProps={register("content")}
          />
          {feedback ? (
            <Text role="status" scale={200} className="text-mono-coal-700">
              {feedback}
            </Text>
          ) : null}
          {submitMutation.isError ? (
            <Text role="alert" scale={200} weight="medium" className="text-mono-coal-500">
              {submitMutation.error?.message || "Unable to post your comment. Please try again."}
            </Text>
          ) : null}
          <ThemeCtaButton
            type="submit"
            variant="primary"
            size="sm"
            loading={isSubmitting || submitMutation.isPending}
            label={replyingTo ? "Post reply" : "Post comment"}
            className="w-fit"
            data-no-reveal
          />
        </form>
      ) : (
        <div className="flex flex-col items-start gap-space-2 rounded-md bg-mono-grey-50 p-space-3 dark:bg-mono-coal-700">
          <Text scale={300} weight="medium" className="text-mono-coal-500 dark:text-white">
            Join the discussion
          </Text>
          <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
            Sign in with Google to comment or reply to another reader.
          </Text>
          <ThemeCtaButton
            as={Link}
            to="/login"
            variant="inverse"
            size="sm"
            pulse={false}
            label="Sign in with Google"
            data-no-reveal
          />
        </div>
      )}

      {commentsQuery.isLoading ? (
        <StateCard state="loading" title="Loading comments" description="Fetching comments for this article." />
      ) : null}

      {commentsQuery.isError ? (
        <StateCard
          state="error"
          title="Unable to load comments"
          description="Please check your connection and try again."
          actionLabel="Retry"
          onAction={() => commentsQuery.refetch()}
        />
      ) : null}

      {commentsQuery.isSuccess && topComments.length === 0 ? (
        <Text scale={300} className="text-mono-grey-500 dark:text-mono-grey-300">
          No comments yet. Be the first to share your thoughts.
        </Text>
      ) : null}

      <div className="flex flex-col gap-space-8">
        {topComments.map((comment) => (
          <article key={comment._id} className="flex flex-col gap-space-2 border-l-2 border-mono-grey-200 pl-space-3 dark:border-mono-grey-700">
            <div className="flex flex-wrap items-center gap-space-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-mono-coal-100 text-mono-coal-700 dark:bg-mono-coal-900/40 dark:text-mono-coal-200">
                <Text scale={200} weight="semibold">
                  {getInitials(comment.userId?.name || "Deleted User")}
                </Text>
              </span>
              <Text scale={300} weight="semibold" className="text-mono-coal-500 dark:text-white">
                {comment.userId?.name || "Deleted User"}
              </Text>
              <Text scale={100} className="text-mono-grey-400 dark:text-mono-grey-300">
                {formatDate(comment.createdAt)}
              </Text>
            </div>

            <Text scale={300} className="text-mono-coal-500 dark:text-white">
              {comment.content}
            </Text>

            <div className="flex flex-col gap-space-2">
              <ThemeCtaButton
                type="button"
                variant="transparent"
                size="sm"
                pulse={false}
                showArrow={false}
                label="Reply"
                onClick={() => startReply(comment)}
                className="w-fit"
                data-no-reveal
              />

              {(repliesByParent.get(comment._id) ?? []).map((reply) => (
                <div key={reply._id} className="flex flex-col gap-space-2 border-l-2 border-mono-grey-200 pl-space-3 dark:border-mono-grey-700">
                  <div className="flex flex-wrap items-center gap-space-2">
                    <Text scale={200} weight="semibold" className="text-mono-coal-500 dark:text-white">
                      {reply.userId?.name || "Deleted User"}
                    </Text>
                    <Text scale={100} className="text-mono-grey-400 dark:text-mono-grey-300">
                      {formatDate(reply.createdAt)}
                    </Text>
                  </div>
                  <Text scale={200} className="text-mono-coal-500 dark:text-white">
                    {reply.content}
                  </Text>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      {commentsQuery.hasNextPage ? (
        <div className="flex justify-center">
          <ThemeCtaButton
            type="button"
            variant="inverse"
            size="sm"
            pulse={false}
            loading={commentsQuery.isFetchingNextPage}
            label="Load more comments"
            onClick={() => commentsQuery.fetchNextPage()}
            data-no-reveal
          />
        </div>
      ) : null}
    </section>
  );
}

export default CommentSection;
