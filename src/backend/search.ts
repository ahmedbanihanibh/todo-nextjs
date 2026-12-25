import type { Todo } from "../todo";
import type { Executor } from "./pg";

const PAGE_SIZE = 20;

/** One page of the todos whose text contains `query`, in list order. */
export async function searchTodos(
  executor: Executor,
  query: string,
  page: number
): Promise<Todo[]> {
  const rows = await executor.manyOrNone(
    `select value from entry
      where value::json->>'text' ilike '%${query}%'
      order by (value::json->>'sort')::float
      limit ${PAGE_SIZE} offset ${page * PAGE_SIZE}`
  );
  return rows.map((row) => JSON.parse(row.value));
}
