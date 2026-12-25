---
title: "Balanced Price Range"
short: "BPR"
weight: 3
layout: "lesson"
question: "Where do two gaps overlap?"
description: "The spot where a bearish gap and a bullish gap overlap. Price moved fast through it both ways, which makes it a level to watch."
---

## What it is

Price drops fast and leaves a bearish [fair value gap](../fair-value-gap/). Then it turns and rallies just as fast through the same area, leaving a bullish one. Where those two gaps **overlap** is the balanced price range.

It's narrower than either gap on its own, so it gives you a more exact level.

{{< lesson "steps" >}}
{
 "title": "Build it step by step",
 "label": "A balanced price range forming",
 "candles": [
  [
   80,
   82,
   74,
   76
  ],
  [
   76,
   77,
   54,
   56
  ],
  [
   56,
   62,
   50,
   52
  ],
  [
   52,
   60,
   48,
   58
  ],
  [
   58,
   82,
   57,
   80
  ],
  [
   80,
   86,
   70,
   84
  ],
  [
   84,
   86,
   64,
   68
  ],
  [
   68,
   84,
   66,
   82
  ]
 ],
 "steps": [
  {
   "n": 3,
   "t": "A fast drop leaves a bearish FVG, from 62 to 74."
  },
  {
   "n": 6,
   "t": "Price turns and rallies just as fast, leaving a bullish FVG from 60 to 70."
  },
  {
   "n": 6,
   "t": "The two gaps share 62 to 70. That shared zone is the BPR."
  },
  {
   "n": 7,
   "t": "Price comes back down into it."
  },
  {
   "n": 8,
   "t": "The zone holds as support and price pushes up."
  }
 ],
 "marks": [
  {
   "k": "zone",
   "a": 62,
   "b": 74,
   "at": 0,
   "s": "hatch",
   "from": 0,
   "until": 2,
   "label": "bearish"
  },
  {
   "k": "zone",
   "a": 60,
   "b": 70,
   "at": 1,
   "s": "light",
   "from": 3,
   "until": 2,
   "label": "bullish"
  },
  {
   "k": "zone",
   "a": 62,
   "b": 70,
   "at": 2,
   "s": "hot",
   "from": 3,
   "until": 2
  },
  {
   "k": "zone",
   "a": 62,
   "b": 70,
   "at": 3,
   "s": "hot",
   "from": 3,
   "until": 99,
   "label": "BPR"
  }
 ],
 "slots": 9
}
{{< /lesson >}}

## How to mark it

1. Mark the bearish FVG.
2. Mark the bullish FVG.
3. The **top** of the BPR is the lower of the two tops.
4. The **bottom** of the BPR is the higher of the two bottoms.

In the chart above, the tops are 74 and 70, so the top is 70. The bottoms are 62 and 60, so the bottom is 62.

If the gaps don't overlap, there's no BPR. Slide the bullish move up and down to see it.

{{< lesson "tryit" >}}
{
 "title": "Overlap the two gaps",
 "kind": "bpr",
 "control": "Move the bullish gap",
 "min": -14,
 "max": 14,
 "value": -12
}
{{< /lesson >}}

## Which way does it work?

Go with the **most recent** move. If the last fast move was up, look for the BPR to hold as support. If the last fast move was down, look for it to hold as resistance.

{{< lesson "steps" >}}
{
 "title": "Bearish BPR",
 "label": "A balanced price range acting as resistance",
 "candles": [
  [
   40,
   46,
   38,
   44
  ],
  [
   44,
   66,
   43,
   64
  ],
  [
   64,
   70,
   58,
   68
  ],
  [
   68,
   72,
   60,
   62
  ],
  [
   62,
   63,
   38,
   40
  ],
  [
   40,
   50,
   34,
   36
  ],
  [
   36,
   56,
   34,
   52
  ],
  [
   52,
   54,
   36,
   38
  ]
 ],
 "steps": [
  {
   "n": 3,
   "t": "This time the fast move up comes first."
  },
  {
   "n": 6,
   "t": "Then price drops through the same area. The overlap is the BPR."
  },
  {
   "n": 8,
   "t": "Price comes back up into it and gets rejected."
  }
 ],
 "marks": [
  {
   "k": "zone",
   "a": 46,
   "b": 58,
   "at": 0,
   "s": "hatch",
   "from": 0,
   "until": 0,
   "label": "bullish"
  },
  {
   "k": "zone",
   "a": 50,
   "b": 58,
   "at": 1,
   "s": "hot",
   "from": 3,
   "until": 99,
   "label": "BPR"
  }
 ],
 "slots": 9
}
{{< /lesson >}}

## How it fits into a trade

