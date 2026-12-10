# EngiTrail AI challenge: Capstone: the company knowledge assistant

A practice challenge from the [EngiTrail](https://engitrail.com) AI track. Level: **Expert**
(capstone). Interview type: **coding**.

## The problem

Harbor & Pine has 1,200 staff and its answers are spread over a handbook, a wiki and a pile of
policies. People ask the same questions in chat every day, and HR spends hours answering them. You
lead the team that ships the company knowledge assistant: staff ask a question and get a short
answer with citations they can check.

Leadership has three worries. A finance or HR document must never reach someone who can't open
it. The assistant must say "I don't know" instead of making things up. And the AI bill must stay
predictable. The pilot starts with the support team, behind a feature flag, and only once an eval
suite passes.

The skeleton in `src/` has every module and type in place. The parts that aren't built yet throw
`"... isn't built yet"`. `src/model-client.ts` and `src/text.ts` are done already: the platform team
wrote them. `data/` has six made-up documents and a few eval cases to try things with.

### Milestones

Work through them in order. Each one names the **Done means** items it covers.

- **M1: Ingest and retrieve with permissions** (`src/ingest.ts`, `src/retrieve.ts`): Done means 1
  and 2.
- **M2: Grounded answers or a refusal** (`src/prompt.ts`, `src/assistant.ts`): Done means 3 and 4.
- **M3: Run it affordably and visibly** (`src/cache.ts`, `src/budget.ts`, traces in
  `src/assistant.ts`): Done means 5, 6 and 7.
- **M4: Ship it safely** (`src/flags.ts`, `src/evals.ts`): Done means 8.

### How ask() decides

1. The flag is off for the user's team: `disabled`. Nothing else happens.
2. Retrieve. No source scores at least `minScore`: `refused` with reason `no_sources`, and no model
   call.
3. The cache has an answer for the same question and the same sources: return it with
   `cached: true`, at no cost (even for a team at its cap).
4. The team has spent its monthly cap: `over_budget`, and no model call.
5. Ask the model with the grounded prompt and record the cost. A reply containing `NO_ANSWER` is
   `refused` (`model_declined`); a reply with no valid citation is `refused` (`ungrounded`);
   otherwise it's `answered` and goes in the cache. If the model call fails: `error`.

Every `ask()` emits exactly one trace, whatever the outcome.

### Non-functional requirements

- **Privacy:** permissions are applied before ranking, and the cache key includes the exact
  sources, so nobody ever gets an answer built from a document they can't read. Traces hold ids and
  numbers only, never the question or the answer.
- **Cost:** the cache and the per-team monthly caps keep the bill predictable. Cost comes from the
  reported token usage.
- **Operability:** one trace per request, with latency from the injected clock; the flag is read on
  every request so it can be switched off without a restart.
- **Testability:** time and ids are injected; nothing depends on the real clock or randomness.

## Constraints

- No new dependencies. Use Node's built-ins only.
- Call the model only through `callModel` in `src/model-client.ts`, with the `model` options you
  were given. Never write a key or a URL into the code.
- Use the injected `clock` and `newId` for time and ids, never `Date.now()` or randomness directly.
- Use `estimateTokens` and `terms` from `src/text.ts`, so token counts and scores match.
- Keep the exported names and types unchanged: the tests import them.

## Done means

1. Documents are chunked by heading, then by the token budget between lines, never inside a code
   block, with heading paths and line numbers. Updating a document replaces its chunks; removing it
   makes it unfindable.
2. Retrieval scores each chunk by the share of the question's terms it contains, breaks ties by
   document id and then position, and leaves out chunks the user can't read before ranking.
3. With no source at or above the minimum score, `ask()` refuses without calling the model.
4. The prompt numbers the sources in rank order and escapes `<` and `>` in the question. Citations
   map to the right chunks and ignore invented numbers. An answer with no valid citation, or
   `NO_ANSWER`, is refused.
5. Answers are cached by the normalised question and the exact sources, and expire after the TTL.
   Refusals and errors are never cached.
6. Each team has a monthly cap (UTC calendar month). At the cap it gets `over_budget` with no model
   call; a team with no budget can't spend.
7. Every `ask()` emits one trace with status, chunk ids, tokens, cost and latency, and no question
   or answer text.
8. The flag gates the assistant per team and is read on every request. `runEvals` scores the eval
   cases, and `shipDecision` blocks a release below the minimum score or too far below the
   baseline.
9. The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build the milestones
npm run typecheck
```

The tests run a **fake model endpoint** on your own machine (`test/support/fake-model-server.ts`),
so no paid account is needed. Tests script its replies with `server.reply(...)` and
`server.replyAlways(...)`; you can do the same in your own tests. To run it by hand:
`npm run fake-model`.

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
