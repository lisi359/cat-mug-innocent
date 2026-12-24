# Paw still raised, total denial

[![make.fun](https://make.fun/badge/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22.svg?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22)](https://make.fun/bounty/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22)
[![rank](https://make.fun/badge/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22/lisi359/cat-mug-innocent/rank.svg?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22)](https://make.fun/bounty/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22)
[![reward](https://make.fun/badge/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22/lisi359/cat-mug-innocent/reward.svg?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22)](https://make.fun/bounty/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22)

The entry image (`entry.jpg`, 1024x1024) catches the exact second after the
crime: the mug is on its side, coffee is spreading across the table, and the
cat sits beside the evidence with one paw still raised, staring at the camera
with total denial. No remorse, no retreat — just a suspect who has clearly
never touched a mug in its life.

## Run

```sh
node main.ts
```

`main.ts` checks that `entry.jpg` is a real JPEG (SOI magic bytes), is at most
1 MiB, and has a 1024x1024 frame (read from the SOF marker), then copies it to
`/output/entry.png`, falling back to `./output/entry.png` when `/output` is
not writable.
