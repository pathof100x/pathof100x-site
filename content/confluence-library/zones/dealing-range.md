---
title: "Dealing Range"
short: ""
weight: 1
layout: "lesson"
question: "What range am I trading inside?"
description: "The range from a clear swing low to a clear swing high. Premium, discount and OTE are measured inside it."
---

## What it is

Before you can say whether price is cheap or expensive, you need something to measure against. That is the dealing range: from one clear swing low to one clear swing high.

Everything else in this topic is measured inside it.

{{< lesson "steps" >}}
{
 "title": "Draw the range",
 "label": "A range from a swing low to a swing high",
 "candles": [
  [
   20,
   26,
   12,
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
   56,
   34,
   54
  ],
  [
   54,
   72,
   52,
   70
  ],
  [
   70,
   88,
   68,
   82
  ],
  [
   82,
   84,
   66,
   68
  ],
  [
   68,
   70,
   54,
   58
  ],
  [
   58,
   72,
   56,
   70
  ],
  [
   70,
   74,
   60,
   62
  ]
 ],
 "steps": [
  {
   "n": 3,
   "t": "Start at the swing low, 12."
  },
  {
   "n": 6,
   "t": "Price runs up to a swing high at 88."
  },
  {
   "n": 8,
   "t": "It turns down. Now both ends are clear, so you have a range."
  },
  {
   "n": 8,
   "t": "Call the low 0% and the high 100%. The middle is 50%."
  },
  {
   "n": 10,
   "t": "Until price breaks one end, this is the range you work with."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 12,
   "at": 0,
   "s": "dash",
   "from": 0,
   "until": 2,
   "label": "low"
  },
  {
   "k": "line",
   "p": 88,
   "at": 1,
   "s": "dash",
   "from": 5,
   "until": 2,
   "label": "high"
  },
  {
   "k": "zone",
   "a": 12,
   "b": 88,
   "at": 2,
   "s": "hatch",
   "from": 0,
   "until": 99
  },
  {
   "k": "line",
   "p": 12,
   "at": 3,
   "s": "dash",
   "from": 0,
   "until": 99,
   "label": "0%"
  },
  {
   "k": "line",
   "p": 88,
   "at": 3,
   "s": "dash",
   "from": 5,
   "until": 99,
   "label": "100%"
  },
  {
   "k": "line",
   "p": 50,
   "at": 3,
   "s": "dash",
   "from": 0,
   "until": 99,
   "label": "50%"
  }
 ]
}
{{< /lesson >}}

## How to choose the right one

1. Use swings that **stand out**. If you have to squint, skip it.
2. Use the move that made the **latest break of structure**.
3. Match your timeframe. A range on the 15-minute is a better guide than one on the one-minute.
4. Redraw it when price closes beyond either end.
## Which way to measure

For a bullish move, measure from the **low to the high**. For a bearish move, measure from the **high to the low**. The 50% is the same either way.
## Common mistakes

- **Changing the range to fit your trade.** Draw it first, then look for the setup.
- **Using an old range.** Once price has moved on, so should you.
- **Mixing timeframes.** Know which range you are using.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "What are the two ends of a dealing range?",
   "options": [
    "A swing low and a swing high",
    "The open and the close",
    "Two moving averages"
   ],
   "answer": 0,
   "why": "It runs from one clear swing to the other."
  },
  {
   "ask": "Price closes above the top of your range. What now?",
   "options": [
    "Keep the old range",
    "Draw a new one"
   ],
   "answer": 1,
   "why": "The old one has been broken."
  }
 ]
}
{{< /lesson >}}

