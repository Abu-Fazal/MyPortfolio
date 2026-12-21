import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Divider } from "../../../design-system/atoms/Divider.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { ImageFrame } from "../../../design-system/molecules/ImageFrame.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { LikeButton } from "../../../design-system/molecules/LikeButton.jsx";
import { CommentSection } from "../../../design-system/organisms/CommentSection.jsx";
import { contentApi } from "../../../services/api/content.api.js";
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
    month: "short",
    day: "numeric"
  });
}

export default function JournalDetailPage() {
  const { slug } = useParams();
  const postQuery = useQuery({
    queryKey: ["journal-post", slug],
    queryFn: async () => (await contentApi.getJournalPost(slug)).data.data,
    enabled: Boolean(slug)
  });

  if (postQuery.isLoading) {
    return <StateCard state="loading" title="Loading article" description="Fetching journal content." />;
  }

  if (postQuery.isError) {
    return (
      <StateCard
        state="error"
        title="Unable to load article"
        description="Please check your connection and try again."
        actionLabel="Retry"
        onAction={() => postQuery.refetch()}
      />
    );
  }

  const post = postQuery.data;
  if (!post) {
    return <StateCard state="empty" title="Article not found" description="The requested article does not exist." />;
  }

  const cover = post.coverImage?.url || "";
  const category = typeof post.categoryId === "string" ? null : post.categoryId;
  const categoryName = category?.name;
  const typeLabel = TYPE_LABELS[post.postType] || "Article";
  const date = formatDate(post.publishedAt || post.createdAt);
  const readTime = post.readingTime ? `${post.readingTime} min read` : "";

  return (
    <article className="flex flex-col gap-mono-loose py-mono-loose">
      <section className="flex flex-col gap-mono-base">
        <ImageFrame
          src={cover}
          alt={post.title}
          heading={post.title}
          subText={typeLabel}
          aspectClass="aspect-video"
        />
        <div className="flex flex-wrap items-center gap-mono-small">
          {categoryName ? <Tag tone="info">{categoryName}</Tag> : null}
          <Tag tone="neutral">{typeLabel}</Tag>
        </div>
        <Text as="h1" scale={800} weight="semibold" className="text-mono-coal-500 dark:text-white">
          {post.title}
        </Text>
        <div className="flex flex-wrap items-center gap-mono-small text-mono-grey-400 dark:text-mono-grey-300">
          <Text scale={200}>{date}</Text>
          {readTime ? <Text scale={200}>{`| ${readTime}`}</Text> : null}
        </div>
        <Divider />
      </section>

      <section className="flex flex-col gap-mono-base">
        <div
          className="journal-content max-w-3xl text-mono-coal-500 dark:text-white"
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content) }}
        />
      </section>

      <section className="flex flex-col gap-mono-base">
        <div className="flex flex-wrap items-center gap-mono-small">
          <LikeButton
            postId={post._id}
            initialLikesCount={post.likesCount ?? 0}
            onChange={(data) =>
              postQuery.setData((previous) =>
                previous ? { ...previous, likesCount: data.likesCount } : previous
              )
            }
          />
        </div>

        <CommentSection
          postId={post._id}
          commentsCount={post.commentsCount ?? 0}
          onCountChange={(count) =>
            postQuery.setData((previous) =>
              previous ? { ...previous, commentsCount: count } : previous
            )
          }
        />
      </section>

      <Link to="/journal" className="inline-flex items-center gap-mono-small">
        <Button variant="outline" size="sm">
          <Icon name="arrowLeft" size={14} />
          Back to journal
        </Button>
      </Link>
    </article>
  );
}
