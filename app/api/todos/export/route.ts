export const runtime = "nodejs";
import { NextRequest, NextResponse } from "next/server";
import { tx } from "../../../../src/backend/pg";

const MAX_IDS = 100;

// GET /api/todos/export?ids=a,b,c[&order=sort]
// Returns the todos with the given ids as JSON.
export async function GET(req: NextRequest) {
  const ids = [
    ...new Set(
      (req.nextUrl.searchParams.get("ids") ?? "").split(",").filter(Boolean),
    ),
  ];
  if (ids.length > MAX_IDS) {
    return NextResponse.json({ error: "too many ids" }, { status: 400 });
  }
  const order = req.nextUrl.searchParams.get("order");

  const todos = await tx(async (executor) => {
    const rows = await executor.manyOrNone<{ value: string }>(
      "select value from entry where key = any($1) and deleted = false",
      [ids],
    );
    const out = rows.map((row) => JSON.parse(row.value) as { sort?: number });
    if (order === "sort") out.sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
    return out;
  });

  return NextResponse.json({ todos });
}
