import React, { useEffect, useRef, useState } from "react";
import { LeafThrough } from "leafthrough/react";
import * as pdfjs from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { toBlob } from "html-to-image";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { sanitizeHtml } from "../../../shared/utils/sanitize-html.js";

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

function makePageLabel(detail) {
  const visible = detail.visiblePages.map((page) => page + 1);
  return visible.length > 1
    ? `Pages ${visible[0]}–${visible[visible.length - 1]} of ${detail.pageCount}`
    : `Page ${visible[0] || 1} of ${detail.pageCount}`;
}

function PageTurnStage({ pages, pageAspect, title, startPage = 0 }) {
  const readerRef = useRef(null);
  const [visiblePages, setVisiblePages] = useState([0]);
  const [initialPage] = useState(() => Math.min(startPage, Math.max(0, pages.length - 1)));

  if (!pages.length) return null;

  return (
    <div className="flex flex-col gap-space-3">
      <div className="w-full rounded-lg border border-mono-grey-200 bg-mono-grey-50 p-space-2 dark:border-mono-grey-700 dark:bg-mono-coal-700 sm:p-space-3">
        <LeafThrough
          ref={readerRef}
          pages={pages}
          startPage={initialPage}
          pageAspect={pageAspect}
          layout="auto"
          label={`${title} page-turn reader`}
          onPageChange={(detail) => setVisiblePages(detail.visiblePages)}
          formatPageLabel={makePageLabel}
          style={{ width: "100%", height: "clamp(27rem, 76vh, 52rem)" }}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ThemeCtaButton
          type="button"
          variant="inverse"
          size="sm"
          pulse={false}
          showArrow={false}
          label="Previous"
          onClick={() => readerRef.current?.prev()}
          aria-label="Previous pages"
          data-no-reveal
        />
        <Text scale={200} className="text-text-secondary" aria-live="polite">
          {makePageLabel({ visiblePages, pageCount: pages.length })}
        </Text>
        <ThemeCtaButton
          type="button"
          variant="primary"
          size="sm"
          pulse={false}
          showArrow={false}
          label="Next"
          onClick={() => readerRef.current?.next()}
          aria-label="Next pages"
          data-no-reveal
        />
      </div>
      <Text scale={100} className="text-center text-mono-grey-400 dark:text-mono-grey-300">
        Drag or tap a page, use the buttons, or use the arrow keys while the reader is focused.
      </Text>
    </div>
  );
}

async function createContentsPage(title, items) {
  const page = window.document.createElement("article");
  Object.assign(page.style, {
    width: "700px", height: "960px", boxSizing: "border-box", padding: "64px",
    background: "#ffffff", color: "#1c1c1c", fontFamily: "Geist, Arial, sans-serif",
    display: "flex", flexDirection: "column", gap: "28px"
  });
  const eyebrow = window.document.createElement("p");
  eyebrow.textContent = title;
  Object.assign(eyebrow.style, { margin: "0", fontSize: "16px", color: "#666666", letterSpacing: "0.08em", textTransform: "uppercase" });
  const heading = window.document.createElement("h1");
  heading.textContent = "Table of Contents";
  Object.assign(heading.style, { margin: "0", paddingBottom: "18px", borderBottom: "2px solid #1c1c1c", fontSize: "36px", lineHeight: "1.15" });
  const list = window.document.createElement("ol");
  Object.assign(list.style, { margin: "0", paddingLeft: "28px", display: "flex", flexDirection: "column", gap: "18px", fontSize: "21px", lineHeight: "1.4" });
  const contents = Array.isArray(items) && items.length ? items : ["Contents are not available for this resource."];
  contents.forEach((item) => {
    const entry = window.document.createElement("li");
    entry.textContent = String(item);
    list.append(entry);
  });
  page.append(eyebrow, heading, list);
  const blob = await toBlob(page, { width: 700, height: 960, pixelRatio: 1, backgroundColor: "#ffffff" });
  if (!blob) throw new Error("Could not prepare the table of contents page.");
  return URL.createObjectURL(blob);
}

