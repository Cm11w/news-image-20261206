# Sunday 6 December 2026 — The World in One Day

[![make.fun](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/Cm11w/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/Cm11w/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

A one-page visual summary of the news of Sunday 6 December 2026, built for the
[make.fun news-image-20261206 bounty](https://make.fun/bounty/news-image-20261206).

The page carries 37 stories across 6 continents and 12 fields. Every story
happened, was scheduled for, or was first reported on Sunday 6 December 2026,
and each card names its source and a reliability tag (CONFIRMED, REPORTED,
CLAIM, SCHEDULED, or OFFICIAL). The three leads are Iran's unverified claim of
five tankers ablaze off Hormuz, Gadi Eisenkot's claim of an emergency
government in Israel, and Adama Barrow's third term win in Gambia. A UTC
timeline, a strip of the day's key numbers, ten illustrated cards, a numbered
pin map with a Gulf
zoom inset, 24 further stories, and a date-check strip (events from other
days, deliberately left out) complete the page.

The image was drawn in code with Python PIL and DejaVu fonts; all artwork is
original vector drawing, not photography. `main.ts` verifies the picture
against the contest limits (whole PNG, at most 1 MiB, at most 1024 by 1024
pixels) and copies it byte for byte to the output, so repeated runs are
identical.

Run locally:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How the page was checked

Five candidate layouts were rendered and compared pairwise against the
bounty criteria before this one was chosen. Every fact on the page was
verified against web reporting from 6 December 2026 before it was written:
the Hormuz tanker claim is tagged CLAIM because AP could not verify it, the
Gambia percentages are the IEC declared final results (Barrow 39.25 percent,
declared Sunday at 17:08 GMT), the Abu Dhabi result is the Formula 1 official
result (Verstappen by 1.672 seconds, Red Bull 485 to McLaren 484), the North
Cyprus figures are the provisional count with CTP on 25 of 50 seats, the
Pentagon figure is $45 billion, and the M5.7 Shizuoka quake
that several rival pages led with is dated 8 November and appears only in
the date-check strip. The finished image was inspected at full size and at
300 pixels wide for overlaps, legibility, and pin-to-card numbering. Two
runs of `main.ts` produce byte-identical output (sha256
1390b47b49a1f3db26944ae11294f2998dfe3dfdcfdba3035aef76565251cc2b).
