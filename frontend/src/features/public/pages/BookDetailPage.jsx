import React from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { ImageFrame } from "../../../design-system/molecules/ImageFrame.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { contentApi } from "../../../services/api/content.api.js";
import { findInitialBookBySlug } from "../data/initialResources.js";
import { PageSEO } from "../../../shared/components/PageSEO.jsx";
import { ContentsPageTurnReader, PdfPageTurnReader } from "../components/PageTurnReader.jsx";

export default function BookDetailPage() {
  const { slug } = useParams();
  const location = useLocation();
  const startAtContents = new URLSearchParams(location.search).get("view") === "contents";

  const bookQuery = useQuery({
    queryKey: ["book", slug],
    queryFn: async () => (await contentApi.getBook(slug)).data.data,
    enabled: Boolean(slug),
    retry: false
  });

  const initialBook = findInitialBookBySlug(slug);
  const usingInitialBook = Boolean(!bookQuery.data && bookQuery.isError && initialBook);
  const book = bookQuery.data || (usingInitialBook ? initialBook : null);
  const isFree = book?.accessType === "free";

  const readQuery = useQuery({
    queryKey: ["book-read", slug],
    queryFn: async () => (await contentApi.readBook(slug)).data.data,
    enabled: Boolean(slug && isFree && !usingInitialBook),
    retry: false
  });

  const readUrl = usingInitialBook ? book?.pdfUrl ?? "" : readQuery.data?.url ?? book?.pdfUrl ?? "";
  const readerLoading = !usingInitialBook && readQuery.isLoading;
  const readerError = !usingInitialBook && readQuery.isError;

  if (bookQuery.isLoading) {
    return (
      <StateCard
        state="loading"
        title="Loading book"
        description="Fetching book details and access information."
      />
    );
  }

  if (!book) {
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
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-space-6 px-6 pb-16 pt-24 sm:px-8">
      <PageSEO title={`${book.title} | Abu Fazal`} description={book.description || `Book details for ${book.title}.`} path={`/books/${encodeURIComponent(book.slug || slug)}`} image={book.coverImage?.url || undefined} />
      <div>
        <ThemeCtaButton
          as={Link}
          to="/books"
          variant="transparent"
          size="sm"
          pulse={false}
          label="Back to books"
          data-no-reveal
        />
      </div>

      <div className="grid gap-space-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <ImageFrame
          src={book.coverImage?.url || ""}
          alt={book.coverImage?.alt || book.title}
          heading={book.title}
          subText={book.author}
          aspectClass="aspect-video"
        />

        <div className="flex flex-col gap-space-3">
          <div className="flex flex-wrap items-center gap-space-2">
            <Tag tone={isFree ? "success" : "warning"}>{isFree ? "Free" : "Paid"}</Tag>
            {book.category ? <Tag tone="neutral">{book.category}</Tag> : null}
            <Tag tone="info">PDF</Tag>
          </div>

          <Text as="h1" scale={800} weight="semibold" className="theme-gradient-text w-fit">
            {book.title}
          </Text>

          <Text scale={400} weight="medium" className="text-text-secondary">
            By {book.author}
          </Text>

          <Text scale={300} className="text-text-secondary">
            {book.description}
          </Text>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {isFree ? (
              <>
                <ThemeCtaButton
                  href={readUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="primary"
                  size="md"
                  label="Read online"
                  data-no-reveal
                />
                <ThemeCtaButton
                  href={readUrl}
                  download
                  variant="inverse"
                  size="md"
                  label="Download PDF"
                  data-no-reveal
                />
              </>
            ) : (
              <Text scale={300} weight="medium" className="text-text">
                Paid resource: details and Table of Contents only. Reading and downloading are disabled.
              </Text>
            )}
          </div>
        </div>
      </div>

      {(isFree && readUrl) || (!isFree && book.tableOfContents?.length) ? (
        <section className="theme-card flex flex-col gap-space-3 rounded-[16px] p-space-6" aria-labelledby="book-reader">
          <div className="relative z-[2] flex flex-wrap items-center justify-between gap-space-2">
            <Text as="h2" id="book-reader" scale={600} weight="semibold" className="text-text">
              Read online
            </Text>
            <Text scale={200} className="text-text-muted">
            {isFree ? "Free public reading" : "Contents preview"}
            </Text>
          </div>

          {readerLoading ? (
            <StateCard state="loading" title="Preparing reader" description="Loading the book PDF." />
          ) : readerError ? (
            <StateCard
              state="error"
              title="Unable to load the reader"
              description="You can still use the download link above."
              actionLabel="Retry"
              onAction={() => readQuery.refetch()}
            />
          ) : isFree ? <PdfPageTurnReader sourceUrl={readUrl} title={book.title} coverUrl={book.coverImage?.url || ""} tableOfContents={book.tableOfContents || []} startAtContents={startAtContents} /> : <ContentsPageTurnReader title={book.title} coverUrl={book.coverImage?.url || ""} tableOfContents={book.tableOfContents || []} startAtContents={startAtContents} />}
        </section>
      ) : null}
    </div>
  );
}
