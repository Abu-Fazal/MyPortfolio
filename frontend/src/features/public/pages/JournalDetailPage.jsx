import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { ElasticDivider } from "../../../design-system/atoms/Divider.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { LikeButton } from "../../../design-system/molecules/LikeButton.jsx";
import { CommentSection } from "../../../design-system/organisms/CommentSection.jsx";
import { contentApi } from "../../../services/api/content.api.js";
import { ApiClientError } from "../../../services/api/client.js";
import { sanitizeHtml } from "../../../shared/utils/sanitize-html.js";
import { PageSEO, SITE_URL } from "../../../shared/components/PageSEO.jsx";
import { findSampleArticleBySlug, getSampleRelatedArticles } from "./JournalPage.jsx";

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

function prepareArticleContent(dirtyContent) {
  const cleanContent = sanitizeHtml(dirtyContent);
  const headings = [];
  const seenIds = new Set();
  const html = cleanContent.replace(/<h([2-3])([^>]*)>([\s\S]*?)<\/h\1>/gi, (match, level, attributes, inner) => {
    const title = inner.replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/\s+/g, " ").trim();
    if (!title) return match;
    const baseId = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `section-${headings.length + 1}`;
    let id = baseId;
    let suffix = 2;
    while (seenIds.has(id)) id = `${baseId}-${suffix++}`;
    seenIds.add(id);
    headings.push({ id, title, level: Number(level) });
    return `<h${level}${attributes} id="${id}">${inner}</h${level}>`;
  });
  return { html, headings };
}

function NewsletterForm({ compact = false }) {
  const [status, setStatus] = useState(() => typeof window !== "undefined" && new URLSearchParams(window.location.search).get("newsletter") === "confirmed" ? "Subscription confirmed. Thanks for joining." : "");
  const [submitting, setSubmitting] = useState(false);
  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = new FormData(form).get("email");
    if (typeof email !== "string" || !email.trim()) return;
    setSubmitting(true);
    setStatus("");
    try {
      await contentApi.subscribeToJournal(email.trim());
      setStatus("Check your inbox for a confirmation link.");
      form.reset();
    } catch (error) {
      setStatus(error?.message || "Unable to submit right now.");
    } finally { setSubmitting(false); }
  }

  return (
    <section className={`rounded-[16px] border border-border-subtle bg-surface text-text shadow-[var(--card-shadow-std)] ${compact ? "p-5" : "p-6 md:p-5"}`} aria-labelledby={compact ? "dispatch-title-mobile" : "dispatch-title-sidebar"}>
      <h2 id={compact ? "dispatch-title-mobile" : "dispatch-title-sidebar"} className="font-sans text-lg font-semibold text-text">Journal Updates</h2>
      <p className="mt-3 font-body-md leading-relaxed text-text-secondary">Get occasional notes on web development, the MERN stack, AI-assisted development and teaching. No spam.</p>
      <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3">
        <label htmlFor={compact ? "dispatch-email-mobile" : "dispatch-email-sidebar"} className="sr-only">Your email</label>
        <input id={compact ? "dispatch-email-mobile" : "dispatch-email-sidebar"} name="email" type="email" required placeholder="Enter your email" className="h-12 w-full rounded-[10px] border border-border-strong bg-surface-raised px-4 font-body-md text-text placeholder:text-text-muted focus:border-accent focus:outline-none" />
        <button type="submit" disabled={submitting} className="h-11 w-full rounded-[10px] bg-cta-bg font-code-sm font-semibold uppercase text-cta-text transition-opacity hover:opacity-90 disabled:opacity-60">{submitting ? "Sending…" : "Subscribe"}</button>
      </form>
      {status ? <p role="status" className="mt-3 font-body-sm text-accent">{status}</p> : null}
    </section>
  );
}

