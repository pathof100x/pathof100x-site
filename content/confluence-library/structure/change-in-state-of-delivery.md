---
title: "Change in State of Delivery"
short: "CISD"
weight: 4
layout: "lesson"
question: "When did sellers lose control?"
description: "Price closes back above the open of the candles that started the last down move. Delivery flips to buying."
---

## What it is

Long name, simple idea. Find the last run of down candles. Go to the **first** one and mark its **open**. When a candle closes back above that open, everything sellers did in that run has been undone.

For a bearish version, mark the open of the first **up** candle in the last run up, and wait for a close below it.

{{< lesson "steps" >}}
{
 "title": "Find the level, wait for the close",
 "label": "A bullish change in state of delivery",
 "candles": [
  [
   58,
   66,
   56,
   64
  ],
  [
   64,
   72,
   62,
   70
  ],
  [
   70,
   72,
   62,
   64
  ],
  [
   64,
   66,
   56,
   58
  ],
  [
   58,
   60,
   48,
   50
  ],
  [
   50,
   52,
   40,
   44
  ],
  [
   44,
   46,
   36,
   40
  ],
  [
   40,
   74,
   39,
   72
  ],
  [
   72,
   78,
   68,
   76
  ]
 ],
 "steps": [
  {
   "n": 2,
   "t": "Price is moving up."
  },
  {
   "n": 3,
   "t": "The first down candle opens at 70. Remember that price."
  },
  {
   "n": 7,
   "t": "Four more down candles follow. This whole run started at 70."
  },
  {
   "n": 8,
   "t": "One strong candle closes at 72, above that open. That is the CISD."
  },
  {
   "n": 9,
   "t": "Buyers are now in control of the short term."
  }
 ],
 "marks": [
  {
   "k": "ring",
   "i": 2,
   "p": 70,
   "at": 1,
   "until": 2
  },
  {
   "k": "line",
   "p": 70,
   "at": 1,
   "s": "dot",
   "from": 2,
   "until": 2,
   "label": "first open"
  },
  {
   "k": "line",
   "p": 70,
   "at": 3,
   "s": "dash",
   "from": 2,
   "until": 99,
   "label": "CISD"
  },
  {
   "k": "tag",
   "i": 7,
   "text": "closes above",
   "at": 3,
   "pos": "above",
   "until": 3
  }
 ]
}
{{< /lesson >}}

## Why traders like it

It is often **earlier** than a market structure shift. A shift needs price to break a swing high. A CISD only needs it to take back the start of the last run.

Earlier also means less certain. It works best right after a sweep.

{{< lesson "tryit" >}}
{
 "title": "Take back the open",
 "kind": "close",
 "control": "Where the candle closes",
 "min": 50,
 "max": 80,
 "value": 64,
 "label": "A candle closing back toward the first open",
 "candles": [
  [
   58,
   66,
   56,
   64
  ],
  [
   64,
   72,
   62,
   70
  ],
  [
   70,
   72,
   62,
   64
  ],
  [
   64,
   66,
   56,
   58
  ],
  [
   58,
   60,
   48,
   50
  ],
  [
   50,
   52,
   40,
   44
  ],
  [
   44,
   46,
   36,
   40
  ]
 ],
 "level": 70,
 "name": "first open",
 "open": 40,
 "wick": 74,
 "dir": 1,
 "want": "past",
 "lo": 32,
 "hi": 84,
 "from": 2,
 "back": "Not yet. Sellers still hold the start of their move.",
 "past": "CISD. The close is above the open where the down move began."
}
{{< /lesson >}}

## How to use it

Treat it as a confirmation. Sweep of the lows, then a CISD, then wait for price to come back into a gap. That is a complete picture.
## Common mistakes

- **Using the wrong candle.** It is the open of the first candle in the run, not the biggest one.
- **Using it with no sweep.** In the middle of a range, this happens all the time.
- **Mixing it up with a BOS.** A BOS uses a swing high. A CISD uses an open.

## Test yourself

{{< lesson "tap" >}}
{
 "title": "Tap the candle whose open you mark",
 "label": "Nine candles with a run of down candles",
 "candles": [
  [
   58,
   66,
   56,
   64
  ],
  [
   64,
   72,
   62,
   70
  ],
  [
   70,
   72,
   62,
   64
  ],
  [
   64,
   66,
   56,
   58
  ],
  [
   58,
   60,
   48,
   50
  ],
  [
   50,
   52,
   40,
   44
  ],
  [
   44,
   46,
   36,
   40
  ],
  [
   40,
   74,
   39,
   72
  ],
  [
   72,
   78,
   68,
   76
  ]
 ],
 "answer": 2,
 "right": "Yes. It is the first down candle of the run, and its open at 70 is the level.",
 "wrong": "Not that one. Go back to the very first down candle in the run.",
 "marks": [
  {
   "k": "line",
   "p": 70,
   "at": 1,
   "s": "dash",
   "from": 2,
   "until": 99,
   "label": "CISD"
  }
 ]
}
{{< /lesson >}}


{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Which price matters for a bullish CISD?",
   "options": [
    "The low of the run",
    "The open of the first down candle",
    "The highest wick"
   ],
   "answer": 1,
   "why": "That is where the selling started."
  },
  {
   "ask": "Compared with a structure shift, a CISD usually comes...",
   "options": [
    "Earlier",
    "Later"
   ],
   "answer": 0,
   "why": "It needs less distance, so it shows up sooner, with less certainty."
  }
 ]
}
{{< /lesson >}}

