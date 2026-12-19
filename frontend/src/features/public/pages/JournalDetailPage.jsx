import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiDivider } from "../../../design-system/atoms/SushiDivider.jsx";
import { SushiIcon } from "../../../design-system/atoms/SushiIcon.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { SushiImageFrame } from "../../../design-system/molecules/SushiImageFrame.jsx";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { SushiLikeButton } from "../../../design-system/molecules/SushiLikeButton.jsx";
import { SushiCommentSection } from "../../../design-system/organisms/SushiCommentSection.jsx";
import { contentApi } from "../../../services/api/content.api.js";
import { ApiClientError } from "../../../services/api/client.js";
import { sanitizeHtml } from "../../../shared/utils/sanitize-html.js";

const TYPE_LABELS = {
  article: "Article",
  personal: "Personal",
  tutorial: "Tutorial",
  book: "Book",
  note: "Notes"
};

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

export default function JournalDetailPage() {
  const { slug } = useParams();
  const postQuery = useQuery({
    queryKey: ["journal", slug],
    queryFn: async () => (await contentApi.getJournal(slug)).data.data,
    enabled: Boolean(slug)
  });

  const post = postQuery.data;

  if (postQuery.isLoading) {
    return (
      <SushiStateCard
        state="loading"
        title="Loading article"
        description="Fetching the journal entry."
        className="my-sushi-loose"
      />
    );
  }

  if (postQuery.isError) {
    const notFound =
      postQuery.error instanceof ApiClientError && postQuery.error.statusCode === 404;

    if (notFound) {
      return (
        <div className="flex flex-col items-start gap-sushi-base py-sushi-loose">
          <SushiTag tone="exclusive">404</SushiTag>
          <SushiText as="h1" scale={800} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Article not found
          </SushiText>
          <SushiText scale={400} className="max-w-2xl text-sushi-grey-500 dark:text-sushi-grey-300">
            This article may have been removed or the link may be incorrect. Please browse the Journal
            page to see available entries.
          </SushiText>
          <Link to="/journal">
            <SushiButton variant="solid">Back to journal</SushiButton>
          </Link>
        </div>
      );
    }

    return (
      <SushiStateCard
        state="error"
        title="Unable to load article"
        description="Please check your connection and try again."
        actionLabel="Retry"
        onAction={() => postQuery.refetch()}
        className="my-sushi-loose"
      />
    );
  }

  const categoryName = typeof post.categoryId === "string" ? "" : post.categoryId?.name;
  const authorName = typeof post.authorId === "string" ? "" : post.authorId?.name;
  const typeLabel = TYPE_LABELS[post.postType] || "Article";

  return (
    <article className="flex flex-col gap-sushi-loose py-sushi-loose">
      <div>
        <Link
          to="/journal"
          className="inline-flex items-center gap-sushi-nano text-sushi-grey-500 transition-colors hover:text-sushi-red-500 dark:text-sushi-grey-300"
        >
          <SushiIcon name="arrowLeft" size={14} />
          Back to journal
        </Link>
      </div>

      <SushiImageFrame
        src={post.coverImage?.url || ""}
        alt={post.coverImage?.alt || post.title}
        heading={post.title}
        subText={typeLabel}
        aspectClass="aspect-video"
      />

      <div className="flex flex-wrap items-center gap-sushi-small">
        {categoryName ? <SushiTag tone="info">{categoryName}</SushiTag> : null}
        <SushiTag tone="neutral">{typeLabel}</SushiTag>
      </div>

      <SushiText as="h1" scale={800} weight="semibold" className="text-sushi-coal-500 dark:text-white">
        {post.title}
      </SushiText>

      <SushiText as="p" scale={500} className="max-w-3xl text-sushi-grey-500 dark:text-sushi-grey-300">
        {post.excerpt}
      </SushiText>

      <div className="flex flex-wrap items-center gap-sushi-small text-sushi-grey-500 dark:text-sushi-grey-300">
        <SushiText scale={200}>{formatDate(post.publishedAt || post.createdAt)}</SushiText>
        {post.readingTime ? (
          <SushiText scale={200}>{post.readingTime} min read</SushiText>
        ) : null}
        {authorName ? <SushiText scale={200}>By {authorName}</SushiText> : null}
        {typeof post.likesCount === "number" ? (
          <SushiText scale={200}>{post.likesCount} likes</SushiText>
        ) : null}
        {typeof post.commentsCount === "number" ? (
          <SushiText scale={200}>{post.commentsCount} comments</SushiText>
        ) : null}
      </div>

      <SushiDivider />

      <div
        className="journal-content max-w-3xl text-sushi-coal-500 dark:text-white"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content) }}
      />

      <section className="flex flex-col gap-sushi-loose">
        <div className="flex flex-wrap items-center gap-sushi-small">
          <SushiLikeButton
            postId={post._id}
            initialLikesCount={post.likesCount ?? 0}
            onChange={(data) =>
              postQuery.setData((previous) =>
                previous ? { ...previous, likesCount: data.likesCount } : previous
              )
            }
          />
        </div>

        <SushiCommentSection
          postId={post._id}
          commentsCount={post.commentsCount ?? 0}
          onCountChange={(count) =>
            postQuery.setData((previous) =>
              previous ? { ...previous, commentsCount: count } : previous
            )
          }
        />
      </section>

      <section className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-sushi-grey-50 p-sushi-loose dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
        <SushiText as="h2" scale={600} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Have a question or a project in mind?
        </SushiText>
        <SushiText scale={300} className="text-sushi-grey-500 dark:text-sushi-grey-300">
          Send a message and I will reply with the next step.
        </SushiText>
        <Link to="/contact">
          <SushiButton variant="solid" size="sm">
            Go to contact
          </SushiButton>
        </Link>
      </section>
    </article>
  );
}
