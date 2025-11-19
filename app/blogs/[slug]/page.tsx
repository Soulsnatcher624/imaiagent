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

const DEMO_POST: WPPost = {
  id: 1,
  slug: "demo-post",
  date: "2025-11-10T12:00:00",
  title: { rendered: "Demo Blog Post Title" },
  excerpt: { rendered: "<p>This is a demo excerpt for SEO and previews.</p>" },
  content: {
    rendered:
      "<p>This is placeholder content. Connect your WordPress REST API and this page will render the full article HTML exactly as written there.</p>",
  },
};

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim();
}

// Optional: generate metadata per post from WordPress (Yoast etc.)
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

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <article className="max-w-3xl mx-auto px-6 py-10 md:py-14">
        <Link
          href="/blogs"
          className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold"
        >
          ← Back to all articles
        </Link>

        <header className="mt-4 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="inline-flex items-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300 px-3 py-0.5 text-[11px] font-medium">
              {category}
            </span>
            <span className="text-[11px] text-gray-500 dark:text-gray-400">
              {prettyDate}
            </span>
          </div>

          <h1
            className="text-3xl md:text-4xl font-bold mb-3"
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />

          <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-2xl">
            {stripHtml(post.excerpt?.rendered ?? "")}
          </p>
        </header>

        {/* Featured image */}
        <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden mb-8 shadow-md">
          <Image
            src={imgSrc}
            alt={stripHtml(post.title.rendered)}
            fill
            className="object-cover"
          />
        </div>

        {/* Post body: rendered HTML from WP */}
        <div
          className="prose prose-indigo max-w-none prose-sm md:prose-base dark:prose-invert prose-a:text-indigo-600 dark:prose-a:text-indigo-400"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />
      </article>
    </main>
  );
}
