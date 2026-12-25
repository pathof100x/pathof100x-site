---
title: "Liquidity Sweep"
short: "Sweep"
weight: 4
layout: "lesson"
question: "Did price just take the stops?"
description: "Price trades through a high or low, grabs the stops, then closes back inside and reverses."
---

## What it is

A sweep is a break that does not hold. Price pushes past an obvious high or low, sets off the stops there, then comes straight back.

It is the **first thing I look for**. No sweep, no trade.

{{< lesson "steps" >}}
{
 "title": "A sweep of the highs",
 "label": "Price wicks above an old high and closes back below",
 "candles": [
  [
   40,
   48,
   38,
   46
  ],
  [
   46,
   60,
   44,
   58
  ],
  [
   58,
   74,
   56,
   64
  ],
  [
   64,
   66,
   52,
   54
  ],
  [
   54,
   62,
   52,
   60
  ],
  [
   60,
   66,
   58,
   64
  ],
  [
   64,
   80,
   62,
   70
  ],
  [
   70,
   72,
   56,
   58
  ],
  [
   58,
   60,
   44,
   46
  ],
  [
   46,
   48,
   34,
   38
  ]
 ],
 "steps": [
  {
   "n": 3,
   "t": "Price leaves an old high at 74."
  },
  {
   "n": 6,
   "t": "It pulls back, then climbs toward that high again."
  },
  {
   "n": 7,
   "t": "It pokes up to 80, takes the stops, then closes at 70, back below the high."
  },
  {
   "n": 10,
   "t": "The buyers who chased the break are trapped, and price drops."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 74,
   "at": 0,
   "s": "dash",
   "from": 2,
   "until": 99,
   "label": "old high"
  },
  {
   "k": "ring",
   "i": 6,
   "p": 77,
   "at": 2,
   "until": 99
  },
  {
   "k": "tag",
   "i": 6,
   "text": "sweep",
   "at": 2,
   "pos": "above",
   "until": 99
  }
 ]
}
{{< /lesson >}}

## Sweep or breakout?

The **close** decides. Drag it and see.

- Closes back inside: sweep.
- Closes beyond and holds: breakout.

{{< lesson "tryit" >}}
{
 "title": "Where does it close?",
 "kind": "close",
 "control": "Where the candle closes",
 "min": 58,
 "max": 84,
 "value": 79,
 "label": "A candle pushing above an old high",
 "candles": [
  [
   40,
   48,
   38,
   46
  ],
  [
   46,
   60,
   44,
   58
  ],
  [
   58,
   74,
   56,
   64
  ],
  [
   64,
   66,
   52,
   54
  ],
  [
   54,
   62,
   52,
   60
  ],
  [
   60,
   66,
   58,
   64
  ]
 ],
 "level": 74,
 "name": "old high",
 "open": 64,
 "wick": 80,
 "dir": 1,
 "want": "back",
 "lo": 34,
 "hi": 90,
 "from": 2,
 "back": "Sweep. The wick took the stops, but the candle closed back below the high.",
 "past": "Breakout, for now. The candle closed above the high. Stay out of the short."
}
{{< /lesson >}}

## What a breakout looks like

{{< lesson "steps" >}}
{
 "title": "The same high, a real break",
 "label": "Price closes above an old high and holds",
 "candles": [
  [
   40,
   48,
   38,
   46
  ],
  [
   46,
   60,
   44,
   58
  ],
  [
   58,
   74,
   56,
   64
  ],
  [
   64,
   66,
   52,
   54
  ],
  [
   54,
   62,
   52,
   60
  ],
  [
   60,
   66,
   58,
   64
  ],
  [
   64,
   82,
   62,
   80
  ],
  [
   80,
   82,
   74,
   77
  ],
  [
   77,
   90,
   75,
   88
  ]
 ],
 "steps": [
  {
   "n": 6,
   "t": "Same start, same old high."
  },
  {
   "n": 7,
   "t": "This time the candle closes at 80, above the level."
  },
  {
   "n": 9,
   "t": "The next candle holds above it, and price keeps going."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 74,
   "at": 0,
   "s": "dash",
   "from": 2,
   "until": 99,
   "label": "old high"
  }
 ]
}
{{< /lesson >}}

## What to do after a sweep

A sweep on its own is not an entry. It tells you where to start looking. After it, wait for at least **two** more confluences, such as a [break of structure](../../structure/break-of-structure/) and a [fair value gap](../../gaps/fair-value-gap/).

Your stop goes beyond the swept level. If price goes back there, the idea is wrong.
## Common mistakes

- **Entering during the wick.** Wait for the candle to close.
- **Calling every wick a sweep.** It only counts at a level where stops were resting.
- **Skipping the confirmation.** Price can sweep the same side twice.

## Test yourself

{{< lesson "tap" >}}
{
 "title": "Tap the candle that swept the high",
 "label": "Ten candles with one sweep",
 "candles": [
  [
   40,
   48,
   38,
   46
  ],
  [
   46,
   60,
   44,
   58
  ],
  [
   58,
   74,
   56,
   64
  ],
  [
   64,
   66,
   52,
   54
  ],
  [
   54,
   62,
   52,
   60
  ],
  [
   60,
   66,
   58,
   64
  ],
  [
   64,
   80,
   62,
   70
  ],
  [
   70,
   72,
   56,
   58
  ],
  [
   58,
   60,
   44,
   46
  ],
  [
   46,
   48,
   34,
   38
  ]
 ],
 "answer": 6,
 "right": "Yes. It traded up to 80, above the old high at 74, then closed back at 70.",
 "wrong": "Not that one. Find the wick that goes above the old high and comes back.",
 "marks": [
  {
   "k": "line",
   "p": 74,
   "at": 1,
   "s": "dash",
   "from": 2,
   "until": 99,
   "label": "old high"
  }
 ]
}
{{< /lesson >}}


{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Price trades above an old high and closes well above it. Then the next candle holds. What is it?",
   "options": [
    "A sweep",
    "A breakout"
   ],
   "answer": 1,
   "why": "It closed beyond the level and held."
  },
  {
   "ask": "You see a clean sweep. What next?",
   "options": [
    "Enter right away",
    "Wait for at least two more confluences",
    "Double your size"
   ],
   "answer": 1,
   "why": "The sweep starts the setup. It does not finish it."
  }
 ]
}
{{< /lesson >}}

