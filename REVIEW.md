# What a review checks here

- A mutator runs twice, on the client and again on the server. It must give the same result both times: no `Math.random()`, no `Date.now()`, no new ids inside it.
- Every query that reads entries skips rows with `deleted = true`.
- A page number in an API starts at 1, and a wrong one answers with status 400.
