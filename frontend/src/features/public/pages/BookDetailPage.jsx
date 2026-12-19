import React from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { ImageFrame } from "../../../design-system/molecules/ImageFrame.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { contentApi } from "../../../services/api/content.api.js";

export default function BookDetailPage() {
  const { slug } = useParams();

  const bookQuery = useQuery({
    queryKey: ["book", slug],
    queryFn: async () => (await contentApi.getBook(slug)).data.data,
    enabled: Boolean(slug)
  });

  const book = bookQuery.data;
  const isFree = book?.accessType === "free";

  const readQuery = useQuery({
    queryKey: ["book-read", slug],
    queryFn: async () => (await contentApi.readBook(slug)).data.data,
    enabled: Boolean(slug && isFree),
    retry: false
  });

  const readUrl = readQuery.data?.url ?? book?.pdfUrl ?? "";

  if (bookQuery.isLoading) {
    return (
      <StateCard
        state="loading"
        title="Loading book"
        description="Fetching book details and access information."
      />
    );
  }

  if (bookQuery.isError) {
    const isNotFound = bookQuery.error?.statusCode === 404;

    return (
      <StateCard
        state="error"
        title={isNotFound ? "Book not found" : "Unable to load book"}
        description={
          isNotFound
            ? "The book you are looking for may have been removed or the link may be incorrect."
            : "Please check your connection and try again."
        }
        actionLabel={isNotFound ? "Back to books" : "Retry"}
        onAction={() => (isNotFound ? (window.location.href = "/books") : bookQuery.refetch())}
      />
    );
  }

  return (
    <div className="flex flex-col gap-mono-loose py-mono-loose">
      <div>
        <Link to="/books">
          <Button variant="textOnly" size="sm">
            <Icon name="arrowLeft" size={16} />
            Back to books
          </Button>
        </Link>
      </div>

      <div className="grid gap-mono-loose lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <ImageFrame
          src={book.coverImage?.url || ""}
          alt={book.coverImage?.alt || book.title}
          heading={book.title}
          subText={book.author}
          aspectClass="aspect-video"
        />

        <div className="flex flex-col gap-mono-base">
          <div className="flex flex-wrap items-center gap-mono-small">
            <Tag tone={isFree ? "success" : "warning"}>{isFree ? "Free" : "Paid"}</Tag>
            {book.category ? <Tag tone="neutral">{book.category}</Tag> : null}
            <Tag tone="info">PDF</Tag>
          </div>

          <Text as="h1" scale={800} weight="semibold" className="text-mono-coal-500 dark:text-white">
            {book.title}
          </Text>

          <Text scale={400} weight="medium" className="text-mono-grey-500 dark:text-mono-grey-300">
            By {book.author}
          </Text>

          <Text scale={300} className="text-mono-coal-500 dark:text-white">
            {book.description}
          </Text>

          <div className="flex flex-wrap items-center gap-mono-small">
            {isFree ? (
              <>
                <a href={readUrl} target="_blank" rel="noreferrer">
                  <Button variant="solid">Read online</Button>
                </a>
                <a href={readUrl} download>
                  <Button variant="outline">Download PDF</Button>
                </a>
              </>
            ) : (
              <Text scale={300} weight="medium" className="text-mono-coal-500 dark:text-white">
                Paid resource: details and Table of Contents only. Reading and downloading are disabled.
              </Text>
            )}
          </div>
        </div>
      </div>

      <section className="flex flex-col gap-mono-base rounded-lg border border-mono-grey-200 bg-white p-mono-loose shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600" aria-labelledby="book-toc">
        <Text as="h2" id="book-toc" scale={600} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Table of Contents
        </Text>
        {book.tableOfContents?.length ? (
          <ol className="flex list-decimal flex-col gap-mono-small pl-mono-loose text-mono-coal-500 dark:text-white">
            {book.tableOfContents.map((item, index) => (
              <li key={`${book._id}-toc-${index}`}>
                <Text scale={300}>{item}</Text>
              </li>
            ))}
          </ol>
        ) : (
          <Text scale={300} className="text-mono-grey-500 dark:text-mono-grey-300">
            No table of contents is provided for this book.
          </Text>
        )}
      </section>

      {isFree && readUrl ? (
        <section className="flex flex-col gap-mono-base rounded-lg border border-mono-grey-200 bg-white p-mono-loose shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600" aria-labelledby="book-reader">
          <div className="flex flex-wrap items-center justify-between gap-mono-small">
            <Text as="h2" id="book-reader" scale={600} weight="semibold" className="text-mono-coal-500 dark:text-white">
              Read online
            </Text>
            <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
              Free public reading
            </Text>
          </div>

          {readQuery.isLoading ? (
            <StateCard state="loading" title="Preparing reader" description="Loading the book PDF." />
          ) : readQuery.isError ? (
            <StateCard
              state="error"
              title="Unable to load the reader"
              description="You can still use the download link above."
              actionLabel="Retry"
              onAction={() => readQuery.refetch()}
            />
          ) : (
            <iframe
              src={readUrl}
              title={`${book.title} PDF`}
              className="h-[600px] w-full rounded-lg border border-mono-grey-200 dark:border-mono-grey-700"
            />
          )}
        </section>
      ) : null}
    </div>
  );
}
