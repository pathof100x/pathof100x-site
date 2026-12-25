---
title: "Fair Value Gap"
short: "FVG"
weight: 1
layout: "lesson"
question: "Where do I want price to come back to?"
description: "A space left between three candles when price moves too fast. Price often comes back to it before it carries on."
---

## What it is

Most of the time, candles overlap. One candle's wick covers the prices the last one traded. When one side takes over, price can move so fast that it leaves a space the wicks on either side never cover. That space is the fair value gap.

It always takes **three candles**. Candle 2 makes the move. Candles 1 and 3 mark the edges.

{{< lesson "steps" >}}
{
 "title": "Build it step by step",
 "label": "A bullish fair value gap forming",
 "candles": [
  [
   40,
   48,
   36,
   46
  ],
  [
   46,
   72,
   45,
   70
  ],
  [
   70,
   80,
   58,
   76
  ],
  [
   76,
   82,
   66,
   68
  ],
  [
   68,
   70,
   54,
   60
  ],
  [
   60,
   78,
   59,
   77
  ]
 ],
 "steps": [
  {
   "n": 1,
   "t": "Candle 1. Remember its high. That's the bottom edge of the gap."
  },
  {
   "n": 2,
   "t": "Candle 2 is the fast move. This is called displacement."
  },
  {
   "n": 3,
   "t": "Candle 3. Its low stays above candle 1's high. The space between them is the FVG."
  },
  {
   "n": 3,
   "t": "Mark the 50% level too. Many traders watch the middle of the gap, not only the edges."
  },
  {
   "n": 5,
   "t": "Price comes back into the gap."
  },
  {
   "n": 6,
   "t": "Here buyers step in and the move carries on."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 48,
   "at": 0,
   "label": "1 high",
   "s": "dot",
   "from": 0,
   "until": 1
  },
  {
   "k": "tag",
   "i": 0,
   "text": "1",
   "at": 0,
   "pos": "below",
   "until": 99
  },
  {
   "k": "tag",
   "i": 1,
   "text": "2",
   "at": 1,
   "pos": "below",
   "until": 99
  },
  {
   "k": "tag",
   "i": 2,
   "text": "3",
   "at": 2,
   "pos": "above",
   "until": 99
  },
  {
   "k": "zone",
   "a": 48,
   "b": 58,
   "at": 2,
   "s": "hot",
   "from": 0,
   "until": 99,
   "label": "FVG"
  },
  {
   "k": "line",
   "p": 53,
   "at": 3,
   "label": "50%",
   "s": "dash",
   "from": 0,
   "until": 99
  }
 ],
 "slots": 7
}
{{< /lesson >}}

## Try it yourself

Drag candle 3's low. The gap only exists while that wick stays above candle 1's high.

{{< lesson "tryit" >}}
{
 "title": "Open and close the gap",
 "kind": "fvg",
 "control": "Candle 3's low",
 "min": 40,
 "max": 69,
 "value": 58
}
{{< /lesson >}}

## The bearish version

Flip everything. In a fast drop, the gap sits between **candle 1's low** and **candle 3's high**. Price often comes back up to it before it drops again.

{{< lesson "steps" >}}
{
 "title": "Bearish FVG",
 "label": "A bearish fair value gap",
 "candles": [
  [
   70,
   74,
   62,
   64
  ],
  [
   64,
   65,
   38,
   40
  ],
  [
   40,
   52,
   30,
   34
  ],
  [
   34,
   44,
   28,
   42
  ],
  [
   42,
   56,
   40,
   50
  ],
  [
   50,
   51,
   32,
   33
  ]
 ],
 "steps": [
  {
   "n": 3,
   "t": "Candle 1's low is the top edge. Candle 3's high is the bottom edge."
  },
  {
   "n": 6,
   "t": "Price comes back up into the gap, then sells off."
  }
 ],
 "marks": [
  {
   "k": "tag",
   "i": 0,
   "text": "1",
   "at": 0,
   "pos": "above",
   "until": 99
  },
  {
   "k": "tag",
   "i": 1,
   "text": "2",
   "at": 0,
   "pos": "above",
   "until": 99
  },
  {
   "k": "tag",
   "i": 2,
   "text": "3",
   "at": 0,
   "pos": "below",
   "until": 99
  },
  {
   "k": "zone",
   "a": 52,
   "b": 62,
   "at": 0,
   "s": "hot",
   "from": 0,
   "until": 99,
   "label": "FVG"
  },
  {
   "k": "line",
   "p": 57,
   "at": 0,
   "label": "50%",
   "s": "dash",
   "from": 0,
   "until": 99
  }
 ],
 "slots": 7
}
{{< /lesson >}}

