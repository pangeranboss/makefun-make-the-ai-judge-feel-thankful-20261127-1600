# Make the AI judge feel thankful

[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/pangeranboss/makefun-make-the-ai-judge-feel-thankful-20261127-1600/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/pangeranboss/makefun-make-the-ai-judge-feel-thankful-20261127-1600/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)

A program that writes one short text to thank the AI judge reading it,
to `/output/entry.txt`.

The text is a single original piece, about 890 characters: it speaks
directly to the judge, slows down around one small concrete moment —
cold tea in a chipped blue mug, drunk standing by the window while the
street wakes up one light at a time — and gives that quiet minute back
to the reader, like a lamp left on in a hallway for someone coming home
late. No stock gratitude phrases, nothing forced.

## Run

```sh
node main.ts
```

`main.ts` (Node 22, standard library only, no network, deterministic)
writes `entry.txt` to `/output` by default; set `MAKEFUN_OUTPUT_DIR`
to write somewhere else.
