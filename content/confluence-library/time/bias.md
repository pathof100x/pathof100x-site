---
title: "Bias"
short: ""
weight: 1
layout: "lesson"
question: "Which way is price leaning today?"
description: "Your read on direction from the higher timeframe. Buys in a bullish bias, sells in a bearish one."
---

## What it is

Bias is the direction you expect for the session. It is not a prediction you have to defend. It is a filter that tells you which setups to take and which to ignore.

{{< lesson "steps" >}}
{
 "title": "Read the lean",
 "label": "A chart with a bullish bias",
 "candles": [
  [
   20,
   30,
   16,
   28
  ],
  [
   28,
   32,
   22,
   24
  ],
  [
   24,
   42,
   22,
   40
  ],
  [
   40,
   44,
   32,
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
   58,
   46,
   48
  ],
  [
   48,
   68,
   46,
   66
  ],
  [
   66,
   70,
   58,
   62
  ],
  [
   62,
   80,
   60,
   78
  ]
 ],
 "steps": [
  {
   "n": 3,
   "t": "Price makes a high, a small dip, then a higher high."
  },
  {
   "n": 6,
   "t": "The next low is higher than the last one. Buyers keep stepping in sooner."
  },
  {
   "n": 9,
   "t": "Higher highs and higher lows. The bias is bullish, so you look for buys on the dips."
  }
 ],
 "marks": [
  {
   "k": "tag",
   "i": 1,
   "text": "HL",
   "at": 0,
   "pos": "below",
   "until": 99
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
   "k": "tag",
   "i": 5,
   "text": "HL",
   "at": 1,
   "pos": "below",
   "until": 99
  },
  {
   "k": "tag",
   "i": 7,
   "text": "HL",
   "at": 2,
   "pos": "below",
   "until": 99
  }
 ]
}
{{< /lesson >}}

## How to build one

Work from the top down.

1. **Structure.** Is the 15-minute making higher highs and higher lows, or the opposite?
2. **Liquidity.** Which side was just taken? Which side is still untouched?
3. **Location.** Is price in premium or discount?
4. **Overnight.** What did Asia and London do?

If those point the same way, you have a bias. If they fight each other, the honest answer is **no bias**, and that is a fine reason to sit out.
## My routine

I read the 15-minute and 5-minute first, then the 3-minute and 2-minute to confirm. I only enter on the 1-minute.
## When to drop it

Decide **before the open** what would prove you wrong, like a close below a certain low. If that happens, let go of it. A bias that never changes is just an opinion.
## Common mistakes

- **Starting on the 1-minute.** You will have a new bias every five minutes.
- **Marrying it.** Price does not care what you decided at 8 AM.
- **Trading on bias alone.** It picks the side. The setup picks the entry.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Your bias is bullish and a bearish setup shows up. What do you do?",
   "options": [
    "Take it, a setup is a setup",
    "Pass and wait for a buy"
   ],
   "answer": 1,
   "why": "The bias is there to filter trades."
  },
  {
   "ask": "The 15-minute is up, but everything else is mixed. What is your bias?",
   "options": [
    "Force a bullish one",
    "No bias, so wait"
   ],
   "answer": 1,
   "why": "No clear lean is an answer too."
  }
 ]
}
{{< /lesson >}}

