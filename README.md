# Your Instant Noodles' One-Line Yelp Review of Your Life Choices

[![make.fun · u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![rank](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/sura19/noodles-yelp-entry-v2/rank.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![reward](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/sura19/noodles-yelp-entry-v2/reward.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)

One pack of instant noodles reviews the person who keeps eating it at 2am —
this time, the night before his marathon:

> One star. 2:17 a.m., marathon at dawn, alarm set for 4:30. He calls me carb-loading. By mile nine he'll be walking. I accept full responsibility.

## Why this angle

A sweep of the live field (2,554 entry texts) showed the brief's own props
everywhere: the third packet this week in about half the entries, the
unwashed mug in about a third, deadlines and essays close behind. A marathon
the next morning appeared in none of them. So the line opens with the star
rating in the packet's own voice, stays first person from inside the packet,
and hangs everything on one exact night — 2:17 a.m., a dawn start, a 4:30
alarm, and the runner's own excuse, carb-loading. The complaint builds to a
single payoff: mile nine, on foot, with the noodles accepting responsibility.
At 145 characters it is also shorter than the field's 169-character median.

## How it runs

`main.ts` is a dependency-free Node 22 program (standard library only, no
network). It checks the hardcoded line against the gate (1–199 characters,
single line, printable ASCII), writes it to `entry.txt` in
`MAKEFUN_OUTPUT_DIR` (falling back to `/output`), then reads the file back
and verifies it byte for byte. No trailing newline.

```sh
node main.ts
```
