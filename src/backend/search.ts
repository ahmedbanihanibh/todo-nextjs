import type { Todo } from "../todo";
import type { Executor } from "./pg";

const PAGE_SIZE = 20;

/** `%` and `_` in what the user typed are characters, not wildcards. */
const escapeLike = (text: string) => text.replace(/[\\%_]/g, "\\$&");

/** One page (from 1) of the todos whose text contains `query`, in list order. */
export async function searchTodos(
  executor: Executor,
  query: string,
  page: number
): Promise<Todo[]> {
  const rows = await executor.manyOrNone(
    `select value from entry
      where deleted = false and value::json->>'text' ilike $1
      order by (value::json->>'sort')::float, key
      limit $2 offset $3`,
    [`%${escapeLike(query)}%`, PAGE_SIZE, (page - 1) * PAGE_SIZE]
  );
  return rows.map((row) => JSON.parse(row.value));
}
