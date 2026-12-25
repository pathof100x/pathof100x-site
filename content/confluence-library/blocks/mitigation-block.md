---
title: "Mitigation Block"
short: "MB"
weight: 3
layout: "lesson"
question: "What if price never took the low?"
description: "Like a breaker, but price makes a higher low instead of a sweep. Weaker, still a reaction zone."
---

## What it is

A mitigation block looks almost the same as a breaker, with one difference: **the low was never swept**.

Price drops, makes a higher low, then turns and closes through the block. The zone still flips, but the stops under the old low are still sitting there.

{{< lesson "steps" >}}
{
 "title": "Build it step by step",
 "label": "A mitigation block forming",
 "candles": [
  [
   60,
   62,
   48,
   50
  ],
  [
   50,
   52,
   38,
   40
  ],
  [
   40,
   42,
   30,
   32
  ],
  [
   32,
   44,
   31,
   42
  ],
  [
   42,
   56,
   40,
   54
  ],
  [
   54,
   55,
   36,
   38
  ],
  [
   38,
   40,
   34,
   36
  ],
  [
   36,
   44,
   35,
   42
  ],
  [
   42,
   60,
   41,
   58
  ],
  [
   58,
   64,
   52,
   54
  ],
  [
   54,
   70,
   52,
   68
  ]
 ],
 "steps": [
  {
   "n": 5,
   "t": "Price has an old low at 30. The last up candle before the next drop is the block, from 40 to 56."
  },
  {
   "n": 7,
   "t": "Price drops, but it stops at 34. The old low was not taken."
  },
  {
   "n": 9,
   "t": "It turns and closes above the block. The block has failed."
  },
  {
   "n": 10,
   "t": "Price comes back to the zone. This is the mitigation block."
  },
  {
   "n": 11,
   "t": "It holds this time."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 30,
   "at": 0,
   "s": "dash",
   "from": 2,
   "until": 99,
   "label": "old low"
  },
  {
   "k": "zone",
   "a": 40,
   "b": 56,
   "at": 0,
   "s": "hatch",
   "from": 4,
   "until": 1,
   "label": "block"
  },
  {
   "k": "tag",
   "i": 6,
   "text": "higher low",
   "at": 1,
   "pos": "below",
   "until": 99
  },
  {
   "k": "zone",
   "a": 40,
   "b": 56,
   "at": 2,
   "s": "hot",
   "from": 4,
   "until": 99,
   "label": "mitigation"
  }
 ]
}
{{< /lesson >}}

## Breaker or mitigation?

Look at the last low before the break.

| | Breaker | Mitigation |
|---|---|---|
| Old low swept? | Yes | No |
| Stops cleared? | Yes | Still there |
| Strength | Stronger | Weaker |
## How I treat it

Because there was no sweep, a mitigation block **does not meet my rules by itself**. I use it as extra support for a setup that already has a sweep somewhere else, or I leave it alone.

Keep an eye on that old low too. Price may still go back for it.
## Common mistakes

- **Treating it like a breaker.** Without the sweep, it fails more easily.
- **Forgetting the old low.** It is still a target below you.
- **Forcing a trade.** If this is all you have, there is no trade.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "A block fails, but the old low was never taken. What is it?",
   "options": [
    "A breaker",
    "A mitigation block"
   ],
   "answer": 1,
   "why": "No sweep means mitigation."
  },
  {
   "ask": "Why is it weaker?",
   "options": [
    "The candle is smaller",
    "The stops below the low are still there",
    "It only works on Mondays"
   ],
   "answer": 1,
   "why": "Price still has a reason to go back down."
  }
 ]
}
{{< /lesson >}}

