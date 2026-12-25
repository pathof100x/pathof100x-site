---
title: "Breaker Block"
short: "BB"
weight: 2
layout: "lesson"
question: "What happens to a block that fails?"
description: "Price sweeps a low, then breaks through the order block that failed. That zone now acts from the other side."
---

## What it is

A breaker is an order block that got run over.

It starts as a normal bearish order block, the last up candle before a drop. Price drops and **takes the lows**. But instead of continuing down, it turns and closes straight **through** that block.

Sellers who trusted the block are now stuck. The zone flips and can hold as support.

{{< lesson "steps" >}}
{
 "title": "Build it step by step",
 "label": "A bullish breaker block forming",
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
   22,
   24
  ],
  [
   24,
   40,
   23,
   38
  ],
  [
   38,
   60,
   37,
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
   "n": 4,
   "t": "Price leaves a low at 30 and starts to bounce."
  },
  {
   "n": 5,
   "t": "This is the last up candle before the next drop. It looks like a bearish order block, from 40 to 56."
  },
  {
   "n": 7,
   "t": "Price drops and sweeps the old low."
  },
  {
   "n": 9,
   "t": "It turns, and a candle closes above the whole block. The block has failed."
  },
  {
   "n": 10,
   "t": "Price comes back to the zone from above. Old resistance is now support. That is the breaker."
  },
  {
   "n": 11,
   "t": "It holds, and price moves away."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 30,
   "at": 0,
   "s": "dot",
   "from": 2,
   "until": 2,
   "label": "old low"
  },
  {
   "k": "ring",
   "i": 4,
   "p": 48,
   "at": 1,
   "until": 1
  },
  {
   "k": "zone",
   "a": 40,
   "b": 56,
   "at": 1,
   "s": "hatch",
   "from": 4,
   "until": 2,
   "label": "block"
  },
  {
   "k": "tag",
   "i": 6,
   "text": "sweep",
   "at": 2,
   "pos": "below",
   "until": 3
  },
  {
   "k": "zone",
   "a": 40,
   "b": 56,
   "at": 3,
   "s": "hot",
   "from": 4,
   "until": 99,
   "label": "breaker"
  }
 ]
}
{{< /lesson >}}

## The close matters

A wick into the block is not enough. You want a candle to close past the far side.

{{< lesson "tryit" >}}
{
 "title": "Break the block",
 "kind": "close",
 "control": "Where the candle closes",
 "min": 42,
 "max": 68,
 "value": 50,
 "label": "A candle pushing up through a failed block",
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
   22,
   24
  ],
  [
   24,
   40,
   23,
   38
  ]
 ],
 "level": 56,
 "name": "block top",
 "open": 38,
 "wick": 60,
 "dir": 1,
 "want": "past",
 "zone": [
  40,
  56,
  4
 ],
 "lo": 18,
 "hi": 74,
 "from": 4,
 "back": "Not a breaker yet. The candle has not closed above the block.",
 "past": "Breaker. The block failed, so it can now act as support."
}
{{< /lesson >}}

## Breaker or order block?

- An **order block** holds. Price returns and bounces the way you expect.
- A **breaker** is the block that did not hold. You trade it from the other side.

The sweep before the break is what makes a breaker strong. The stops are already gone.
## How to use it

Wait for price to come back to the zone. The stop goes beyond the swept low. Look for one more confluence in the same area, like a fair value gap that overlaps the breaker.
## Common mistakes

- **Skipping the sweep.** No sweep makes it a [mitigation block](../mitigation-block/), which is weaker.
- **Marking the wrong candle.** For a bullish breaker, it is the last **up** candle before the drop that swept the low.
- **Chasing the break.** Wait for the return.

## Test yourself

{{< lesson "tap" >}}
{
 "title": "Tap the candle that becomes the breaker",
 "label": "Eleven candles with a bullish breaker",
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
   22,
   24
  ],
  [
   24,
   40,
   23,
   38
  ],
  [
   38,
   60,
   37,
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
 "answer": 4,
 "right": "Yes. It was the last up candle before the drop, and price later closed right through it.",
 "wrong": "Not that one. Find the sweep of the low, then the last up candle before it.",
 "marks": [
  {
   "k": "zone",
   "a": 40,
   "b": 56,
   "at": 1,
   "s": "hot",
   "from": 4,
   "until": 99,
   "label": "breaker"
  }
 ]
}
{{< /lesson >}}


{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "What has to happen before a block becomes a breaker?",
   "options": [
    "Price closes through it",
    "Price touches it three times",
    "Nothing"
   ],
   "answer": 0,
   "why": "It has to fail first."
  },
  {
   "ask": "After it flips, a bullish breaker should act as...",
   "options": [
    "Resistance",
    "Support"
   ],
   "answer": 1,
   "why": "Old resistance becomes support."
  }
 ]
}
{{< /lesson >}}