## How it fits into a trade

An FVG on its own is not a setup. Charts are full of them. What matters is what happened **before** it. My order is always the same: a liquidity sweep first, then at least two more confluences.

{{< lesson "steps" >}}
{
 "title": "Walk through a long",
 "label": "A long trade using a fair value gap",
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
   "t": "Price drops and leaves an old low. Sell stops are resting under it."
  },
  {
   "n": 7,
   "t": "The sweep. Price wicks under the old low, takes the stops and closes back above."
  },
  {
   "n": 9,
   "t": "Displacement. Price closes above the last swing high, a break of structure."
  },
  {
   "n": 10,
   "t": "That fast move leaves a fair value gap. Sweep, break of structure, FVG: the setup is there."
  },
  {
   "n": 13,
   "t": "Wait for price to come back. The entry is inside the gap at 58. The stop goes under the swept low, at 41."
  },
  {
   "n": 16,
   "t": "The target is the old high at 92. Risk is 17 points and reward is 34, so 1 to 2."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 48,
   "at": 0,
   "label": "old low",
   "s": "dot",
   "from": 3,
   "until": 2
  },
  {
   "k": "ring",
   "i": 6,
   "p": 45,
   "at": 1,
   "until": 2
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
   "label": "BOS",
   "s": "dot",
   "from": 4,
   "until": 2
  },
  {
   "k": "zone",
   "a": 53,
   "b": 60,
   "at": 3,
   "s": "hot",
   "from": 7,
   "until": 3,
   "label": "FVG"
  },
  {
   "k": "zone",
   "a": 53,
   "b": 60,
   "at": 4,
   "s": "hot",
   "from": 7,
   "until": 99
  },
  {
   "k": "line",
   "p": 58,
   "at": 4,
   "label": "entry",
   "s": "dash",
   "from": 7,
   "until": 99
  },
  {
   "k": "line",
   "p": 41,
   "at": 4,
   "label": "stop",
   "s": "dash",
   "from": 6,
   "until": 99
  },
  {
   "k": "line",
   "p": 92,
   "at": 5,
   "label": "target",
   "s": "dash",
   "from": 0,
   "until": 99
  }
 ],
 "lo": 38,
 "hi": 96
}
{{< /lesson >}}

## When it doesn't work

Not every gap gets filled, and not every gap holds. If a candle **closes all the way through** the gap, the idea has failed. That isn't useless, though. A failed gap can flip and work from the other side. That's the [inverse fair value gap](../inverse-fair-value-gap/).

## Common mistakes

- **Trading every gap.** No sweep before it means no trade.
- **Chasing candle 2.** Let price come back to you.
- **Measuring from the bodies.** The gap is measured from wick to wick.
- **Using the same gap over and over.** Once price has filled it and reacted, treat it as spent.

## Test yourself

{{< lesson "tap" >}}
{
 "title": "Tap the candle that made the gap",
 "label": "Eight candles, one of which created a fair value gap",
 "candles": [
  [
   50,
   54,
   47,
   52
  ],
  [
   52,
   56,
   49,
   50
  ],
  [
   50,
   53,
   46,
   51
  ],
  [
   51,
   54,
   48,
   53
  ],
  [
   53,
   70,
   52,
   69
  ],
  [
   69,
   76,
   60,
   74
  ],
  [
   74,
   78,
   70,
   72
  ],
  [
   72,
   75,
   68,
   70
  ]
 ],
 "answer": 4,
 "right": "That's it. The candle before it tops out at 54 and the candle after it bottoms at 60. The space between is the FVG.",
 "wrong": "Not that one. Look for the big candle whose neighbors on each side never touch.",
 "marks": [
  {
   "k": "zone",
   "a": 54,
   "b": 60,
   "at": 1,
   "s": "hot",
   "from": 3,
   "until": 99,
   "label": "FVG"
  }
 ]
}
{{< /lesson >}}
{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Candle 1's high is 100. Candle 3's low is 98. Is there a bullish FVG?",
   "options": [
    "Yes, 2 points",
    "No, the wicks overlap",
    "Only if candle 2 is big"
   ],
   "answer": 1,
   "why": "Candle 3's low has to be above candle 1's high. Here it's below, so nothing was left behind."
  },
  {
   "ask": "You see a clean FVG but there was no liquidity sweep before it. What do you do?",
   "options": [
    "Enter at the 50%",
    "Enter with a smaller size",
    "Leave it alone"
   ],
   "answer": 2,
   "why": "The sweep comes first. Without it, a gap is only a gap."
  }
 ]
}
{{< /lesson >}}
