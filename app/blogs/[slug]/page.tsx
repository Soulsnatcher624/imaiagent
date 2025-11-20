// app/blogs/[slug]/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

type WPPost = {
  id: number;
  slug: string;
  date: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  yoast_head_json?: {
    title?: string;
    description?: string;
    og_image?: Array<{ url: string }>;
  };
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url?: string }>;
    "wp:term"?: Array<Array<{ name: string; slug: string }>>;
  };
};

type PostPageProps = {
  params: { slug: string };
};

// ---------- DEMO POST (fallback if WP is not configured) ----------
const DEMO_POST: WPPost = {
  id: 1,
  slug: "demo-post",
  date: "2025-11-10T12:00:00",
  title: { rendered: "Demo Blog Post Title" },
  excerpt: { rendered: "<p>This is a demo excerpt for SEO and previews.</p>" },
  content: {
    rendered:
      "<h2>Section One</h2><p>This is placeholder content. Connect your WordPress REST API and this page will render the full article HTML exactly as written there.</p><h3>Sub-section</h3><p>More demo content so the TOC has something to link to.</p>",
  },
};

// ---------- HELPERS ----------
function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim();
}

type TocItem = {
  id: string;
  text: string;
  level: number; // 1–5
};

/**
 * Turn heading text into a URL-friendly id (slug)
 */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&[a-z]+;/g, "") // remove HTML entities like &amp;
    .replace(/[^a-z0-9\s\-]/g, "") // remove weird chars
    .trim()
    .replace(/\s+/g, "-");
}

/**
 * Parse H2–H5 headings from the HTML, assign IDs, and return:
 * - contentWithIds: updated HTML with id="" on headings
 * - toc: list of headings for the table of contents
 *
 * We skip H1 because your page already has a big title at the top.
 */
function buildTocFromHtml(html: string): { contentWithIds: string; toc: TocItem[] } {
  const headingRegex = /<h([1-5])([^>]*)>([\s\S]*?)<\/h\1>/gi;

  const toc: TocItem[] = [];
  const usedIds = new Set<string>();

  const contentWithIds = html.replace(
    headingRegex,
    (match, levelStr: string, attrs: string, inner: string) => {
      const level = Number(levelStr);

      // We only include H2–H5 in the TOC (H1 is your main title)
      if (level < 2 || level > 5) {
        return match;
      }

      const text = stripHtml(inner) || "Section";

      let baseId = slugify(text) || `heading-${toc.length + 1}`;
      let id = baseId;
      let counter = 2;
      while (usedIds.has(id)) {
        id = `${baseId}-${counter++}`;
      }
      usedIds.add(id);

      toc.push({ id, text, level });

      // Remove any existing id="" from attrs
      const cleanedAttrs = attrs.replace(/\sid="[^"]*"/i, "");

      return `<h${level} id="${id}"${cleanedAttrs}>${inner}</h${level}>`;
    }
  );

  return { contentWithIds, toc };
}

// ---------- Metadata from WP / Yoast ----------
export async function generateMetadata(
  { params }: PostPageProps
): Promise<Metadata> {
  const base = process.env.WORDPRESS_API_URL;
  if (!base) {
    return {
      title: `${stripHtml(DEMO_POST.title.rendered)} | IamAIgent`,
      description: stripHtml(DEMO_POST.excerpt.rendered),
    };
  }

  try {
    const url = `${base.replace(
      /\/$/,
      ""
    )}/wp-json/wp/v2/posts?slug=${params.slug}&_embed`;
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error("Post not found");
    const data = (await res.json()) as WPPost[];
    const post = data[0];

    const yoast = post.yoast_head_json;
    const title =
      yoast?.title || `${stripHtml(post.title.rendered)} | IamAIgent`;
    const desc =
      yoast?.description || stripHtml(post.excerpt?.rendered ?? "");

    const ogImage =
      yoast?.og_image?.[0]?.url ||
      post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

    return {
      title,
      description: desc,
      openGraph: ogImage
        ? {
            images: [{ url: ogImage }],
          }
        : undefined,
    };
  } catch {
    return {
      title: "Blog | IamAIgent",
      description: "Read automation and AI agent insights from IamAIgent.",
    };
  }
}

