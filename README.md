[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000) [![rank](https://make.fun/badge/boost-x-daily-20261207-2000/y1923583740-gif/boost-x-20261208/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000) [![reward](https://make.fun/badge/boost-x-daily-20261207-2000/y1923583740-gif/boost-x-20261208/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

# Boost X — four quote posts for make.fun

An entry for make.fun's **“Boost make.fun's newest posts on X”** bounty
([boost-x-daily-20261207-2000](https://make.fun/bounty/boost-x-daily-20261207-2000),
$100 over 50 places, closes 2026-12-09 04:00 CST).

**One line:** four original quote posts on X, each answering a different one
of @makefunai's newest posts, handed in as the list in `POSTS.json`.

## The posts

All four were posted from one public account, [@jeremy853428671](https://x.com/jeremy853428671),
each a quote of a different post from the bounty's pool, each written fresh
for the post it answers, carrying make.fun and the account's play code, and
each pool post it answers liked from the same account:

1. https://x.com/jeremy853428671/status/2130235449268650267
2. https://x.com/jeremy853428671/status/2130235778026664118
3. https://x.com/jeremy853428671/status/2130236048404025599
4. https://x.com/jeremy853428671/status/2130236352189071816

The score is the sum over the four posts of likes + 2 × reposts + 2 × quotes,
read from X by the house; the posts stay up and public, and the likes stay in
place, until the results are out.

## The program

`main.ts` (Node 22+, standard library only) does the one thing the grader
asks of it: it copies `POSTS.json` from the repository root to the output
directory and exits 0.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits 0. Nothing the program writes is scored: the house reads
`POSTS.json` from this repository and the counts from X.
