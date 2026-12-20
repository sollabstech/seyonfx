"use client";

import Image from "next/image";
import { useMemo, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, Clock, Flame, Mail, Search, Tag } from "lucide-react";
import Reveal from "@/components/Reveal";
import { categories, popularSlugs, popularTags, posts, type Post } from "@/lib/blog";

const PER_PAGE = 6;

function pageList(current: number, total: number): (number | "…")[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, 2, 3, total, current - 1, current, current + 1].filter((n) => n >= 1 && n <= total));
  const sorted = [...set].sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  sorted.forEach((n, i) => {
    if (i > 0 && n - sorted[i - 1] > 1) out.push("…");
    out.push(n);
  });
  return out;
}

function PostCard({ post, index }: { post: Post; index: number }) {
  return (
    <Reveal delay={(index % 3) * 80} className="h-full">
      <article className="card-gold card-hover group flex h-full flex-col overflow-hidden">
        <div className="relative aspect-[454/196] overflow-hidden">
          <Image
            src={post.image}
            alt=""
            fill
            sizes="(min-width: 1280px) 300px, (min-width: 768px) 45vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="relative flex flex-1 flex-col px-4 pb-4 sm:px-[18px] xl:px-[14px]">
          <span className="-mt-[15px] mb-3 ml-[2px] inline-flex w-fit items-center rounded-full bg-[linear-gradient(180deg,#ffe079,#f2c344_55%,#d9a52c)] px-4 py-[5px] text-[13.5px] font-semibold text-ink shadow-[0_0_0_5px_#151515]">
            {post.category}
          </span>
          <h3 className="text-[19px] leading-[1.3] font-semibold text-white transition-colors group-hover:text-gold-light">
            {post.title}
          </h3>
          <p className="mt-2 flex-1 text-[14.5px] leading-[1.55] text-[#d6d6d6]">{post.excerpt}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 border-t border-white/10 pt-3 text-[12px] text-[#e0e0e0]">
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="size-[14px]" strokeWidth={1.8} />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-[14px]" strokeWidth={1.8} />
              {post.readTime}
            </span>
            <span className="ml-auto inline-flex items-center gap-1 text-[12.5px] font-semibold text-gold-bright">
              Read More
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={2.4} />
            </span>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function SideCard({ icon, title, children, highlight = false }: { icon: React.ReactNode; title: string; children: React.ReactNode; highlight?: boolean }) {
  return (
    <Reveal
      variant="right"
      className={`rounded-[14px] border p-5 ${
        highlight
          ? "border-gold bg-[radial-gradient(90%_70%_at_20%_0%,rgba(212,175,55,0.22),rgba(21,21,21,0)_70%),linear-gradient(180deg,#1b1710,#121212)] shadow-[0_0_30px_rgba(212,175,55,0.12)]"
          : "border-gold/45 bg-[linear-gradient(180deg,#151515,#101010)]"
      }`}
    >
      <h2 className="flex items-center gap-3 text-[20px] font-semibold text-white sm:text-[21px]">
        {icon}
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </Reveal>
  );
}

export default function BlogListing() {
  const [category, setCategory] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [page, setPage] = useState(1);
  const [email, setEmail] = useState("");
  const [subState, setSubState] = useState<"idle" | "error" | "done">("idle");
  const topRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^#/, "");
    return posts.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase() === q)
      );
    });
  }, [category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const visible = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const popular = popularSlugs.map((s) => posts.find((p) => p.slug === s)!).filter(Boolean);

  const goTo = (n: number) => {
    setPage(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    setQuery(draft);
    setPage(1);
  };

  const onTag = (t: string) => {
    setDraft(`#${t}`);
    setQuery(t);
    setCategory("all");
    goTo(1);
  };

  const onSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setSubState("error");
      return;
    }
    // TODO: connect to your newsletter provider here.
    setSubState("done");
    setEmail("");
  };

  return (
    <section className="pt-10 pb-16">
      <div className="container-x">
        {/* category pills */}
        <Reveal className="-mx-5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          <div role="tablist" aria-label="Blog categories" className="flex min-w-max gap-3 xl:min-w-0 xl:justify-between">
            {categories.map((c) => {
              const active = category === c.key;
              return (
                <button
                  key={c.key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(c.key);
                    goTo(1);
                  }}
                  className={`inline-flex h-[50px] shrink-0 items-center gap-3 rounded-[10px] px-6 text-[16px] font-medium whitespace-nowrap transition-all duration-300 lg:h-[56px] lg:text-[17px] xl:px-8 ${
                    active
                      ? "btn-gold font-semibold"
                      : "border border-gold/70 bg-[#0d0d0d] text-white hover:border-gold-bright hover:shadow-[0_0_18px_rgba(212,175,55,0.2)]"
                  }`}
                >
                  {c.icon && (
                    <span className="relative size-[30px]">
                      <Image src={c.icon} alt="" fill sizes="30px" className="object-contain" />
                    </span>
                  )}
                  {c.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div ref={topRef} className="mt-10 grid scroll-mt-28 gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-7">
          {/* main column */}
          <div>
            <Reveal className="flex items-center gap-6">
              <h2 className="text-[32px] font-semibold text-white sm:text-[42px]">Latest Blog Posts</h2>
              <span className="gold-rule-r hidden h-[3px] w-[110px] sm:block" />
            </Reveal>

            {query && (
              <p className="mt-3 text-[15px] text-body">
                Showing results for <span className="font-semibold text-gold-light">“{query}”</span>
                <button
                  onClick={() => {
                    setQuery("");
                    setDraft("");
                    setPage(1);
                  }}
                  className="ml-3 text-gold-bright underline-offset-4 hover:underline"
                >
                  Clear
                </button>
              </p>
            )}

            {visible.length > 0 ? (
              <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((p, i) => (
                  <PostCard key={`${p.slug}-${category}-${query}-${current}`} post={p} index={i} />
                ))}
              </div>
            ) : (
              <div className="card-gold mt-6 px-6 py-14 text-center">
                <p className="text-[18px] font-semibold text-white">No articles found</p>
                <p className="mt-1 text-body">Try a different keyword or category.</p>
              </div>
            )}

            {/* pagination */}
            {totalPages > 1 && (
              <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                <button
                  onClick={() => goTo(Math.max(1, current - 1))}
                  disabled={current === 1}
                  className="inline-flex h-[48px] items-center gap-2 rounded-lg border border-gold/40 px-5 text-[16px] font-medium text-white transition-colors hover:border-gold hover:text-gold-light disabled:opacity-45 disabled:hover:border-gold/40 disabled:hover:text-white"
                >
                  <ChevronLeft className="size-5" /> Previous
                </button>
                {pageList(current, totalPages).map((n, i) =>
                  n === "…" ? (
                    <span key={`e${i}`} className="px-1 text-white">
                      …
                    </span>
                  ) : (
                    <button
                      key={n}
                      onClick={() => goTo(n)}
                      aria-current={n === current ? "page" : undefined}
                      className={`grid size-[48px] place-items-center rounded-lg text-[17px] font-semibold transition-all ${
                        n === current ? "btn-gold" : "border border-gold/40 text-white hover:border-gold hover:text-gold-light"
                      }`}
                    >
                      {n}
                    </button>
                  ),
                )}
                <button
                  onClick={() => goTo(Math.min(totalPages, current + 1))}
                  disabled={current === totalPages}
                  className="inline-flex h-[48px] items-center gap-2 rounded-lg border border-gold/40 px-5 text-[16px] font-medium text-white transition-colors hover:border-gold hover:text-gold-light disabled:opacity-45 disabled:hover:border-gold/40 disabled:hover:text-white"
                >
                  Next <ChevronRight className="size-5" />
                </button>
              </nav>
            )}
          </div>

          {/* sidebar */}
          <aside className="flex flex-col gap-5">
            <SideCard icon={<Search className="size-6 text-gold-bright" strokeWidth={2.4} />} title="Search Blog">
              <form onSubmit={onSearch} role="search" className="flex overflow-hidden rounded-lg border border-white/15 bg-[#0c0c0c] focus-within:border-gold">
                <label htmlFor="blog-search" className="sr-only">
                  Search articles
                </label>
                <input
                  id="blog-search"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Search articles..."
                  className="min-w-0 flex-1 bg-transparent px-4 py-3 text-[15.5px] text-white placeholder:text-[#dcdcdc] focus:outline-none"
                />
                <button type="submit" aria-label="Search" className="btn-gold m-1 w-[52px] rounded-md">
                  <Search className="size-5" strokeWidth={2.6} />
                </button>
              </form>
            </SideCard>

            <SideCard icon={<Flame className="size-6 fill-gold-bright text-gold" strokeWidth={1.6} />} title="Popular Posts">
              <ul className="divide-y divide-white/10">
                {popular.map((p) => (
                  <li key={p.slug}>
                    <button
                      onClick={() => {
                        setDraft(p.title);
                        setQuery(p.title);
                        setCategory("all");
                        goTo(1);
                      }}
                      className="group flex w-full items-center gap-4 py-3 text-left first:pt-0"
                    >
                      <span className="relative h-[68px] w-[104px] shrink-0 overflow-hidden rounded-lg">
                        <Image src={p.image} alt="" fill sizes="104px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                      </span>
                      <span>
                        <span className="block text-[15px] leading-snug font-medium text-white transition-colors group-hover:text-gold-light">
                          {p.title}
                        </span>
                        <span className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#d6d6d6]">
                          <Clock className="size-[14px] text-gold-bright" strokeWidth={2} />
                          {p.readTime}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </SideCard>

            <SideCard highlight icon={<Mail className="size-7 fill-gold-bright text-[#3a2a06]" strokeWidth={1.5} />} title="Subscribe to Our Newsletter">
              <p className="-mt-1 text-[14.5px] leading-[1.55] text-[#e0e0e0]">
                Get the latest market updates, trading tips and investment insights directly in your inbox.
              </p>
              {subState === "done" ? (
                <p role="status" className="mt-4 rounded-lg border border-gold/50 bg-gold/10 px-4 py-3 text-[15px] text-gold-light">
                  Thank you for subscribing! Watch your inbox for our next update.
                </p>
              ) : (
                <form onSubmit={onSubscribe} noValidate className="mt-4 space-y-3">
                  <label className="relative block">
                    <span className="sr-only">Email address</span>
                    <Mail className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-white" strokeWidth={1.8} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (subState === "error") setSubState("idle");
                      }}
                      aria-invalid={subState === "error"}
                      placeholder="Enter your email address"
                      className="field h-[50px] pr-3 pl-12 text-[15px]"
                    />
                  </label>
                  {subState === "error" && <p className="text-[13px] text-down">Please enter a valid email address.</p>}
                  <button type="submit" className="btn-gold h-[52px] w-full text-[18px] font-semibold">
                    Subscribe Now
                    <ArrowRight className="size-5" strokeWidth={2.4} />
                  </button>
                </form>
              )}
            </SideCard>

            <SideCard icon={<Tag className="size-6 -scale-x-100 fill-gold-bright text-gold" strokeWidth={1.6} />} title="Popular Tags">
              <div className="flex flex-wrap gap-2.5">
                {popularTags.map((t) => (
                  <button
                    key={t}
                    onClick={() => onTag(t)}
                    className="rounded-full border border-gold/70 px-4 py-2 text-[14.5px] font-semibold text-white transition-all hover:bg-gold hover:text-ink"
                  >
                    #{t}
                  </button>
                ))}
              </div>
            </SideCard>
          </aside>
        </div>
      </div>
    </section>
  );
}
