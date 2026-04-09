import { supabase } from "@/lib/supabase";
import { SearchBooks } from "@/components/SearchBooks";
import { InfiniteScrollFeed } from "@/components/InfiniteScrollFeed";

export default async function Home() {
  const { data, count } = await supabase
    .from("favorites")
    .select("*", { count: "exact" })
    .order("rating", { ascending: false })
    .order("created_at", { ascending: false })
    .range(0, 19);

  return (
    <div className="flex flex-col">
      {/* Hero + Search */}
      <section className="px-6 pt-14 pb-10 md:px-10 md:pt-20 md:pb-14">
        <div className="mx-auto max-w-2xl text-center fade-in">
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold tracking-tight text-[#1a1a1a] md:text-5xl">
            Bookshelf
          </h1>
          <p className="mt-3 text-base text-[#888]">
            Discover, collect, and review your favorite books.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-xl fade-in" style={{ animationDelay: "150ms" }}>
          <SearchBooks />
        </div>
      </section>

      <div className="section-divider mx-6 md:mx-10" />

      {/* Community Favorites */}
      <section className="px-6 py-10 md:px-10 md:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2d5a3d]">
                Community
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[#1a1a1a] md:text-3xl">
                Top Rated Books
              </h2>
            </div>
            <p className="text-sm text-[#aaa]">
              {count ?? 0} books
            </p>
          </div>
          <InfiniteScrollFeed
            initialBooks={data ?? []}
            totalCount={count ?? 0}
          />
        </div>
      </section>
    </div>
  );
}
