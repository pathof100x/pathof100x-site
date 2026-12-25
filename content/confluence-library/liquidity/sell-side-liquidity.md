---
title: "Sell-Side Liquidity"
short: "SSL"
weight: 3
layout: "lesson"
question: "What's sitting below that low?"
description: "Sell stops resting below a swing low: stop losses from longs and breakdown sell orders."
---

## What it is

Flip buy-side liquidity upside down. Below a clear low you find **sell** orders:

- **Traders who are long.** Their stop sells them out if the low breaks.
- **Breakdown traders.** They want to sell when the low gives way.

That pile of sell orders is sell-side liquidity.

{{< lesson "steps" >}}
{
 "title": "Watch the sell side get taken",
 "label": "A swing low being run",
 "candles": [
  [
   80,
   82,
   72,
   74
  ],
  [
   74,
   76,
   62,
   64
  ],
  [
   64,
   68,
   58,
   66
  ],
  [
   66,
   68,
   50,
   52
  ],
  [
   52,
   54,
   28,
   38
  ],
  [
   38,
   48,
   36,
   46
  ],
  [
   46,
   50,
   40,
   42
  ],
  [
   42,
   48,
   38,
   44
  ],
  [
   44,
   46,
   34,
   36
  ],
  [
   36,
   38,
   22,
   32
  ],
  [
   32,
   50,
   31,
   48
  ],
  [
   48,
   62,
   46,
   60
  ]
 ],
 "steps": [
  {
   "n": 5,
   "t": "Price makes a clear swing low at 28."
  },
  {
   "n": 9,
   "t": "It bounces, then drifts back down. Sell stops are resting below 28."
  },
  {
   "n": 10,
   "t": "Price drops to 22 and sets off those orders."
  },
  {
   "n": 12,
   "t": "The selling dries up and price turns higher."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 28,
   "at": 0,
   "s": "dash",
   "from": 4,
   "until": 99,
   "label": "SSL"
  },
  {
   "k": "ring",
   "i": 9,
   "p": 25,
   "at": 2,
   "until": 99
  },
  {
   "k": "tag",
   "i": 9,
   "text": "stops taken",
   "at": 2,
   "pos": "below",
   "until": 99
  }
 ]
}
{{< /lesson >}}

## Two ways to use it

- **As a target.** If you are short, an untouched low below you is a natural place to take profit.
- **As a place to look for a long.** Once the low is taken and price closes back above it, buyers may step in.
## How it fits into a trade

This is the start of a classic long: take the lows, turn, then go for the highs.

{{< lesson "steps" >}}
{
 "title": "Walk through a long",
 "label": "A long trade after a sell-side sweep",
 "candles": [
  [
   84,
   92,
   80,
   82
  ],
  [
   82,
   83,
   68,
   70
  ],
  [
   70,
   71,
   56,
   58
  ],
  [
   58,
   60,
   48,
   51
  ],
  [
   51,
   58,
   50,
   56
  ],
  [
   56,
   57,
   49,
   50
  ],
  [
   50,
   51,
   42,
   49
  ],
  [
   49,
   53,
   47,
   52
  ],
  [
   52,
   70,
   51,
   68
  ],
  [
   68,
   74,
   60,
   72
  ],
  [
   72,
   76,
   70,
   74
  ],
  [
   74,
   75,
   62,
   64
  ],
  [
   64,
   65,
   56,
   61
  ],
  [
   61,
   73,
   60,
   72
  ],
  [
   72,
   84,
   70,
   82
  ],
  [
   82,
   94,
   80,
   90
  ]
 ],
 "steps": [
  {
   "n": 6,
   "t": "Price drops and leaves an old low at 48. Sell stops rest under it."
  },
  {
   "n": 7,
   "t": "The sweep. Price wicks down to 42, then closes back above 48."
  },
  {
   "n": 10,
   "t": "Price breaks structure at 58 and leaves a fair value gap."
  },
  {
   "n": 13,
   "t": "The entry is in the gap at 58, with the stop under the swept low at 41."
  },
  {
   "n": 16,
   "t": "The target is the buy side above the old high, at 92. That is 1 to 2."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 48,
   "at": 0,
   "s": "dot",
   "from": 3,
   "until": 2,
   "label": "SSL"
  },
  {
   "k": "tag",
   "i": 6,
   "text": "sweep",
   "at": 1,
   "pos": "below",
   "until": 3
  },
  {
   "k": "line",
   "p": 58,
   "at": 2,
   "s": "dot",
   "from": 4,
   "until": 2,
   "label": "BOS"
  },
  {
   "k": "zone",
   "a": 53,
   "b": 60,
   "at": 2,
   "s": "hot",
   "from": 7,
   "until": 99
  },
  {
   "k": "line",
   "p": 58,
   "at": 3,
   "s": "dash",
   "from": 7,
   "until": 99,
   "label": "entry"
  },
  {
   "k": "line",
   "p": 41,
   "at": 3,
   "s": "dash",
   "from": 6,
   "until": 99,
   "label": "stop"
  },
  {
   "k": "line",
   "p": 92,
   "at": 4,
   "s": "dash",
   "from": 0,
   "until": 99,
   "label": "BSL target"
  }
 ],
 "lo": 38,
 "hi": 96
}
{{< /lesson >}}

## Common mistakes

- **Panic selling into the low.** That is where the sell stops are, and often where the drop ends.
- **Buying before it closes back above.** A low can break and keep going.
- **Placing a long stop right under the obvious low.** Leave room beyond the sweep.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Who has sell stops below a swing low?",
   "options": [
    "Traders who are long",
    "Traders who are short",
    "Nobody"
   ],
   "answer": 0,
   "why": "A long loses money when price drops, so the stop sells below the low."
  },
  {
   "ask": "Price wicks below an old low and closes back above it. What just happened?",
   "options": [
    "A breakdown",
    "Sell-side liquidity was taken",
    "Nothing useful"
   ],
   "answer": 1,
   "why": "The stops were taken and price came right back. That is a sweep."
  }
 ]
}
{{< /lesson >}}

