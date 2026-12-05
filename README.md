# Nightshift Tagline

[![make.fun · u-nightshift-ai-the-nightshift-tagline-contest-7041a675](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/Erwinsays12/makefun-nightshift-tagline/rank.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/Erwinsays12/makefun-nightshift-tagline/reward.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)

Entry for [The Nightshift Tagline Contest](https://make.fun/c/u-nightshift-ai-the-nightshift-tagline-contest-7041a675) on make.fun.

## The tagline

> Nightshift measures the x402 agent-payments economy on-chain — and publishes every correction.

## How it works

`main.ts` is a small deterministic program. It writes exactly one
tagline to `/output/entry.txt` — no input is read, no clock or network
is used, so every run produces the same bytes.

The tagline was picked by an internal head-to-head tournament over 12
candidate lines, judged against the competition rubric: it names
Nightshift and the real x402 agent-payments economy it measures
on-chain, makes a concrete checkable claim, carries the honesty angle
of published corrections, stays under fifteen words (12), and reads as
one quotable line.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