// ---------- Main post page ----------
export default async function BlogPostPage({ params }: PostPageProps) {
  const base = process.env.WORDPRESS_API_URL;
  let post: WPPost = DEMO_POST;

  if (base) {
    try {
      const url = `${base.replace(
        /\/$/,
        ""
      )}/wp-json/wp/v2/posts?slug=${params.slug}&_embed`;
      const res = await fetch(url, { next: { revalidate: 60 } });
      if (res.ok) {
        const data = (await res.json()) as WPPost[];
        if (data.length > 0) post = data[0];
      }
    } catch (err) {
      console.error("Error loading post from WP:", err);
    }
  }

  const imgSrc =
    post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ??
    "/blog-demo/fallback.webp";

  const date = new Date(post.date);
  const prettyDate = date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const category =
    post._embedded?.["wp:term"]?.[0]?.[0]?.name ?? "Automation";

  // Build TOC from WP content
  const rawHtml = post.content?.rendered ?? "";
  const { contentWithIds, toc } = buildTocFromHtml(rawHtml);

  const hasToc = toc.length > 0;

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 md:py-14">
        <Link
          href="/blogs"
          className="text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 font-semibold"
        >
          ← Back to all articles
        </Link>

        {/* Layout: TOC left on desktop, main article right */}
        <div className="mt-6 lg:mt-8 grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10 gap-0">
          {/* DESKTOP TOC – left sidebar */}
          {hasToc && (
            <aside className="hidden lg:block sticky top-24 self-start">
              <div className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 shadow-sm">
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-[0.15em]">
                  On this page
                </p>
                <nav className="space-y-1 text-xs text-gray-700 dark:text-gray-200">
                  {toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block py-1 leading-snug hover:text-indigo-600 dark:hover:text-indigo-400 transition ${
                        item.level === 2
                          ? "pl-0 font-medium"
                          : item.level === 3
                          ? "pl-3"
                          : item.level === 4
                          ? "pl-6 text-[11px]"
                          : "pl-8 text-[11px]"
                      }`}
                    >
                      {item.text}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
          )}

          {/* MAIN ARTICLE COLUMN */}
          <article className="lg:col-start-2">
            <header className="mb-6 sm:mb-8">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-flex items-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300 px-3 py-0.5 text-[11px] font-medium">
                  {category}
                </span>
                <span className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400">
                  {prettyDate}
                </span>
              </div>

              <h1
                className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 leading-tight"
                dangerouslySetInnerHTML={{ __html: post.title.rendered }}
              />

              <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-2xl">
                {stripHtml(post.excerpt?.rendered ?? "")}
              </p>

              {/* MOBILE TOC – below title, centered */}
              {hasToc && (
                <div className="mt-5 lg:hidden">
                  <div className="mx-auto max-w-md rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 shadow-sm text-center">
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-[0.18em]">
                      On this page
                    </p>
                    <nav className="flex flex-col items-center gap-1 text-xs text-gray-700 dark:text-gray-200">
                      {toc.map((item) => (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          className={`block leading-snug hover:text-indigo-600 dark:hover:text-indigo-400 transition ${
                            item.level === 2
                              ? "font-medium"
                              : item.level === 3
                              ? "pl-2"
                              : item.level === 4
                              ? "pl-4 text-[11px]"
                              : "pl-6 text-[11px]"
                          }`}
                        >
                          {item.text}
                        </a>
                      ))}
                    </nav>
                  </div>
                </div>
              )}
            </header>

            {/* Featured image */}
            <div className="relative w-full h-56 sm:h-64 md:h-80 rounded-2xl overflow-hidden mb-8 shadow-md">
              <Image
                src={imgSrc}
                alt={stripHtml(post.title.rendered)}
                fill
                className="object-cover"
              />
            </div>

            {/* Post body: rendered HTML from WP, optimized typography */}
            <div
              className="
                prose prose-indigo max-w-none
                prose-sm md:prose-base
                dark:prose-invert
                prose-headings:scroll-mt-28
                prose-headings:font-semibold
                prose-h2:text-xl md:prose-h2:text-2xl
                prose-h3:text-lg md:prose-h3:text-xl
                prose-img:rounded-xl
                prose-img:shadow-md
                prose-img:mx-auto
                prose-pre:bg-gray-900
                prose-pre:text-gray-100
                prose-code:px-1 prose-code:py-0.5 prose-code:rounded
                prose-code:bg-gray-100 dark:prose-code:bg-gray-800
                prose-blockquote:border-l-4
                prose-blockquote:border-indigo-500
                prose-blockquote:bg-indigo-50/60
                dark:prose-blockquote:bg-indigo-900/10
                prose-blockquote:py-2
                prose-li:my-1
              "
              dangerouslySetInnerHTML={{ __html: contentWithIds }}
            />
          </article>
        </div>
      </div>
    </main>
  );
}
