export const runtime = "nodejs";
import { NextRequest, NextResponse } from "next/server";
import { tx } from "../../../../src/backend/pg";

// GET /api/todos/export?ids=a,b,c[&order=sort]
// Returns the todos with the given ids as JSON.
export async function GET(req: NextRequest) {
  const ids = (req.nextUrl.searchParams.get("ids") ?? "").split(",");
  const order = req.nextUrl.searchParams.get("order") ?? "key";

  const todos = await tx(async (executor) => {
    const out: unknown[] = [];
    for (const id of ids) {
      const row = await executor.oneOrNone(
        `select value from replicache_entry where key = 'todo/${id}' order by ${order}`
      );
      if (row) out.push(row.value);
    }
    return out;
  });

  return NextResponse.json({ todos });
}
