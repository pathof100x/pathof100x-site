---
title: "Market Structure Shift"
short: "MSS"
weight: 3
layout: "lesson"
question: "Is the trend turning?"
description: "After a run up, price breaks the last higher low with force. The trend may be flipping."
---

## What it is

A break of structure goes **with** the trend. A market structure shift goes **against** it.

In an uptrend, the last higher low is the floor. While it holds, buyers are fine. When price closes below it with force, the staircase is broken.

{{< lesson "steps" >}}
{
 "title": "Watch the trend turn",
 "label": "An uptrend that shifts down",
 "candles": [
  [
   20,
   26,
   16,
   24
  ],
  [
   24,
   40,
   22,
   38
  ],
  [
   38,
   48,
   34,
   36
  ],
  [
   36,
   38,
   30,
   32
  ],
  [
   32,
   50,
   30,
   48
  ],
  [
   48,
   62,
   46,
   58
  ],
  [
   58,
   64,
   50,
   52
  ],
  [
   52,
   54,
   44,
   46
  ],
  [
   46,
   60,
   45,
   58
  ],
  [
   58,
   67,
   56,
   60
  ],
  [
   60,
   62,
   38,
   40
  ],
  [
   40,
   42,
   30,
   34
  ],
  [
   34,
   46,
   33,
   42
  ],
  [
   42,
   43,
   22,
   24
  ]
 ],
 "steps": [
  {
   "n": 9,
   "t": "A clean uptrend: higher highs and higher lows. The last higher low is at 44."
  },
  {
   "n": 10,
   "t": "Price pokes above the last high at 64, then closes back below. The buy side was swept."
  },
  {
   "n": 11,
   "t": "A strong candle closes below 44. The last higher low is gone. That is the shift."
  },
  {
   "n": 13,
   "t": "Price comes back up to the broken level."
  },
  {
   "n": 14,
   "t": "It gets rejected, and now the lows are going lower."
  }
 ],
 "marks": [
  {
   "k": "tag",
   "i": 3,
   "text": "HL",
   "at": 0,
   "pos": "below",
   "until": 1
  },
  {
   "k": "tag",
   "i": 7,
   "text": "HL",
   "at": 0,
   "pos": "below",
   "until": 1
  },
  {
   "k": "line",
   "p": 64,
   "at": 0,
   "s": "dot",
   "from": 6,
   "until": 1,
   "label": "last high"
  },
  {
   "k": "tag",
   "i": 9,
   "text": "sweep",
   "at": 1,
   "pos": "above",
   "until": 2
  },
  {
   "k": "line",
   "p": 44,
   "at": 0,
   "s": "dot",
   "from": 7,
   "until": 1,
   "label": "last HL"
  },
  {
   "k": "line",
   "p": 44,
   "at": 2,
   "s": "dash",
   "from": 7,
   "until": 99,
   "label": "MSS"
  }
 ]
}
{{< /lesson >}}

## BOS or MSS?

Ask one question: which way was the trend going?

- Break **with** the trend: BOS. It continues.
- Break **against** the trend: MSS. It may be turning.
## What makes a good shift

- It comes **after a sweep** of the high or low.
- The break is **strong**, with displacement.
- It happens at a level that matters on a higher timeframe.

A weak close just past the level, with no sweep before it, often fails.
## How to use it

After the shift, do not chase. Wait for price to come back into the gap or block that the move left behind, then look for your entry with the stop beyond the swept high.
## Common mistakes

- **Calling every dip a shift.** It has to break the last higher low, not just any low.
- **Ignoring the higher timeframe.** A shift on the one-minute can be a small pullback on the 15-minute.
- **Entering before the close.**

## Test yourself

{{< lesson "tap" >}}
{
 "title": "Tap the candle that shifts structure",
 "label": "Twelve candles in an uptrend that turns",
 "candles": [
  [
   20,
   26,
   16,
   24
  ],
  [
   24,
   40,
   22,
   38
  ],
  [
   38,
   48,
   34,
   36
  ],
  [
   36,
   38,
   30,
   32
  ],
  [
   32,
   50,
   30,
   48
  ],
  [
   48,
   62,
   46,
   58
  ],
  [
   58,
   64,
   50,
   52
  ],
  [
   52,
   54,
   44,
   46
  ],
  [
   46,
   60,
   45,
   58
  ],
  [
   58,
   67,
   56,
   60
  ],
  [
   60,
   62,
   38,
   40
  ],
  [
   40,
   42,
   30,
   34
  ]
 ],
 "answer": 10,
 "right": "Yes. It closes at 40, below the last higher low at 44.",
 "wrong": "Not that one. Find the candle that closes below the last higher low.",
 "marks": [
  {
   "k": "line",
   "p": 44,
   "at": 1,
   "s": "dash",
   "from": 7,
   "until": 99,
   "label": "MSS"
  }
 ]
}
{{< /lesson >}}


{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "In a downtrend, price closes above the last lower high with force. What is it?",
   "options": [
    "BOS",
    "MSS"
   ],
   "answer": 1,
   "why": "It broke against the trend."
  },
  {
   "ask": "What do you want to see right before a shift?",
   "options": [
    "A liquidity sweep",
    "A quiet session",
    "Three small candles"
   ],
   "answer": 0,
   "why": "The sweep takes the stops, then the shift shows the turn."
  }
 ]
}
{{< /lesson >}}

