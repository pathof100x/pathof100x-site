---
title: "Draw on Liquidity"
short: "DOL"
weight: 6
layout: "lesson"
question: "Where is price going next?"
description: "The pool of stops price is most likely heading for next. This is your target."
---

## What it is

Price is always moving toward something. The draw on liquidity is your best read of **which pool it wants next**.

It answers the question most traders skip: if I take this trade, where is it actually going?

{{< lesson "steps" >}}
{
 "title": "Find the draw",
 "label": "Price moving down toward an old low",
 "candles": [
  [
   40,
   46,
   18,
   36
  ],
  [
   36,
   60,
   34,
   58
  ],
  [
   58,
   70,
   56,
   66
  ],
  [
   66,
   68,
   54,
   56
  ],
  [
   56,
   64,
   52,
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
   54,
   44,
   50
  ],
  [
   50,
   52,
   40,
   42
  ],
  [
   42,
   43,
   28,
   30
  ],
  [
   30,
   32,
   14,
   22
  ]
 ],
 "steps": [
  {
   "n": 3,
   "t": "There is an old low at 18 and a high at 70."
  },
  {
   "n": 6,
   "t": "Price turns down from the high and starts making lower highs."
  },
  {
   "n": 8,
   "t": "The lows are untouched and price is falling toward them. The draw is the sell side at 18."
  },
  {
   "n": 10,
   "t": "Price reaches it. The draw is done, so it is time to look for the next one."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 18,
   "at": 0,
   "s": "dash",
   "from": 0,
   "until": 1,
   "label": "old low"
  },
  {
   "k": "line",
   "p": 18,
   "at": 2,
   "s": "dash",
   "from": 0,
   "until": 99,
   "label": "DOL"
  },
  {
   "k": "line",
   "p": 70,
   "at": 0,
   "s": "dot",
   "from": 2,
   "until": 99,
   "label": "high"
  },
  {
   "k": "ring",
   "i": 9,
   "p": 16,
   "at": 3,
   "until": 99
  }
 ]
}
{{< /lesson >}}

## How to pick it

1. Mark the obvious highs above price and lows below it.
2. Cross out the ones already taken.
3. Ask which side was just swept. If the **lows** were just taken, the draw is often the **highs**, and the other way around.
4. Check the higher timeframe. The draw should agree with your bias.

An unfilled fair value gap can be a draw too.
## Easy targets and hard ones

Clean, stacked highs or lows that nobody has touched are easy for price to reach. Trade **toward** those.

A high that was just swept and pushed price away hard is different. Trade **away** from that one.
## How it fits into a trade

Pick the draw **before** you enter. Then measure. If the distance to the draw is not at least twice your risk, skip the trade.
## Common mistakes

- **Entering without a target.** You will not know when you are right.
- **Picking a draw that was already taken.** The orders are gone.
- **Changing it mid-trade.** Moving the target because you are hopeful is not a plan.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Price just swept the London low and turned up. The Asia high above is untouched. What is a likely draw?",
   "options": [
    "The London low again",
    "The Asia high"
   ],
   "answer": 1,
   "why": "The low has been taken, so the untouched high on the other side is the next pool."
  },
  {
   "ask": "Your risk is 20 points. The draw is 25 points away. Take it?",
   "options": [
    "Yes",
    "No, it is less than 1 to 2"
   ],
   "answer": 1,
   "why": "You would need at least 40 points to the target."
  }
 ]
}
{{< /lesson >}}

