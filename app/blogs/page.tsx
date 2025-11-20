// app/blogs/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { FiClock, FiChevronRight, FiTag, FiFilter } from "react-icons/fi";

const PAGE_SIZE = 8;

// --- Correct BlogPost type ---
type BlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  featuredImage?: string | null;
  date: string;
  readingTime: string;
  categories: string[];
};

// --- Map WordPress API → Your BlogPost interface ---
function mapWpPostToBlogPost(post: any): BlogPost {
  const textContent = post.content?.rendered?.replace(/<[^>]+>/g, "") || "";
  const words = textContent.split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));

  return {
    id: post.id,
    slug: post.slug,
    title: post.title?.rendered?.replace(/&amp;/g, "&") || "Untitled",
    excerpt:
      post.excerpt?.rendered
        ?.replace(/<[^>]+>/g, "")
        ?.replace(/&hellip;/g, "…") || "",
    featuredImage:
      post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null,
    date: post.date,
    readingTime: `${minutes} min read`,
    categories:
      post._embedded?.["wp:term"]?.[0]?.map((t: any) => t.name) || [],
  };
}

// --- REAL WordPress fetcher ---
async function getBlogPosts(page = 1): Promise<{
  posts: BlogPost[];
  totalPosts: number;
}> {
  const base = process.env.WORDPRESS_API_URL;
  if (!base) {
    console.error("❌ WORDPRESS_API_URL is missing in .env");
    return { posts: [], totalPosts: 0 };
  }

  const url = `${base}/wp-json/wp/v2/posts?per_page=${PAGE_SIZE}&page=${page}&_embed`;

  const res = await fetch(url, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    console.error("WP API ERROR:", res.status);
    return { posts: [], totalPosts: 0 };
  }

  const total = Number(res.headers.get("X-WP-Total")) || 0;
  const data = await res.json();

  const posts = data.map(mapWpPostToBlogPost);

  return { posts, totalPosts: total };
}

export const metadata: Metadata = {
  title: "Blog | IamAIgent",
  description:
    "Read guides, tutorials, and case studies on AI agents, automation, and workflow design from the IamAIgent team.",
};

function formatDate(iso: string) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default async function BlogsPage({
  searchParams,
}: {
  searchParams?: { page?: string };
}) {
  const currentPage = Math.max(1, Number(searchParams?.page || 1));
  const { posts, totalPosts } = await getBlogPosts(currentPage);
  const totalPages = Math.max(1, Math.ceil(totalPosts / PAGE_SIZE));

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      {/* Hero */}
      <section className="border-b border-gray-200/70 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80">
        <div className="max-w-6xl mx-auto px-6 py-10 md:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-500 mb-3">
            Insights &amp; playbooks
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">IamAIgent Blog</h1>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-2xl">
            Deep dives, guides, and stories on building real-world automations
            with AI agents.
          </p>
        </div>
      </section>

      {/* Main */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
          
          {/* POSTS */}
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-2">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                <FiFilter className="h-4 w-4" />
                <span>
                  Showing {posts.length} of {totalPosts}
                </span>
              </div>

              <div className="w-full md:w-72">
                <input
                  type="search"
                  placeholder="Search posts (coming soon)…"
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 px-3 py-2 text-xs md:text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Grid */}
            <div className="grid gap-6 md:grid-cols-2">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="flex flex-col rounded-xl sm:rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden"
                >
                  {post.featuredImage && (
                    <div className="relative h-40 sm:h-44 md:h-48 w-full">
                      <Image
                        src={post.featuredImage}
                        alt={post.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col px-4 sm:px-5 py-4">
                    {post.categories.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-2">
                        {post.categories.slice(0, 3).map((cat) => (
                          <span
                            key={cat}
                            className="inline-flex items-center gap-1 rounded-full bg-indigo-50 dark:bg-indigo-900/40 text-[11px] font-medium text-indigo-700 dark:text-indigo-200 px-2 py-0.5"
                          >
                            <FiTag className="h-[10px] w-[10px]" />
                            {cat}
                          </span>
                        ))}
                      </div>
                    )}

                    <Link
                      href={`/blogs/${post.slug}`}
                      className="group flex-1 flex flex-col"
                    >
                      <h2 className="text-base md:text-lg font-semibold leading-snug mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                        {post.title}
                      </h2>

                      <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300 line-clamp-3 mb-4">
                        {post.excerpt}
                      </p>

                      <div className="mt-auto flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400">
                        <div className="flex items-center gap-3">
                          {post.date && <span>{formatDate(post.date)}</span>}

                          <span className="inline-flex items-center gap-1">
                            <FiClock className="h-3 w-3" />
                            {post.readingTime}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1 font-medium text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition-transform">
                          Read more
                          <FiChevronRight className="h-3 w-3" />
                        </span>
                      </div>
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-4">
                <PaginationLink
                  page={currentPage - 1}
                  disabled={currentPage === 1}
                  label="Previous"
                />
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const p = idx + 1;
                  return (
                    <Link
                      key={p}
                      href={`/blogs?page=${p}`}
                      className={`px-3 py-1.5 rounded-full text-xs ${
                        p === currentPage
                          ? "bg-indigo-600 text-white"
                          : "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700"
                      }`}
                    >
                      {p}
                    </Link>
                  );
                })}
                <PaginationLink
                  page={currentPage + 1}
                  disabled={currentPage === totalPages}
                  label="Next"
                />
              </div>
            )}
          </div>

          {/* SIDEBAR */}
          <aside className="space-y-6">
            <div className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-5 shadow-sm">
              <h3 className="text-sm font-semibold mb-2">About this blog</h3>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Lessons from building AI agents in production.
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-5 shadow-sm">
              <h3 className="text-sm font-semibold mb-3">Categories</h3>
              <ul className="space-y-1.5 text-xs text-gray-600 dark:text-gray-300">
                <li>Guides</li>
                <li>Automation</li>
                <li>Product</li>
                <li>Stories</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

function PaginationLink({
  page,
  disabled,
  label,
}: {
  page: number;
  disabled: boolean;
  label: string;
}) {
  if (disabled) {
    return (
      <span className="px-3 py-1.5 rounded-full text-xs text-gray-400">
        {label}
      </span>
    );
  }

  return (
    <Link
      href={`/blogs?page=${page}`}
      className="px-3 py-1.5 rounded-full text-xs border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900"
    >
      {label}
    </Link>
  );
}
