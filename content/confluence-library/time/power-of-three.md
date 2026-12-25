---
title: "Power of Three"
short: "PO3"
weight: 5
layout: "lesson"
question: "What's the shape of the day?"
description: "Accumulation, manipulation, distribution: a quiet range, a fake move against the bias, then the real move."
---

## What it is

Many days follow the same three-part story:

1. **Accumulation.** Price goes sideways and stops build up on both sides.
2. **Manipulation.** It breaks the wrong way first and takes one side.
3. **Distribution.** Then comes the real move.

{{< lesson "steps" >}}
{
 "title": "The three acts",
 "label": "Accumulation, manipulation and distribution",
 "candles": [
  [
   50,
   53,
   47,
   51
  ],
  [
   51,
   53,
   48,
   49
  ],
  [
   49,
   52,
   47,
   50
  ],
  [
   50,
   52,
   48,
   51
  ],
  [
   51,
   52,
   40,
   42
  ],
  [
   42,
   44,
   34,
   36
  ],
  [
   36,
   50,
   35,
   48
  ],
  [
   48,
   62,
   47,
   60
  ],
  [
   60,
   74,
   58,
   72
  ],
  [
   72,
   82,
   70,
   80
  ],
  [
   80,
   84,
   76,
   82
  ]
 ],
 "steps": [
  {
   "n": 4,
   "t": "Accumulation. Price goes nowhere around the open at 50. Stops build above and below."
  },
  {
   "n": 6,
   "t": "Manipulation. It drops below the range and takes the sell stops. Everyone thinks it is going down."
  },
  {
   "n": 11,
   "t": "Distribution. Price turns and runs the other way. That was the real move."
  }
 ],
 "marks": [
  {
   "k": "band",
   "a": 0,
   "b": 3,
   "at": 0,
   "text": "A"
  },
  {
   "k": "band",
   "a": 4,
   "b": 5,
   "at": 1,
   "text": "M"
  },
  {
   "k": "band",
   "a": 6,
   "b": 10,
   "at": 2,
   "text": "D"
  },
  {
   "k": "line",
   "p": 50,
   "at": 0,
   "s": "dash",
   "from": 0,
   "until": 99,
   "label": "open"
  },
  {
   "k": "tag",
   "i": 5,
   "text": "the trap",
   "at": 1,
   "pos": "below",
   "until": 99
  }
 ]
}
{{< /lesson >}}

## What it looks like as one candle

Put that whole day into a single daily candle. It opens, drops to make its **low**, then climbs and closes near its **high**. That long lower wick is the manipulation.

{{< lesson "steps" >}}
{
 "title": "The same day, one candle",
 "label": "One daily candle with a long lower wick",
 "candles": [
  [
   50,
   84,
   34,
   82
  ]
 ],
 "steps": [
  {
   "n": 1,
   "t": "Open at 50, low at 34, close at 82. The wick is the trap. The body is the real move."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 50,
   "at": 0,
   "s": "dot",
   "from": 0,
   "until": 99,
   "label": "open"
  },
  {
   "k": "line",
   "p": 34,
   "at": 0,
   "s": "dot",
   "from": 0,
   "until": 99,
   "label": "low"
  },
  {
   "k": "line",
   "p": 82,
   "at": 0,
   "s": "dot",
   "from": 0,
   "until": 99,
   "label": "close"
  }
 ],
 "slots": 3,
 "lo": 26,
 "hi": 92
}
{{< /lesson >}}

## How to use it

With a **bullish** bias, I want to buy **below** the open, after the manipulation. With a **bearish** bias, I want to sell **above** it. So mark the opening price. It tells you which side of the trap you are on.
## Common mistakes

- **Trading the range.** Accumulation chops people up.
- **Buying the first breakout.** It is often the manipulation.
- **Expecting it every day.** Some days trend from the open, and some do nothing.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Your bias is bullish. Price drops below the open and sweeps a low. Which part is this?",
   "options": [
    "Accumulation",
    "Manipulation",
    "Distribution"
   ],
   "answer": 1,
   "why": "It is the fake move against the bias."
  },
  {
   "ask": "With a bullish bias, where would you rather buy?",
   "options": [
    "Above the open",
    "Below the open"
   ],
   "answer": 1,
   "why": "Below the open is where the manipulation gives you a better price."
  }
 ]
}
{{< /lesson >}}