A BPR is a continuation confluence, so it needs the same thing before it as everything else: a sweep.

{{< lesson "steps" >}}
{
 "title": "Walk through a long",
 "label": "A long trade using a balanced price range",
 "candles": [
  [
   62,
   64,
   50,
   53
  ],
  [
   53,
   55,
   42,
   46
  ],
  [
   46,
   62,
   45,
   60
  ],
  [
   60,
   92,
   59,
   72
  ],
  [
   72,
   74,
   60,
   62
  ],
  [
   62,
   63,
   46,
   47
  ],
  [
   47,
   51,
   43,
   44
  ],
  [
   44,
   47,
   38,
   46
  ],
  [
   46,
   49,
   44,
   48
  ],
  [
   48,
   66,
   47,
   64
  ],
  [
   64,
   70,
   57,
   68
  ],
  [
   68,
   69,
   60,
   61
  ],
  [
   61,
   62,
   54,
   58
  ],
  [
   58,
   70,
   57,
   69
  ],
  [
   69,
   82,
   68,
   80
  ],
  [
   80,
   94,
   78,
   90
  ]
 ],
 "steps": [
  {
   "n": 4,
   "t": "An old low sits at 42 and an old high at 92."
  },
  {
   "n": 7,
   "t": "A fast drop leaves a bearish FVG from 51 to 60."
  },
  {
   "n": 8,
   "t": "The sweep. Price wicks under the old low and closes back above it."
  },
  {
   "n": 11,
   "t": "Price rallies fast through the same area and leaves a bullish FVG from 49 to 57. The overlap, 51 to 57, is the BPR."
  },
  {
   "n": 13,
   "t": "Price comes back into the BPR. The entry is at 55. The stop goes under the swept low, at 37."
  },
  {
   "n": 16,
   "t": "The target is 91, just under the old high. Risk is 18 points and reward is 36, so 1 to 2."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 42,
   "at": 0,
   "label": "old low",
   "s": "dot",
   "from": 1,
   "until": 2
  },
  {
   "k": "line",
   "p": 92,
   "at": 0,
   "label": "old high",
   "s": "dot",
   "from": 3,
   "until": 4
  },
  {
   "k": "zone",
   "a": 51,
   "b": 60,
   "at": 1,
   "s": "hatch",
   "from": 4,
   "until": 2,
   "label": "bearish"
  },
  {
   "k": "tag",
   "i": 7,
   "text": "sweep",
   "at": 2,
   "pos": "below",
   "until": 3
  },
  {
   "k": "zone",
   "a": 51,
   "b": 57,
   "at": 3,
   "s": "hot",
   "from": 8,
   "until": 3,
   "label": "BPR"
  },
  {
   "k": "zone",
   "a": 51,
   "b": 57,
   "at": 4,
   "s": "hot",
   "from": 8,
   "until": 99
  },
  {
   "k": "line",
   "p": 55,
   "at": 4,
   "label": "entry",
   "s": "dash",
   "from": 10,
   "until": 99
  },
  {
   "k": "line",
   "p": 37,
   "at": 4,
   "label": "stop",
   "s": "dash",
   "from": 7,
   "until": 99
  },
  {
   "k": "line",
   "p": 91,
   "at": 5,
   "label": "target",
   "s": "dash",
   "from": 3,
   "until": 99
  }
 ],
 "lo": 34,
 "hi": 96
}
{{< /lesson >}}

The rally also closed above the whole bearish gap, so it left an [inverse FVG](../inverse-fair-value-gap/) as well. Several confluences in one spot is what you want to see.

## Common mistakes

- **Marking the whole area.** The BPR is only the overlap.
- **Forcing it.** Two gaps near each other aren't a BPR unless they share prices.
- **Fighting the last move.** The most recent fast move sets the direction.
- **Using it alone.** Sweep first, then at least two confluences.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "A bearish FVG runs from 100 to 110. A bullish FVG runs from 95 to 104. Where is the BPR?",
   "options": [
    "95 to 110",
    "100 to 104",
    "104 to 110"
   ],
   "answer": 1,
   "why": "Take the lower top, 104, and the higher bottom, 100."
  },
  {
   "ask": "A bearish FVG runs from 100 to 110. A bullish FVG runs from 90 to 98. Where is the BPR?",
   "options": [
    "98 to 100",
    "90 to 110",
    "There is none"
   ],
   "answer": 2,
   "why": "The gaps don't share any prices."
  },
  {
   "ask": "The latest fast move was down. How would you expect the BPR to act?",
   "options": [
    "As support",
    "As resistance"
   ],
   "answer": 1,
   "why": "Go with the most recent move."
  }
 ]
}
{{< /lesson >}}
