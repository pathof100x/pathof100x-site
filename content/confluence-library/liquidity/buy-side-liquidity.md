---
title: "Buy-Side Liquidity"
short: "BSL"
weight: 2
layout: "lesson"
question: "What's sitting above that high?"
description: "Buy stops resting above a swing high: stop losses from shorts and breakout buy orders."
---

## What it is

Two groups of traders have **buy** orders waiting above a clear high:

- **Short sellers.** If price goes above the high, their stop buys them out.
- **Breakout traders.** They want to buy when the high breaks.

Put together, that is a pile of buy orders in one place. That is buy-side liquidity.

{{< lesson "steps" >}}
{
 "title": "Watch the buy side get taken",
 "label": "A swing high being run",
 "candles": [
  [
   30,
   38,
   28,
   36
  ],
  [
   36,
   48,
   34,
   46
  ],
  [
   46,
   52,
   42,
   44
  ],
  [
   44,
   60,
   42,
   58
  ],
  [
   58,
   82,
   56,
   72
  ],
  [
   72,
   74,
   62,
   64
  ],
  [
   64,
   70,
   60,
   68
  ],
  [
   68,
   72,
   62,
   66
  ],
  [
   66,
   76,
   64,
   74
  ],
  [
   74,
   88,
   72,
   78
  ],
  [
   78,
   79,
   60,
   62
  ],
  [
   62,
   64,
   48,
   50
  ]
 ],
 "steps": [
  {
   "n": 5,
   "t": "Price makes a clear swing high at 82."
  },
  {
   "n": 9,
   "t": "It pulls back, then heads up again. Buy stops are resting above 82."
  },
  {
   "n": 10,
   "t": "Price pushes through to 88 and sets off those orders."
  },
  {
   "n": 12,
   "t": "Nobody is left to buy up there, and price drops away."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 82,
   "at": 0,
   "s": "dash",
   "from": 4,
   "until": 99,
   "label": "BSL"
  },
  {
   "k": "ring",
   "i": 9,
   "p": 85,
   "at": 2,
   "until": 99
  },
  {
   "k": "tag",
   "i": 9,
   "text": "stops taken",
   "at": 2,
   "pos": "above",
   "until": 99
  }
 ]
}
{{< /lesson >}}

## Two ways to use it

- **As a target.** If you are long, an untouched high above you is a good place to take profit.
- **As a place to look for a short.** Once the high is taken and price closes back below it, sellers may step in.
## How it fits into a trade

A short after the buy side is taken. Sweep first, then a break of structure, then an entry in the gap.

{{< lesson "steps" >}}
{
 "title": "Walk through a short",
 "label": "A short trade after a buy-side sweep",
 "candles": [
  [
   56,
   60,
   48,
   58
  ],
  [
   58,
   72,
   57,
   70
  ],
  [
   70,
   84,
   69,
   82
  ],
  [
   82,
   92,
   80,
   89
  ],
  [
   89,
   90,
   82,
   84
  ],
  [
   84,
   91,
   83,
   90
  ],
  [
   90,
   98,
   89,
   91
  ],
  [
   91,
   93,
   87,
   88
  ],
  [
   88,
   89,
   70,
   72
  ],
  [
   72,
   80,
   66,
   68
  ],
  [
   68,
   70,
   64,
   66
  ],
  [
   66,
   78,
   65,
   76
  ],
  [
   76,
   84,
   75,
   79
  ],
  [
   79,
   80,
   67,
   68
  ],
  [
   68,
   70,
   56,
   58
  ],
  [
   58,
   60,
   46,
   50
  ]
 ],
 "steps": [
  {
   "n": 6,
   "t": "Price rallies and leaves an old high at 92. Buy stops rest above it."
  },
  {
   "n": 7,
   "t": "The sweep. Price wicks up to 98, then closes back below 92."
  },
  {
   "n": 9,
   "t": "Price closes below the last swing low. That is a break of structure."
  },
  {
   "n": 10,
   "t": "The drop leaves a bearish fair value gap from 80 to 87."
  },
  {
   "n": 13,
   "t": "Price comes back up into the gap. The entry is 82 and the stop goes above the swept high, at 99."
  },
  {
   "n": 16,
   "t": "The target is the old low at 48. Risk is 17 points and reward is 34, so 1 to 2."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 92,
   "at": 0,
   "s": "dot",
   "from": 3,
   "until": 2,
   "label": "BSL"
  },
  {
   "k": "tag",
   "i": 6,
   "text": "sweep",
   "at": 1,
   "pos": "above",
   "until": 3
  },
  {
   "k": "line",
   "p": 82,
   "at": 2,
   "s": "dot",
   "from": 4,
   "until": 2,
   "label": "BOS"
  },
  {
   "k": "zone",
   "a": 80,
   "b": 87,
   "at": 3,
   "s": "hot",
   "from": 7,
   "until": 3,
   "label": "FVG"
  },
  {
   "k": "zone",
   "a": 80,
   "b": 87,
   "at": 4,
   "s": "hot",
   "from": 7,
   "until": 99
  },
  {
   "k": "line",
   "p": 82,
   "at": 4,
   "s": "dash",
   "from": 7,
   "until": 99,
   "label": "entry"
  },
  {
   "k": "line",
   "p": 99,
   "at": 4,
   "s": "dash",
   "from": 6,
   "until": 99,
   "label": "stop"
  },
  {
   "k": "line",
   "p": 48,
   "at": 5,
   "s": "dash",
   "from": 0,
   "until": 99,
   "label": "target"
  }
 ],
 "lo": 44,
 "hi": 104
}
{{< /lesson >}}

## Common mistakes

- **Shorting just because price reached the high.** Wait for it to close back below.
- **Buying the breakout with no plan.** If the high was only a target, the move may already be over.
- **Forgetting it was taken.** Once those stops are gone, that high matters less.

## Test yourself

{{< lesson "tap" >}}
{
 "title": "Tap the candle that made the buy-side level",
 "label": "Twelve candles with one clear swing high",
 "candles": [
  [
   30,
   38,
   28,
   36
  ],
  [
   36,
   48,
   34,
   46
  ],
  [
   46,
   52,
   42,
   44
  ],
  [
   44,
   60,
   42,
   58
  ],
  [
   58,
   82,
   56,
   72
  ],
  [
   72,
   74,
   62,
   64
  ],
  [
   64,
   70,
   60,
   68
  ],
  [
   68,
   72,
   62,
   66
  ],
  [
   66,
   76,
   64,
   74
  ]
 ],
 "answer": 4,
 "right": "Yes. Its high at 82 is the peak everyone can see, so the buy stops sit above it.",
 "wrong": "Not that one. Look for the highest wick before price pulled back.",
 "marks": [
  {
   "k": "line",
   "p": 82,
   "at": 1,
   "s": "dash",
   "from": 4,
   "until": 99,
   "label": "BSL"
  }
 ]
}
{{< /lesson >}}


{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Buy-side liquidity sits...",
   "options": [
    "Above highs",
    "Below lows",
    "Inside a gap"
   ],
   "answer": 0,
   "why": "Buy stops rest above highs."
  },
  {
   "ask": "You are long and there is an untouched high above. What is it good for?",
   "options": [
    "Adding more right at the high",
    "A target",
    "Nothing"
   ],
   "answer": 1,
   "why": "Price is often drawn to it, so it makes sense as a place to take profit."
  }
 ]
}
{{< /lesson >}}

