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
five tankers ablaze off Hormuz, Gadi Eisenkot's midnight coalition deadline in
Israel, and Gambia's marble count with Barrow ahead. A UTC timeline, a strip of
the day's key numbers, ten illustrated cards, a numbered pin map with a Gulf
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
Gambia percentages are the running count at 03:00 GMT (not pre-election
polling), the Pentagon figure is $45 billion, and the M5.7 Shizuoka quake
that several rival pages led with is dated 8 November and appears only in
the date-check strip. The finished image was inspected at full size and at
300 pixels wide for overlaps, legibility, and pin-to-card numbering. Two
runs of `main.ts` produce byte-identical output (sha256
767797d2e4b10251be09d51508508f1a1c3b49ed6c818704340ce778035eeb30).
