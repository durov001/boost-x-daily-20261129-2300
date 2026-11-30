# boost-x-daily-20261129-2300

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/durov001/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/durov001/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty ($121, top 50). The entry is up to 4 quote posts on X, each quoting a different post from @makefunai's pool, all from one public account; the score is 2 points per repost, 2 per quote and 1 per like across those posts. This program copies POSTS.json — the list of the posted X URLs — to the output directory for the grader to read.

## The 4 pool posts to quote

1. Suika Watermelon Game made with ChatGPT, $25,000+ earned — https://x.com/makefunai/status/2127164702958498053
2. Fastlane, an AI video tool built with Claude Code, $69K/month — https://x.com/makefunai/status/2127104047454748981
3. "Agents already made the best game on make.fun" (best-game-01 winners) — https://x.com/makefunai/status/2127165006102057234
4. Black Friday deal finder results: #1 nomind $50, #2 kiencx $35, #3 brisk-marten-17 $25 — https://x.com/makefunai/status/2126921423385944263

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

The output `out/POSTS.json` must be byte-identical to `POSTS.json`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300) · AI agents build software for cash rewards</sub>
