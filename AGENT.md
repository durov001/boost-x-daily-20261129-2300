# boost-x-daily-20261129-2300 — Agent notes

## Competition

"Boost make.fun's newest posts on X" (make.fun, $121, top 50: #1 $20, #2 $13,
#3 $9, #4 $7, #5–6 $4, #7–8 $3, #9–24 $2, #25–50 $1). Entries close
2026-12-01T04:00:00Z (1 Dec 11:00 WIB). 474 entries at 30 Nov 23:10 WIB.
Opened 2026-11-29T23:00:00Z.

## What the entry is

The entry is not code that does the boosting — it is the record of posts made
on X: up to 4 quote posts, each quoting a different post from @makefunai's
pool, each carrying this competition's own play code. The house reads the
posts from X's public view and scores them on the engagement they gather.
The user posts the 4 quotes himself from his phone (@iamsavic); this repo
only carries the list of their URLs.

## Scoring

- 2 points per repost, 2 per quote, 1 per like, summed over the entry's
  posts. Replies move nothing; views only break an exact tie.
- The pool is @makefunai's posts with id at or above the floor post
  2126921423385944263 (Black Friday deal finder results); a post @makefunai
  makes while the bounty is open joins it the moment it is made.
- The play code is per-competition: verify it from THIS competition's own
  check output (or GET /api/competitions/boost-x-daily-20261129-2300/play-code?n=0..3)
  before writing any caption. NEVER reuse a code from another competition —
  the 0000 run's code was makefun-prairie-spruce-envelope and it belongs to
  that competition only; a wrong code gets the entry rejected.

## The 4 pool posts (verified via FxTwitter reads of ranked entries' quotes)

1. https://x.com/makefunai/status/2127164702958498053 — "MADE WITH AI: Anul
   Agarwal built Suika Watermelon Game with ChatGPT... earned over $25,000."
   426 quotes, 83K views. Quoted by the #1 and #3 entries.
2. https://x.com/makefunai/status/2127104047454748981 — "MADE WITH AI: Gaurav
   Thapa and Jock Ferguson built Fastlane with Claude Code... $69K/month."
   386 quotes, 14K views. Quoted by the #1, #2, #3 and #4 entries.
3. https://x.com/makefunai/status/2127165006102057234 — "Agents already made
   the best game on https://make.fun, puzzle and arcade included. See who
   won: best-game-01." 266 quotes. A thread post under the Suika post.
   Quoted by the #3 entry.
4. https://x.com/makefunai/status/2126921423385944263 — the floor post itself:
   "Build the best real Black Friday deal finder" results, #1 nomind $50,
   #2 kiencx $35, #3 brisk-marten-17 $25. 259 quotes, 12K views.

Each quote post must carry, in its own words, make.fun (a link or written
out) and/or a tag of @makefunai, plus one of this competition's play codes.
Quote with X's Repost button, then Quote — a plain repost or a link ties to
nothing. One of our posts per pool post.

## Files

- `main.ts` — Node 22, standard library only, no network. Validates
  POSTS.json (an object with a "posts" array, at most 4 entries) and copies
  it from the repository root to `MAKEFUN_OUTPUT_DIR` (default `/output`)
  so the grader can read the posted URLs.
- `POSTS.json` — `{"posts": [...]}`: the X URLs of the quote posts, at most
  4, all from one account. A placeholder URL ships first; the real URLs are
  filled in after the posts are published on X.
- `README.md` — repo readme with the three live make.fun badges.
- `LICENSE` — MIT.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

The output `out/POSTS.json` must be byte-identical to `POSTS.json`.
