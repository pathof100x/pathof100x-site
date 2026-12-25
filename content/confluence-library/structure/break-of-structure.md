---
title: "Break of Structure"
short: "BOS"
weight: 2
layout: "lesson"
question: "Is the trend continuing?"
description: "Price closes past the last swing high in the direction of the trend. The trend keeps going."
---

## What it is

An uptrend is a staircase: higher highs and higher lows. Each time price closes above the last high, it builds another step. That is a break of structure.

In a downtrend it is the opposite: price closes below the last low.

{{< lesson "steps" >}}
{
 "title": "Climb the stairs",
 "label": "An uptrend with two breaks of structure",
 "candles": [
  [
   20,
   26,
   18,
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
   46,
   34,
   36
  ],
  [
   36,
   38,
   28,
   32
  ],
  [
   32,
   44,
   30,
   42
  ],
  [
   42,
   58,
   40,
   56
  ],
  [
   56,
   62,
   48,
   50
  ],
  [
   50,
   52,
   42,
   46
  ],
  [
   46,
   66,
   44,
   64
  ],
  [
   64,
   70,
   60,
   68
  ]
 ],
 "steps": [
  {
   "n": 3,
   "t": "Price makes a high at 46."
  },
  {
   "n": 5,
   "t": "It pulls back to 28 and turns up. That is a higher low."
  },
  {
   "n": 6,
   "t": "A candle closes above 46. Break of structure."
  },
  {
   "n": 8,
   "t": "New high at 62, then another higher low at 42."
  },
  {
   "n": 10,
   "t": "It closes above 62. Another break. The trend is still going."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 46,
   "at": 0,
   "s": "dot",
   "from": 2,
   "until": 1,
   "label": "high 1"
  },
  {
   "k": "tag",
   "i": 3,
   "text": "HL",
   "at": 1,
   "pos": "below",
   "until": 99
  },
  {
   "k": "line",
   "p": 46,
   "at": 2,
   "s": "dash",
   "from": 2,
   "until": 99,
   "label": "BOS 1"
  },
  {
   "k": "line",
   "p": 62,
   "at": 3,
   "s": "dot",
   "from": 6,
   "until": 3,
   "label": "high 2"
  },
  {
   "k": "tag",
   "i": 7,
   "text": "HL",
   "at": 3,
   "pos": "below",
   "until": 99
  },
  {
   "k": "line",
   "p": 62,
   "at": 4,
   "s": "dash",
   "from": 6,
   "until": 99,
   "label": "BOS 2"
  }
 ]
}
{{< /lesson >}}

## Close, not wick

This is the part most people get wrong. A wick above the high is **not** a break of structure. It may even be a [liquidity sweep](../../liquidity/liquidity-sweep/), which means the opposite.

{{< lesson "tryit" >}}
{
 "title": "Break it with a close",
 "kind": "close",
 "control": "Where the candle closes",
 "min": 36,
 "max": 58,
 "value": 44,
 "label": "A candle pushing above the last high",
 "candles": [
  [
   20,
   26,
   18,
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
   46,
   34,
   36
  ],
  [
   36,
   38,
   28,
   32
  ],
  [
   32,
   44,
   30,
   42
  ]
 ],
 "level": 46,
 "name": "last high",
 "open": 42,
 "wick": 52,
 "dir": 1,
 "want": "past",
 "lo": 14,
 "hi": 64,
 "from": 2,
 "back": "No break. The wick went above, but the close did not.",
 "past": "Break of structure. The candle closed above the last high."
}
{{< /lesson >}}

## How to use it

A break of structure alone means very little. It gets its strength from what is around it. After a sweep, a BOS in the new direction is one of your two confluences.

Then wait for the pullback. Buying the candle that breaks is usually the worst price of the move.
## Common mistakes

- **Counting a wick.** Wait for the close.
- **Using tiny highs.** Pick swing highs you can see without zooming in.
- **Buying the break itself.** Let price come back to a gap or a block.

## Test yourself

{{< lesson "tap" >}}
{
 "title": "Tap the first candle that breaks structure",
 "label": "Ten candles in an uptrend",
 "candles": [
  [
   20,
   26,
   18,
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
   46,
   34,
   36
  ],
  [
   36,
   38,
   28,
   32
  ],
  [
   32,
   44,
   30,
   42
  ],
  [
   42,
   58,
   40,
   56
  ],
  [
   56,
   62,
   48,
   50
  ],
  [
   50,
   52,
   42,
   46
  ],
  [
   46,
   66,
   44,
   64
  ],
  [
   64,
   70,
   60,
   68
  ]
 ],
 "answer": 5,
 "right": "Yes. It closes at 56, above the first high at 46.",
 "wrong": "Not that one. Find the first candle that closes above the high at 46.",
 "marks": [
  {
   "k": "line",
   "p": 46,
   "at": 1,
   "s": "dash",
   "from": 2,
   "until": 99,
   "label": "BOS"
  }
 ]
}
{{< /lesson >}}


{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Price wicks above the last high and closes below it. Is that a BOS?",
   "options": [
    "Yes",
    "No"
   ],
   "answer": 1,
   "why": "It needs to close beyond the high."
  },
  {
   "ask": "What does a BOS in the direction of the trend suggest?",
   "options": [
    "The trend is continuing",
    "The trend is over"
   ],
   "answer": 0,
   "why": "Each break is another step the same way."
  }
 ]
}
{{< /lesson >}}

