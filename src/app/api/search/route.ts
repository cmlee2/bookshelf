import { searchBooks } from "@/lib/openlibrary";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get("q") ?? "";
  const limit = parseInt(searchParams.get("limit") ?? "20", 10);
  const offset = parseInt(searchParams.get("offset") ?? "0", 10);

  if (!q.trim()) {
    return NextResponse.json({ numFound: 0, docs: [] });
  }

  const result = await searchBooks(q, limit, offset);
  return NextResponse.json(result);
}
