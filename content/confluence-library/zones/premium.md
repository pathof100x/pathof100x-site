---
title: "Premium"
short: ""
weight: 2
layout: "lesson"
question: "Is price expensive right now?"
description: "The upper half of the dealing range, above 50%. Look to sell here, not buy."
---

## What it is

Think of shopping. Above the middle of the range, you are paying **more** than the average price. That is premium.

It is a poor place to buy and a better place to look for a sell.

{{< lesson "steps" >}}
{
 "title": "Sell from the expensive side",
 "label": "A drop, a return to premium and another drop",
 "candles": [
  [
   80,
   88,
   74,
   76
  ],
  [
   76,
   78,
   60,
   62
  ],
  [
   62,
   66,
   54,
   64
  ],
  [
   64,
   66,
   44,
   46
  ],
  [
   46,
   48,
   28,
   30
  ],
  [
   30,
   32,
   12,
   18
  ],
  [
   18,
   34,
   16,
   32
  ],
  [
   32,
   46,
   30,
   42
  ],
  [
   42,
   64,
   40,
   62
  ],
  [
   62,
   70,
   58,
   60
  ],
  [
   60,
   62,
   44,
   46
  ],
  [
   46,
   48,
   26,
   28
  ],
  [
   28,
   30,
   8,
   10
  ]
 ],
 "steps": [
  {
   "n": 6,
   "t": "Price drops from 88 to 12. That is the range."
  },
  {
   "n": 8,
   "t": "The middle is 50. Everything above it is premium."
  },
  {
   "n": 10,
   "t": "Price comes back up into premium, to 70."
  },
  {
   "n": 13,
   "t": "Sellers step in from the expensive side, and price breaks the low."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 88,
   "at": 0,
   "s": "dash",
   "from": 0,
   "until": 0,
   "label": "high"
  },
  {
   "k": "line",
   "p": 12,
   "at": 0,
   "s": "dash",
   "from": 5,
   "until": 0,
   "label": "low"
  },
  {
   "k": "zone",
   "a": 50,
   "b": 88,
   "at": 1,
   "s": "hot",
   "from": 0,
   "until": 99,
   "label": "premium"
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
   "p": 67,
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
 "value": 72,
 "mode": "pd"
}
{{< /lesson >}}

## How to use it

Premium does not mean **sell now**. It means that **if** you are looking for a sell, this is the right half to be in. You still need the sweep and your other confluences.

And if you are looking to buy, wait. Let price come down first.
## Common mistakes

- **Buying in premium because price is moving up.** That is chasing.
- **Selling only because it is premium.** A strong trend can stay expensive for a long time.
- **Forgetting the bias.** In a bullish day, premium is where you take profit.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "The range is 100 to 200. Price is at 170. Where are you?",
   "options": [
    "Discount",
    "Premium"
   ],
   "answer": 1,
   "why": "The middle is 150, so 170 is above it."
  },
  {
   "ask": "You want to buy, and price is in premium. What do you do?",
   "options": [
    "Buy anyway",
    "Wait for a lower price"
   ],
   "answer": 1,
   "why": "Buying in premium is a low-quality entry."
  }
 ]
}
{{< /lesson >}}

