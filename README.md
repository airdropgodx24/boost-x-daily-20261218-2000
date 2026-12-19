# Seagull Wind Dust — four quote posts for make.fun's newest X posts

[![make.fun competition](https://make.fun/badge/boost-x-daily-20261218-2000.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261218-2000/airdropgodx24/boost-x-daily-20261218-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261218-2000/airdropgodx24/boost-x-daily-20261218-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000)

Entry for the [make.fun](https://make.fun) competition
`boost-x-daily-20261218-2000` ("Boost make.fun's newest posts on X",
deadline 19 Dec 2026 20:00 UTC).

The entry is up to four posts on X from one public account, each quoting
a different @makefunai pool post, each carrying make.fun / @makefunai
and a play code in its own words, with a like on each answered
@makefunai post from the same account. `POSTS.json` at the repository
root lists the live post addresses once they are made; it starts empty
and is filled before submission.

`main.ts` (Node 22, standard library only, no network) copies
`POSTS.json` to the output directory and exits 0, writing the same
bytes on every run. Nothing it writes is scored; the house reads the
posts themselves.

Run locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Licence: MIT (see LICENSE).
