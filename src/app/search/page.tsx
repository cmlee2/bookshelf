import { SearchBooks } from "@/components/SearchBooks";

export default function SearchPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8">
      <h1 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
        Search Books
      </h1>
      <SearchBooks />
    </div>
  );
}