export function PdfPageTurnReader({ sourceUrl, title, coverUrl = "", tableOfContents = [], startAtContents = false }) {
  const [pages, setPages] = useState([]);
  const [pageAspect, setPageAspect] = useState(1.377);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    let loadingTask;
    let renderTask;
    const objectUrls = [];
    setPages([]);
    setError("");
    setProgress({ current: 0, total: 0 });

    async function loadPdf() {
      try {
        loadingTask = pdfjs.getDocument({ url: sourceUrl, isEvalSupported: false });
        const document = await loadingTask.promise;
        if (cancelled) return;
        setProgress({ current: 0, total: document.numPages });
        const renderedPages = [];
        if (coverUrl) renderedPages.push({ src: coverUrl, alt: `${title} cover` });
        const contentsUrl = await createContentsPage(title, tableOfContents);
        objectUrls.push(contentsUrl);
        renderedPages.push({ src: contentsUrl, alt: `${title} table of contents`, text: (tableOfContents || []).join(". ") });
        const canvas = window.document.createElement("canvas");
        const context = canvas.getContext("2d", { alpha: false });
        if (!context) throw new Error("This browser could not start the page renderer.");

        for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
          if (cancelled) return;
          const page = await document.getPage(pageNumber);
          const baseViewport = page.getViewport({ scale: 1 });
          const scale = Math.min(1.35, 1400 / Math.max(baseViewport.width, baseViewport.height));
          const viewport = page.getViewport({ scale });
          if (pageNumber === 1) setPageAspect(viewport.height / viewport.width);
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          context.fillStyle = "#ffffff";
          context.fillRect(0, 0, canvas.width, canvas.height);
          renderTask = page.render({ canvasContext: context, viewport });
          await renderTask.promise;
          renderTask = null;

          const textContent = await page.getTextContent();
          const text = textContent.items
            .map((item) => ("str" in item ? item.str : ""))
            .filter(Boolean)
            .join(" ")
            .slice(0, 12000);
          const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.9));
          if (!blob) throw new Error(`Could not prepare page ${pageNumber} for the reader.`);
          const src = URL.createObjectURL(blob);
          objectUrls.push(src);
          renderedPages.push({ src, alt: `${title}, page ${pageNumber}`, text });
          page.cleanup();
          setProgress({ current: pageNumber, total: document.numPages });
          await new Promise((resolve) => window.requestAnimationFrame(resolve));
        }

        canvas.width = 0;
        canvas.height = 0;
        await document.destroy();
        if (!cancelled) setPages(renderedPages);
      } catch (loadError) {
        if (!cancelled) setError(loadError?.message || "Unable to prepare this PDF for page turning.");
      }
    }

    if (sourceUrl) loadPdf();
    return () => {
      cancelled = true;
      renderTask?.cancel();
      loadingTask?.destroy?.().catch?.(() => {});
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [sourceUrl, title, coverUrl, tableOfContents]);

  if (error) {
    return <StateCard state="error" title="Flipbook unavailable" description={`${error} Use the PDF download link above instead.`} />;
  }
  if (!pages.length) {
    return <StateCard state="loading" title="Preparing pages" description={progress.total ? `Rendering page ${progress.current} of ${progress.total}.` : "Opening the uploaded PDF."} />;
  }
  return <PageTurnStage pages={pages} pageAspect={pageAspect} title={title} startPage={startAtContents ? (coverUrl ? 1 : 0) : 0} />;
}

export function ContentsPageTurnReader({ title, coverUrl = "", tableOfContents = [], startAtContents = false }) {
  const [pages, setPages] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    let contentsUrl = "";
    setPages([]);
    setError("");
    createContentsPage(title, tableOfContents)
      .then((url) => {
        contentsUrl = url;
        if (!cancelled) {
          const nextPages = [];
          if (coverUrl) nextPages.push({ src: coverUrl, alt: `${title} cover` });
          nextPages.push({ src: contentsUrl, alt: `${title} table of contents`, text: (tableOfContents || []).join(". ") });
          setPages(nextPages);
        }
      })
      .catch((pageError) => {
        if (!cancelled) setError(pageError?.message || "Unable to prepare the table of contents.");
      });
    return () => {
      cancelled = true;
      if (contentsUrl) URL.revokeObjectURL(contentsUrl);
    };
  }, [title, coverUrl, tableOfContents]);

  if (error) return <StateCard state="error" title="Contents unavailable" description={error} />;
  if (!pages.length) return <StateCard state="loading" title="Preparing contents" description="Opening the table of contents page." />;
  return <PageTurnStage pages={pages} pageAspect={HTML_PAGE_HEIGHT / HTML_PAGE_WIDTH} title={title} startPage={startAtContents && coverUrl ? 1 : 0} />;
}

const HTML_PAGE_WIDTH = 700;
const HTML_PAGE_HEIGHT = 960;
const HTML_PAGE_PADDING = 52;

function createHtmlPage(host, title, pageNumber) {
  const page = window.document.createElement("article");
  Object.assign(page.style, {
    width: `${HTML_PAGE_WIDTH}px`,
    height: `${HTML_PAGE_HEIGHT}px`,
    boxSizing: "border-box",
    padding: `${HTML_PAGE_PADDING}px`,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    background: "#ffffff",
    color: "#1c1c1c",
    fontFamily: "Geist, Arial, sans-serif"
  });
  const heading = window.document.createElement("header");
  heading.textContent = title;
  Object.assign(heading.style, {
    borderBottom: "1px solid #d7d7d7",
    paddingBottom: "16px",
    fontSize: "20px",
    fontWeight: "600"
  });
  const body = window.document.createElement("main");
  Object.assign(body.style, {
    flex: "1",
    minHeight: "0",
    overflow: "hidden",
    fontSize: "20px",
    lineHeight: "1.55",
    overflowWrap: "anywhere"
  });
  const footer = window.document.createElement("footer");
  footer.textContent = String(pageNumber);
  Object.assign(footer.style, { borderTop: "1px solid #d7d7d7", paddingTop: "12px", textAlign: "right", fontSize: "14px" });
  page.append(heading, body, footer);
  host.append(page);
  return { page, body, footer };
}

