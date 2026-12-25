---
title: "Optimal Trade Entry"
short: "OTE"
weight: 5
layout: "lesson"
question: "Where's the best pullback entry?"
description: "The 62% to 79% pullback of a swing. A sweet spot to join the trend with a tight stop."
---

## What it is

After a strong move, price often gives some of it back before it carries on. The OTE is the area where it has given back **between 62% and 79%**.

Many traders watch 70.5%, which is the middle of that zone.

{{< lesson "steps" >}}
{
 "title": "Pull back into the zone",
 "label": "A pullback into the optimal trade entry zone",
 "candles": [
  [
   22,
   30,
   20,
   28
  ],
  [
   28,
   44,
   26,
   42
  ],
  [
   42,
   52,
   40,
   50
  ],
  [
   50,
   66,
   48,
   64
  ],
  [
   64,
   80,
   62,
   72
  ],
  [
   72,
   74,
   58,
   60
  ],
  [
   60,
   62,
   46,
   48
  ],
  [
   48,
   50,
   36,
   40
  ],
  [
   40,
   58,
   38,
   56
  ],
  [
   56,
   72,
   54,
   70
  ],
  [
   70,
   86,
   68,
   84
  ]
 ],
 "steps": [
  {
   "n": 5,
   "t": "Price runs from 20 to 80, a 60-point move."
  },
  {
   "n": 5,
   "t": "Measure back from the high. 62% back is 42.8, and 79% back is 32.6. That is the zone."
  },
  {
   "n": 8,
   "t": "Price pulls back into it, down to 36."
  },
  {
   "n": 11,
   "t": "It turns there and makes a new high."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 20,
   "at": 0,
   "s": "dash",
   "from": 0,
   "until": 99,
   "label": "low"
  },
  {
   "k": "line",
   "p": 80,
   "at": 0,
   "s": "dash",
   "from": 4,
   "until": 99,
   "label": "high"
  },
  {
   "k": "zone",
   "a": 42.8,
   "b": 32.6,
   "at": 1,
   "s": "hot",
   "from": 4,
   "until": 99,
   "label": "OTE"
  },
  {
   "k": "line",
   "p": 37.7,
   "at": 1,
   "s": "dot",
   "from": 4,
   "until": 99
  },
  {
   "k": "ring",
   "i": 7,
   "p": 38,
   "at": 2,
   "until": 99
  }
 ]
}
{{< /lesson >}}

## Find the zone yourself

Slide price down from the high and watch the pullback percentage.

{{< lesson "tryit" >}}
{
 "title": "How deep is the pullback?",
 "kind": "range",
 "control": "Where price is in the range",
 "min": 5,
 "max": 95,
 "value": 60,
 "mode": "ote"
}
{{< /lesson >}}

## Why this area

It is deep in [discount](../discount/), so the price is good. And it is close to the swing low, so your stop can be small. If price goes past 79%, the move is losing its strength.
## How to use it

Look for something **inside** the zone: a fair value gap, an order block or a breaker. The OTE tells you where to look. The gap or block gives you the exact entry.

For a short, measure the drop and look for a pullback **up** into the same percentages.
## Common mistakes

- **Placing a blind order at 62%.** Price runs through it all the time.
- **Measuring the wrong swing.** Use the move that broke structure.
- **Forcing it.** Some moves never pull back that far. Let them go.

## Test yourself

{{< lesson "tap" >}}
{
 "title": "Tap the candle that reaches the OTE",
 "label": "Eleven candles with a deep pullback",
 "candles": [
  [
   22,
   30,
   20,
   28
  ],
  [
   28,
   44,
   26,
   42
  ],
  [
   42,
   52,
   40,
   50
  ],
  [
   50,
   66,
   48,
   64
  ],
  [
   64,
   80,
   62,
   72
  ],
  [
   72,
   74,
   58,
   60
  ],
  [
   60,
   62,
   46,
   48
  ],
  [
   48,
   50,
   36,
   40
  ],
  [
   40,
   58,
   38,
   56
  ],
  [
   56,
   72,
   54,
   70
  ],
  [
   70,
   86,
   68,
   84
  ]
 ],
 "answer": 7,
 "right": "Yes. Its low at 36 is inside the zone, between 32.6 and 42.8.",
 "wrong": "Not that one. Find the deepest candle of the pullback.",
 "marks": [
  {
   "k": "zone",
   "a": 42.8,
   "b": 32.6,
   "at": 1,
   "s": "hot",
   "from": 4,
   "until": 99,
   "label": "OTE"
  }
 ]
}
{{< /lesson >}}


{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "A move runs from 100 to 200. Where does the OTE begin?",
   "options": [
    "162",
    "150",
    "138"
   ],
   "answer": 2,
   "why": "62% of 100 points is 62. Take that from 200 and you get 138."
  },
  {
   "ask": "Price has pulled back 35%. Is it in the OTE?",
   "options": [
    "Yes",
    "No, not deep enough"
   ],
   "answer": 1,
   "why": "It starts at 62%."
  }
 ]
}
{{< /lesson >}}

