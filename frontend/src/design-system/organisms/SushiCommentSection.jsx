import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiText } from "../atoms/SushiText.jsx";
import { SushiFormField } from "../molecules/SushiFormField.jsx";
import { SushiStateCard } from "../molecules/SushiStateCard.jsx";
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

export function SushiCommentSection({ postId, commentsCount = 0, onCountChange }) {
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
      className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose dark:border-sushi-grey-700 dark:bg-sushi-coal-600"
      aria-labelledby="comments-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-sushi-small">
        <SushiText as="h2" id="comments-title" scale={600} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Comments ({total})
        </SushiText>
        {isAuthenticated ? (
          <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
            Signed in as {userName || "user"}
          </SushiText>
        ) : (
          <Link to="/login">
            <SushiButton variant="outline" size="sm">
              Sign in with Google
            </SushiButton>
          </Link>
        )}
      </div>

      {isAuthenticated ? (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-sushi-small rounded-lg bg-sushi-grey-50 p-sushi-base dark:bg-sushi-coal-700">
          <SushiText scale={300} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            {replyingTo ? `Reply to ${replyingTo.userId?.name ?? "user"}` : "Add a comment"}
          </SushiText>
          <SushiFormField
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
            <SushiText role="status" scale={200} className="text-sushi-teal-700 dark:text-sushi-teal-200">
              {feedback}
            </SushiText>
          ) : null}
          {submitMutation.isError ? (
            <SushiText role="alert" scale={200} weight="medium" className="text-sushi-red-500">
              {submitMutation.error?.message || "Unable to post your comment. Please try again."}
            </SushiText>
          ) : null}
          <SushiButton type="submit" size="sm" loading={isSubmitting || submitMutation.isPending}>
            {replyingTo ? "Post reply" : "Post comment"}
          </SushiButton>
        </form>
      ) : (
        <div className="flex flex-col items-start gap-sushi-small rounded-lg bg-sushi-grey-50 p-sushi-base dark:bg-sushi-coal-700">
          <SushiText scale={300} weight="medium" className="text-sushi-coal-500 dark:text-white">
            Join the discussion
          </SushiText>
          <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
            Sign in with Google to comment or reply to another reader.
          </SushiText>
          <Link to="/login">
            <SushiButton variant="outline" size="sm">
              Sign in with Google
            </SushiButton>
          </Link>
        </div>
      )}

      {commentsQuery.isLoading ? (
        <SushiStateCard state="loading" title="Loading comments" description="Fetching comments for this article." />
      ) : null}

      {commentsQuery.isError ? (
        <SushiStateCard
          state="error"
          title="Unable to load comments"
          description="Please check your connection and try again."
          actionLabel="Retry"
          onAction={() => commentsQuery.refetch()}
        />
      ) : null}

      {commentsQuery.isSuccess && topComments.length === 0 ? (
        <SushiText scale={300} className="text-sushi-grey-500 dark:text-sushi-grey-300">
          No comments yet. Be the first to share your thoughts.
        </SushiText>
      ) : null}

      <div className="flex flex-col gap-sushi-loose">
        {topComments.map((comment) => (
          <article key={comment._id} className="flex flex-col gap-sushi-small border-l-2 border-sushi-grey-200 pl-sushi-base dark:border-sushi-grey-700">
            <div className="flex flex-wrap items-center gap-sushi-small">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sushi-teal-100 text-sushi-teal-700 dark:bg-sushi-teal-900/40 dark:text-sushi-teal-200">
                <SushiText scale={200} weight="semibold">
                  {getInitials(comment.userId?.name)}
                </SushiText>
              </span>
              <SushiText scale={300} weight="semibold" className="text-sushi-coal-500 dark:text-white">
                {comment.userId?.name || "User"}
              </SushiText>
              <SushiText scale={100} className="text-sushi-grey-400 dark:text-sushi-grey-300">
                {formatDate(comment.createdAt)}
              </SushiText>
            </div>

            <SushiText scale={300} className="text-sushi-coal-500 dark:text-white">
              {comment.content}
            </SushiText>

            <div className="flex flex-col gap-sushi-small">
              <SushiButton variant="textOnly" size="sm" onClick={() => startReply(comment)}>
                Reply
              </SushiButton>

              {(repliesByParent.get(comment._id) ?? []).map((reply) => (
                <div key={reply._id} className="flex flex-col gap-sushi-small border-l-2 border-sushi-grey-200 pl-sushi-base dark:border-sushi-grey-700">
                  <div className="flex flex-wrap items-center gap-sushi-small">
                    <SushiText scale={200} weight="semibold" className="text-sushi-coal-500 dark:text-white">
                      {reply.userId?.name || "User"}
                    </SushiText>
                    <SushiText scale={100} className="text-sushi-grey-400 dark:text-sushi-grey-300">
                      {formatDate(reply.createdAt)}
                    </SushiText>
                  </div>
                  <SushiText scale={200} className="text-sushi-coal-500 dark:text-white">
                    {reply.content}
                  </SushiText>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      {commentsQuery.hasNextPage ? (
        <div className="flex justify-center">
          <SushiButton
            variant="outline"
            size="sm"
            loading={commentsQuery.isFetchingNextPage}
            onClick={() => commentsQuery.fetchNextPage()}
          >
            Load more comments
          </SushiButton>
        </div>
      ) : null}
    </section>
  );
}

export default SushiCommentSection;