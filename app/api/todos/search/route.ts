export const runtime = "nodejs";
import { NextRequest, NextResponse } from "next/server";
import { tx } from "../../../../src/backend/pg";
import { searchTodos } from "../../../../src/backend/search";

/** GET /api/todos/search?q=milk&page=1 — pages start at 1. */
export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("q")?.trim() ?? "";
  if (!query) return NextResponse.json({ todos: [] });
  const page = Number(req.nextUrl.searchParams.get("page") ?? 1);
  if (!Number.isInteger(page) || page < 1) {
    return NextResponse.json({ error: "page starts at 1" }, { status: 400 });
  }
  const todos = await tx((executor) => searchTodos(executor, query, page));
  return NextResponse.json({ todos });
}