function blockClone(node) {
  return node.nodeType === window.Node.TEXT_NODE
    ? window.document.createTextNode(node.textContent || "")
    : node.cloneNode(true);
}

export function HtmlPageTurnReader({ contentHtml, coverUrl = "", title, tableOfContents = [], startAtContents = false }) {
  const [pages, setPages] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const objectUrls = [];
    let host;
    setPages([]);
    setError("");

    async function makePages() {
      try {
        const parser = new window.DOMParser();
        const parsed = parser.parseFromString(sanitizeHtml(contentHtml || ""), "text/html");
        const blocks = Array.from(parsed.body.childNodes).filter((node) => (node.textContent || "").trim());
        if (!blocks.length) throw new Error("This note does not contain readable page content.");

        host = window.document.createElement("div");
        Object.assign(host.style, { position: "fixed", left: "-20000px", top: "0", width: `${HTML_PAGE_WIDTH}px`, pointerEvents: "none", zIndex: "-1" });
        window.document.body.append(host);

        const pageRecords = [];
        let pageNumber = 1;
        let current = createHtmlPage(host, title, pageNumber);
        const isOverflowing = () => current.body.scrollHeight > current.body.clientHeight + 1;
        const flushPage = () => {
          if (!current.body.childNodes.length) return;
          pageRecords.push(current.page);
          pageNumber += 1;
          current = createHtmlPage(host, title, pageNumber);
        };

        for (const sourceNode of blocks) {
          const candidate = blockClone(sourceNode);
          current.body.append(candidate);
          if (!isOverflowing()) continue;

          current.body.removeChild(candidate);
          if (current.body.childNodes.length) flushPage();

          const singleBlock = blockClone(sourceNode);
          current.body.append(singleBlock);
          if (!isOverflowing()) continue;
          current.body.removeChild(singleBlock);

          const words = sourceNode.nodeName === "PRE"
            ? (sourceNode.textContent || "").split(/\n/)
            : (sourceNode.textContent || "").trim().split(/\s+/);
          const unit = sourceNode.nodeName === "PRE" ? "\n" : " ";
          let offset = 0;
          while (offset < words.length) {
            let low = 1;
            let high = words.length - offset;
            let best = 0;
            while (low <= high) {
              const count = Math.floor((low + high) / 2);
              const part = blockClone(sourceNode);
              part.textContent = words.slice(offset, offset + count).join(unit);
              current.body.append(part);
              const fits = !isOverflowing();
              current.body.removeChild(part);
              if (fits) {
                best = count;
                low = count + 1;
              } else high = count - 1;
            }
            if (best === 0) best = 1;
            const part = blockClone(sourceNode);
            part.textContent = words.slice(offset, offset + best).join(unit);
            current.body.append(part);
            offset += best;
            if (offset < words.length) flushPage();
          }
        }
        if (current.body.childNodes.length) pageRecords.push(current.page);
        else current.page.remove();

        const imagePages = [];
        if (coverUrl) imagePages.push({ src: coverUrl, alt: `${title} cover` });
        const contentsUrl = await createContentsPage(title, tableOfContents);
        objectUrls.push(contentsUrl);
        imagePages.push({ src: contentsUrl, alt: `${title} table of contents`, text: (tableOfContents || []).join(". ") });
        for (let index = 0; index < pageRecords.length; index += 1) {
          if (cancelled) return;
          pageRecords[index].lastElementChild.textContent = String(index + 1);
          const blob = await toBlob(pageRecords[index], {
            width: HTML_PAGE_WIDTH,
            height: HTML_PAGE_HEIGHT,
            pixelRatio: 1,
            backgroundColor: "#ffffff",
            cacheBust: true
          });
          if (!blob) throw new Error(`Could not prepare note page ${index + 1}.`);
          const src = URL.createObjectURL(blob);
          objectUrls.push(src);
          const text = pageRecords[index].querySelector("main")?.textContent?.trim() || "";
          imagePages.push({ src, alt: `${title}, page ${index + 1}`, text: text.slice(0, 12000) });
          await new Promise((resolve) => window.requestAnimationFrame(resolve));
        }
        if (!cancelled) setPages(imagePages);
      } catch (pageError) {
        if (!cancelled) setError(pageError?.message || "Unable to prepare these notes for page turning.");
      } finally {
        host?.remove();
      }
    }

    if (contentHtml) makePages();
    return () => {
      cancelled = true;
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
      host?.remove();
    };
  }, [contentHtml, coverUrl, title, tableOfContents]);

  if (error) {
    return (
      <div className="flex flex-col gap-space-3">
        <StateCard state="error" title="Flipbook unavailable" description={`${error} Showing the accessible text version below.`} />
        <div className="journal-content max-w-4xl" dangerouslySetInnerHTML={{ __html: sanitizeHtml(contentHtml || "") }} />
      </div>
    );
  }
  if (!pages.length) {
    return <StateCard state="loading" title="Preparing note pages" description="Paginating and rendering the note content." />;
  }
  return <PageTurnStage pages={pages} pageAspect={HTML_PAGE_HEIGHT / HTML_PAGE_WIDTH} title={title} startPage={startAtContents ? (coverUrl ? 1 : 0) : 0} />;
}
