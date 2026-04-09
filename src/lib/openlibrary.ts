export type OLDoc = {
  key: string;
  title: string;
  author_name?: string[];
  cover_i?: number;
  first_publish_year?: number;
};

export type SearchResult = {
  numFound: number;
  docs: OLDoc[];
};

export async function searchBooks(
  query: string,
  limit = 20,
  offset = 0
): Promise<SearchResult> {
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=${limit}&offset=${offset}`;
  const res = await fetch(url);
  const data = await res.json();
  return {
    numFound: data.num_found ?? 0,
    docs: data.docs ?? [],
  };
}

export function getCoverUrl(
  coverId: number | undefined,
  size: "S" | "M" | "L" = "M"
): string {
  if (!coverId) return "/placeholder-book.svg";
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}