function TableOfContents({ headings, mobile = false }) {
  if (headings.length === 0) return null;
  return (
    <nav aria-label="Table of contents" className={`border border-outline-variant bg-surface-container-low p-5 ${mobile ? "" : "sticky top-20"}`}>
      <div className="relative pb-3">
        <h2 className="font-code-sm font-semibold uppercase tracking-wide text-primary">Table of contents</h2>
        <ElasticDivider variant="border" position="bottom" />
      </div>
      <ol className="mt-3 flex flex-col gap-3">
        {headings.map((heading, index) => (
          <li key={heading.id} className={heading.level === 3 ? "pl-3" : ""}>
            <a href={`#${heading.id}`} className="flex items-start justify-between gap-3 font-body-md text-on-surface-variant transition-colors hover:text-primary">
              <span>{index + 1}. {heading.title}</span><span className="font-code-sm">{String(index + 1).padStart(2, "0")}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function ShareActions({ title, compact = false }) {
  const [copied, setCopied] = useState(false);
  const currentUrl = typeof window === "undefined" ? "" : window.location.href;
  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(title);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={`flex ${compact ? "flex-col md:flex-row" : "flex-wrap"} gap-2`}>
      <Button type="button" variant="outline" size="sm" onClick={copyLink} className="!min-h-10 !rounded-none !font-code-sm !uppercase !tracking-wide">
        <Icon name="copy" size={14} />{copied ? "Copied" : "Copy link"}
      </Button>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center justify-center gap-2 border border-outline px-3 font-code-sm uppercase tracking-wide text-on-surface hover:bg-surface-variant"><Icon name="linkedin" size={14} />LinkedIn</a>
      <a href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center justify-center gap-2 border border-outline px-3 font-code-sm uppercase tracking-wide text-on-surface hover:bg-surface-variant"><Icon name="message" size={14} />WhatsApp</a>
    </div>
  );
}

export default function JournalDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  const postQuery = useQuery({
    queryKey: ["journal-post", slug],
    queryFn: async () => (await contentApi.getJournal(slug)).data.data,
    enabled: Boolean(slug),
    retry: false
  });
  const relatedQuery = useQuery({
    queryKey: ["journal-related", slug],
    queryFn: async () => (await contentApi.listJournal({ page: 1, limit: 4 })).data.data.items,
    enabled: Boolean(slug),
    staleTime: 60000,
    retry: false
  });

  const fallbackPost = findSampleArticleBySlug(slug);
  const post = postQuery.data || (!postQuery.isLoading ? fallbackPost : null);
  const isSamplePost = Boolean(post?.isSample);
  const preparedContent = useMemo(() => prepareArticleContent(post?.content), [post?.content]);
  const contentRef = useRef(null);
  const [readingProgress, setReadingProgress] = useState(0);

  const updateReadingProgress = useCallback(() => {
    const element = contentRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const scrollTop = window.scrollY || window.pageYOffset || 0;
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
    const elementTop = rect.top + scrollTop;
    const readableDistance = rect.height - viewportHeight;

    let ratio;
    if (readableDistance > 0) {
      ratio = (scrollTop - elementTop) / readableDistance;
    } else {
      const documentDistance = document.documentElement.scrollHeight - viewportHeight;
      ratio = documentDistance > 0 ? scrollTop / documentDistance : 1;
    }

    setReadingProgress(Math.min(100, Math.max(0, ratio * 100)));
  }, []);

  useEffect(() => {
    if (!post) return undefined;
    updateReadingProgress();
    let frame = null;
    const handleScroll = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        updateReadingProgress();
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [post, preparedContent.html, updateReadingProgress]);

  useEffect(() => {
    const container = contentRef.current;
    if (!container || !post) return undefined;

    const timers = new Set();

    const copyText = async (text) => {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return;
      }
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (!copied) throw new Error("Copy command failed");
    };

    const resetButton = (button) => {
      button.textContent = "Copy";
      button.setAttribute("aria-label", "Copy code");
      button.dataset.state = "idle";
    };

    const blocks = Array.from(container.querySelectorAll("pre"));
    blocks.forEach((pre) => {
      if (pre.querySelector(".journal-copy-button")) return;
      pre.classList.add("relative");
      pre.style.paddingTop = "2.75rem";

      const button = document.createElement("button");
      button.type = "button";
      button.className =
        "journal-copy-button absolute right-2 top-2 rounded-sm border border-outline-variant bg-surface px-2 py-1 font-code-sm text-xs uppercase tracking-wide text-primary transition-colors hover:bg-surface-variant disabled:opacity-60";
      button.textContent = "Copy";
      button.setAttribute("aria-label", "Copy code");
      button.dataset.state = "idle";

      button.addEventListener("click", async (event) => {
        event.preventDefault();
        event.stopPropagation();
        const code = pre.querySelector("code")?.textContent ?? pre.textContent ?? "";
        button.disabled = true;
        try {
          await copyText(code);
          button.textContent = "Copied";
          button.dataset.state = "copied";
          button.setAttribute("aria-label", "Code copied to clipboard");
        } catch {
          button.textContent = "Copy failed";
          button.dataset.state = "error";
          button.setAttribute("aria-label", "Copy failed");
        } finally {
          button.disabled = false;
        }
        const timer = window.setTimeout(() => {
          resetButton(button);
          timers.delete(timer);
        }, 2000);
        timers.add(timer);
      });

      pre.appendChild(button);
    });

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [post, preparedContent.html, slug]);

  if (postQuery.isLoading) {
    return <main className="w-full bg-surface px-6 pb-16 pt-24 text-on-surface sm:px-8"><StateCard state="loading" title="Loading article" description="Fetching journal content." /></main>;
  }
  if (!post) {
    if (postQuery.isError && !(postQuery.error instanceof ApiClientError && postQuery.error.statusCode === 404)) {
      return <main className="min-h-screen px-6 pb-16 pt-28 sm:px-8"><StateCard state="error" title="Unable to load article" description="Please check your connection and try again." actionLabel="Retry" onAction={() => postQuery.refetch()} /></main>;
    }
    return <main className="min-h-screen px-6 pb-16 pt-28 sm:px-8"><StateCard state="empty" title="Article not found" description="The requested article does not exist." actionLabel="Back to journal" onAction={() => navigate("/journal")} /></main>;
  }

  const cover = post.coverImage?.url || "";
  const authorName = post.authorId?.name || "Abu Fazal";
  const postCategory =
    (post.categoryId && typeof post.categoryId === "object" ? post.categoryId.name : "") ||
    post.category?.name ||
    "";
  const postDate = formatDate(post.publishedAt || post.createdAt);
  const articleUrl = `${SITE_URL}/journal/${encodeURIComponent(post.slug || slug)}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || post.title,
    url: articleUrl,
    mainEntityOfPage: articleUrl,
    author: { "@type": "Person", name: post.authorId?.name || "Abu Fazal", url: SITE_URL },
    publisher: { "@type": "Person", name: "Abu Fazal", url: SITE_URL },
    ...(post.publishedAt || post.createdAt ? { datePublished: new Date(post.publishedAt || post.createdAt).toISOString() } : {}),
    ...(post.updatedAt ? { dateModified: new Date(post.updatedAt).toISOString() } : {}),
    ...(cover ? { image: new URL(cover, `${SITE_URL}/`).toString() } : {})
  };
  const apiRelated = (relatedQuery.data || []).filter((item) => item.slug !== post.slug).slice(0, 3);
  const relatedArticles = apiRelated.length > 0 ? apiRelated : getSampleRelatedArticles(post.slug, 3);

  return (
    <main className="w-full bg-surface px-6 pb-16 pt-16 text-on-surface sm:px-8">
      <PageSEO title={`${post.title} | Abu Fazal`} description={post.excerpt || `Read ${post.title} by Abu Fazal.`} path={`/journal/${encodeURIComponent(post.slug || slug)}`} image={cover || undefined} type="article" structuredData={articleSchema} />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 bg-transparent"
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(readingProgress)}
      >
        <div
          className="h-full bg-primary transition-[width] duration-150 ease-out"
          style={{ width: `${readingProgress}%` }}
        />
      </div>
      <article className="mx-auto max-w-7xl">
        <header className="relative pb-6 pt-10 md:pb-4 md:pt-10">
          <div className="mx-auto max-w-4xl text-center md:text-left">
            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-primary md:text-5xl">{post.title}</h1>
            {post.excerpt ? <p className="mt-4 font-body-lg leading-relaxed text-on-surface-variant">{post.excerpt}</p> : null}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 font-code-sm uppercase tracking-wide text-on-surface-variant md:justify-start">
              {postCategory ? <span className="bg-surface-container px-2 py-1 text-primary">{postCategory}</span> : null}
              {postDate ? <span>{postDate}</span> : null}
              {post.readingTime ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTime} min read</span>
                </>
              ) : null}
            </div>
          </div>
          <div className="relative mx-auto mt-6 flex max-w-4xl flex-col items-center gap-4 py-4 md:flex-row md:justify-between md:gap-6">
            <ElasticDivider variant="border" position="top" />
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary font-serif text-lg text-on-primary">AF</span>
              <div className="text-center md:text-left">
                <p className="font-serif text-base text-primary">{authorName}</p>
                <p className="mt-1 font-code-sm text-on-surface-variant">Full Stack Developer &amp; Tech Educator</p>
              </div>
            </div>
            <div className="relative z-[2] flex w-full items-center gap-2 md:w-auto">
              <Button type="button" variant="outline" size="sm" onClick={() => document.getElementById("article-share")?.scrollIntoView({ behavior: "smooth", block: "center" })} className="!min-h-10 !flex-1 !rounded-none !font-code-sm !uppercase md:!flex-none">
                <Icon name="share2" size={14} /> Share
              </Button>
              {!isSamplePost ? (
                <div className="flex min-h-10 flex-1 items-center justify-center border border-outline bg-surface-container-low px-3 md:flex-none">
                  <LikeButton postId={post._id} initialLikesCount={post.likesCount ?? 0} />
                </div>
              ) : null}
            </div>
            <ElasticDivider variant="border" position="bottom" />
          </div>
          <ElasticDivider variant="border" position="bottom" />
        </header>

        <figure className="mx-auto mt-4 max-w-4xl overflow-hidden border border-outline-variant md:mt-3">
          {cover ? <img src={cover} alt={post.title} fetchPriority="high" className="aspect-[16/9] w-full object-cover" /> : <div className="flex aspect-[16/9] items-center justify-center bg-surface-container-low"><Icon name="imageOff" size={32} /></div>}
          <figcaption className="hidden bg-primary px-4 py-2 text-right font-code-sm uppercase tracking-wide text-on-primary md:block">{post.coverImage?.alt || `Figure 1.0 — ${post.title}`}</figcaption>
        </figure>

        <div className="mt-6 grid grid-cols-1 gap-8 md:mt-10 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-8">
            <div className="mb-6 md:hidden"><TableOfContents headings={preparedContent.headings} mobile /></div>
            <div
              ref={contentRef}
              className="journal-content max-w-3xl text-on-surface"
              dangerouslySetInnerHTML={{ __html: preparedContent.html }}
            />

            <section className="mt-10 border border-outline-variant bg-surface-container-low p-5 md:mt-12 md:p-6" aria-labelledby="author-card-title">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary font-serif text-lg text-on-primary">AF</span>
                <div><h2 id="author-card-title" className="font-sans text-lg font-semibold text-primary">About the Author</h2><p className="font-body-md text-on-surface-variant">{authorName}</p></div>
              </div>
              <p className="mt-4 font-body-md leading-relaxed text-on-surface-variant">Abu Fazal is a Full Stack Developer, Freelance Builder and Tech Educator. He builds web applications, works on freelance projects, explores AI-assisted development, and teaches computer fundamentals and web development at Jamia Academy.</p>
              <div className="mt-4 flex flex-wrap gap-4 font-code-sm uppercase underline underline-offset-4"><a href="https://github.com/Abu-Fazal" target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://www.linkedin.com/in/abu-fazal-1950703a6/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://abufazal.com/" target="_blank" rel="noopener noreferrer">Portfolio</a></div>
            </section>

            <section id="article-share" className="relative mt-8 py-4" aria-labelledby="share-title">
              <ElasticDivider variant="border" position="top" />
              <div className="relative z-[2] flex flex-col gap-3 md:flex-row md:items-center md:justify-between"><h2 id="share-title" className="font-sans text-base font-semibold text-primary">Share this article</h2><ShareActions title={post.title} compact /></div>
              <ElasticDivider variant="border" position="bottom" />
            </section>
          </div>

          <aside className="hidden space-y-6 md:col-span-4 md:block">
            <TableOfContents headings={preparedContent.headings} />
            <NewsletterForm />
          </aside>
        </div>

        <div className="mt-6 md:hidden"><NewsletterForm compact /></div>

        {!isSamplePost ? (
          <section className="mt-10 md:mt-16 md:w-8/12" aria-labelledby="discussion-title">
            <div className="mb-5 flex items-center justify-between"><h2 id="discussion-title" data-no-split className="font-sans text-3xl font-semibold text-primary">Discussion ({post.commentsCount ?? 0})</h2><span className="font-code-sm text-on-surface-variant">Join conversation</span></div>
            <CommentSection postId={post._id} commentsCount={post.commentsCount ?? 0} onCountChange={(count) => queryClient.setQueryData(["journal-post", slug], (previous) => previous ? { ...previous, commentsCount: count } : previous)} />
          </section>
        ) : (
          <section className="mt-10 border border-outline-variant bg-surface-container-low p-5 md:mt-16 md:w-8/12" aria-labelledby="discussion-title">
            <h2 id="discussion-title" data-no-split className="font-sans text-2xl font-semibold text-primary">Discussion</h2>
            <p className="mt-2 font-body-md text-on-surface-variant">Likes and comments will be available once this article is published to the live backend.</p>
          </section>
        )}

        {relatedArticles.length > 0 ? (
          <section className="relative mt-12 pt-8 md:mt-16" aria-labelledby="related-title">
            <ElasticDivider variant="border" position="top" />
            <div className="mb-6 flex items-end justify-between"><div><p className="font-code-sm uppercase tracking-wide text-on-surface-variant">Further reading</p><h2 id="related-title" className="font-sans text-2xl font-semibold text-primary">Related Articles</h2></div><Link to="/journal" className="font-code-sm uppercase text-primary underline underline-offset-4">View all</Link></div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {relatedArticles.map((item) => <article key={item._id} className="border border-outline-variant p-5"><p className="font-code-sm text-on-surface-variant">{typeof item.categoryId === "string" ? "Journal" : item.categoryId?.name || "Journal"} / {formatDate(item.publishedAt)}</p><h3 className="mt-3 font-sans text-lg font-semibold text-primary"><Link to={`/journal/${item.slug}`} className="hover:underline">{item.title}</Link></h3><p className="mt-3 line-clamp-3 font-body-md text-on-surface-variant">{item.excerpt}</p><Link to={`/journal/${item.slug}`} className="mt-4 inline-flex items-center gap-2 font-code-sm font-semibold uppercase text-primary underline underline-offset-4">Read Article <Icon name="arrow_forward" size={14} /></Link></article>)}
            </div>
          </section>
        ) : null}
      </article>
    </main>
  );
}
