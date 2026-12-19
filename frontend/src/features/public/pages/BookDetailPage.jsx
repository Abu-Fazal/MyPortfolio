import React from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiIcon } from "../../../design-system/atoms/SushiIcon.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { SushiImageFrame } from "../../../design-system/molecules/SushiImageFrame.jsx";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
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
      <SushiStateCard
        state="loading"
        title="Loading book"
        description="Fetching book details and access information."
      />
    );
  }

  if (bookQuery.isError) {
    const isNotFound = bookQuery.error?.statusCode === 404;

    return (
      <SushiStateCard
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
    <div className="flex flex-col gap-sushi-loose py-sushi-loose">
      <div>
        <Link to="/books">
          <SushiButton variant="textOnly" size="sm">
            <SushiIcon name="arrowLeft" size={16} />
            Back to books
          </SushiButton>
        </Link>
      </div>

      <div className="grid gap-sushi-loose lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <SushiImageFrame
          src={book.coverImage?.url || ""}
          alt={book.coverImage?.alt || book.title}
          heading={book.title}
          subText={book.author}
          aspectClass="aspect-video"
        />

        <div className="flex flex-col gap-sushi-base">
          <div className="flex flex-wrap items-center gap-sushi-small">
            <SushiTag tone={isFree ? "success" : "warning"}>{isFree ? "Free" : "Paid"}</SushiTag>
            {book.category ? <SushiTag tone="neutral">{book.category}</SushiTag> : null}
            <SushiTag tone="info">PDF</SushiTag>
          </div>

          <SushiText as="h1" scale={800} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            {book.title}
          </SushiText>

          <SushiText scale={400} weight="medium" className="text-sushi-grey-500 dark:text-sushi-grey-300">
            By {book.author}
          </SushiText>

          <SushiText scale={300} className="text-sushi-coal-500 dark:text-white">
            {book.description}
          </SushiText>

          <div className="flex flex-wrap items-center gap-sushi-small">
            {isFree ? (
              <>
                <a href={readUrl} target="_blank" rel="noreferrer">
                  <SushiButton variant="solid">Read online</SushiButton>
                </a>
                <a href={readUrl} download>
                  <SushiButton variant="outline">Download PDF</SushiButton>
                </a>
              </>
            ) : (
              <SushiText scale={300} weight="medium" className="text-sushi-yellow-800 dark:text-sushi-yellow-200">
                Paid resource: details and Table of Contents only. Reading and downloading are disabled.
              </SushiText>
            )}
          </div>
        </div>
      </div>

      <section className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600" aria-labelledby="book-toc">
        <SushiText as="h2" id="book-toc" scale={600} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Table of Contents
        </SushiText>
        {book.tableOfContents?.length ? (
          <ol className="flex list-decimal flex-col gap-sushi-small pl-sushi-loose text-sushi-coal-500 dark:text-white">
            {book.tableOfContents.map((item, index) => (
              <li key={`${book._id}-toc-${index}`}>
                <SushiText scale={300}>{item}</SushiText>
              </li>
            ))}
          </ol>
        ) : (
          <SushiText scale={300} className="text-sushi-grey-500 dark:text-sushi-grey-300">
            No table of contents is provided for this book.
          </SushiText>
        )}
      </section>

      {isFree && readUrl ? (
        <section className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600" aria-labelledby="book-reader">
          <div className="flex flex-wrap items-center justify-between gap-sushi-small">
            <SushiText as="h2" id="book-reader" scale={600} weight="semibold" className="text-sushi-coal-500 dark:text-white">
              Read online
            </SushiText>
            <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
              Free public reading
            </SushiText>
          </div>

          {readQuery.isLoading ? (
            <SushiStateCard state="loading" title="Preparing reader" description="Loading the book PDF." />
          ) : readQuery.isError ? (
            <SushiStateCard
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
              className="h-[600px] w-full rounded-lg border border-sushi-grey-200 dark:border-sushi-grey-700"
            />
          )}
        </section>
      ) : null}
    </div>
  );
}