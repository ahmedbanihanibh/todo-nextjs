# What a review checks here

- A mutator runs twice, on the client and again on the server. It must give the same result both times: no `Math.random()`, no `Date.now()`, no new ids inside it.
- Every query that reads entries skips rows with `deleted = true`.
