---
title: "Discount"
short: ""
weight: 3
layout: "lesson"
question: "Is price cheap right now?"
description: "The lower half of the dealing range, below 50%. Look to buy here, not sell."
---

## What it is

Discount is the sale rack. Below the middle of the range, you are paying **less** than the average price.

It is the half where I want to look for buys.

{{< lesson "steps" >}}
{
 "title": "Buy from the cheap side",
 "label": "A rally, a pullback into discount and another rally",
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
   60,
   36,
   42
  ],
  [
   42,
   44,
   30,
   38
  ],
  [
   38,
   56,
   36,
   54
  ],
  [
   54,
   76,
   52,
   74
  ],
  [
   74,
   94,
   72,
   92
  ]
 ],
 "steps": [
  {
   "n": 6,
   "t": "Price rallies from 12 to 88. That is the range."
  },
  {
   "n": 8,
   "t": "The middle is 50. Everything below it is discount."
  },
  {
   "n": 10,
   "t": "Price pulls back into discount, down to 30."
  },
  {
   "n": 13,
   "t": "Buyers step in from the cheap side, and price breaks the high."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 12,
   "at": 0,
   "s": "dash",
   "from": 0,
   "until": 0,
   "label": "low"
  },
  {
   "k": "line",
   "p": 88,
   "at": 0,
   "s": "dash",
   "from": 5,
   "until": 0,
   "label": "high"
  },
  {
   "k": "zone",
   "a": 12,
   "b": 50,
   "at": 1,
   "s": "hot",
   "from": 0,
   "until": 99,
   "label": "discount"
  },
  {
   "k": "line",
   "p": 50,
   "at": 1,
   "s": "dash",
   "from": 0,
   "until": 99,
   "label": "50%"
  },
  {
   "k": "ring",
   "i": 9,
   "p": 33,
   "at": 2,
   "until": 99
  }
 ]
}
{{< /lesson >}}

## Find the line

{{< lesson "tryit" >}}
{
 "title": "Cheap or expensive?",
 "kind": "range",
 "control": "Where price is in the range",
 "min": 2,
 "max": 98,
 "value": 30,
 "mode": "pd"
}
{{< /lesson >}}

## Why it helps your trade

Buying lower in the range puts your entry **closer to your stop** and **further from your target**. The same idea at a better price can be the difference between 1 to 1 and 1 to 3.
## How to use it

Look for your gap or block **inside** discount. A bullish fair value gap at 35% of the range is worth more to me than one at 65%.
## Common mistakes

- **Buying just because it is cheap.** Cheap can get cheaper. You still need the sweep.
- **Selling in discount.** You would be selling at the low end.
- **Measuring from the wrong swing.** The wrong range gives you the wrong half.

## Test yourself

{{< lesson "tap" >}}
{
 "title": "Tap the first candle that trades in discount",
 "label": "Thirteen candles with a pullback",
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
   60,
   36,
   42
  ],
  [
   42,
   44,
   30,
   38
  ],
  [
   38,
   56,
   36,
   54
  ],
  [
   54,
   76,
   52,
   74
  ],
  [
   74,
   94,
   72,
   92
  ]
 ],
 "answer": 8,
 "right": "Yes. It is the first candle of the pullback to trade below the middle at 50.",
 "wrong": "Not that one. After the high, find the first candle that trades below 50.",
 "marks": [
  {
   "k": "zone",
   "a": 12,
   "b": 50,
   "at": 1,
   "s": "hot",
   "from": 0,
   "until": 99,
   "label": "discount"
  },
  {
   "k": "line",
   "p": 50,
   "at": 1,
   "s": "dash",
   "from": 0,
   "until": 99,
   "label": "50%"
  }
 ]
}
{{< /lesson >}}


{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "The range is 100 to 200. Which entry is in discount?",
   "options": [
    "130",
    "160",
    "190"
   ],
   "answer": 0,
   "why": "It is below the middle at 150."
  },
  {
   "ask": "Two bullish gaps: one in premium, one in discount. Which is the better buy?",
   "options": [
    "Premium",
    "Discount"
   ],
   "answer": 1,
   "why": "Same idea, better price."
  }
 ]
}
{{< /lesson >}}

