---
title: "Equilibrium"
short: "EQ"
weight: 4
layout: "lesson"
question: "Where is the middle of the range?"
description: "The 50% level of the dealing range. It splits premium from discount."
---

## What it is

Equilibrium is the exact middle of the range. Above it, price is expensive. Below it, price is cheap. Right on it, price is fair.

To find it, add the high and the low and divide by two. For a range of 12 to 88, that is 100 divided by 2, so **50**.

{{< lesson "steps" >}}
{
 "title": "The line in the middle",
 "label": "Price pulls back to the middle of the range",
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
   49,
   52
  ],
  [
   52,
   66,
   50,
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
   94,
   78,
   92
  ]
 ],
 "steps": [
  {
   "n": 6,
   "t": "Price runs from 12 to 88."
  },
  {
   "n": 8,
   "t": "Draw the 50% line. That is equilibrium."
  },
  {
   "n": 9,
   "t": "Price pulls back and taps it."
  },
  {
   "n": 12,
   "t": "In a strong trend, that can be all the pullback you get."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 12,
   "at": 0,
   "s": "dash",
   "from": 0,
   "until": 99,
   "label": "low"
  },
  {
   "k": "line",
   "p": 88,
   "at": 0,
   "s": "dash",
   "from": 5,
   "until": 99,
   "label": "high"
  },
  {
   "k": "line",
   "p": 50,
   "at": 1,
   "s": "dash",
   "from": 0,
   "until": 99,
   "label": "EQ 50%"
  },
  {
   "k": "ring",
   "i": 8,
   "p": 50,
   "at": 2,
   "until": 99
  }
 ]
}
{{< /lesson >}}

## Slide through it

{{< lesson "tryit" >}}
{
 "title": "Cross the middle",
 "kind": "range",
 "control": "Where price is in the range",
 "min": 2,
 "max": 98,
 "value": 50,
 "mode": "pd"
}
{{< /lesson >}}

## How to use it

- **As a filter.** Buys below it, sells above it. This one rule removes a lot of bad entries.
- **As a confluence.** A gap or block that sits right around 50% has one more reason to hold.
- **As a first target.** Price often returns to the middle.
## Common mistakes

- **Trading right at it with nothing else.** It is the spot with the least edge.
- **Expecting a perfect touch.** Price may stop short or run through.
- **Measuring with candle bodies.** Use the full range, from wick to wick.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "The range is 21,400 to 21,600. Where is equilibrium?",
   "options": [
    "21,450",
    "21,500",
    "21,550"
   ],
   "answer": 1,
   "why": "Halfway between the two."
  },
  {
   "ask": "Price is at 50% with no other confluence. Good entry?",
   "options": [
    "Yes",
    "No"
   ],
   "answer": 1,
   "why": "It is the middle, so neither side has an edge."
  }
 ]
}
{{< /lesson >}}

