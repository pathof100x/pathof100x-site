---
title: "What Liquidity Is"
short: ""
weight: 1
layout: "lesson"
question: "Where are the stops sitting?"
description: "Clusters of stop orders above old highs and below old lows. Price is pulled toward them."
---

## What it is

Every trade needs someone on the other side. Big players need a lot of orders to fill a big position, and the easiest place to find them is where many traders put their stops.

That place is almost always the same: **just above an obvious high** and **just below an obvious low**. Those clusters of orders are liquidity.

{{< lesson "steps" >}}
{
 "title": "Follow price from one pool to the next",
 "label": "Price moving between liquidity above and below",
 "candles": [
  [
   50,
   58,
   46,
   56
  ],
  [
   56,
   80,
   54,
   74
  ],
  [
   74,
   76,
   60,
   62
  ],
  [
   62,
   64,
   40,
   44
  ],
  [
   44,
   48,
   25,
   30
  ],
  [
   30,
   46,
   28,
   44
  ],
  [
   44,
   62,
   42,
   60
  ],
  [
   60,
   76,
   58,
   70
  ],
  [
   70,
   72,
   52,
   54
  ],
  [
   54,
   62,
   48,
   60
  ],
  [
   60,
   72,
   58,
   70
  ],
  [
   70,
   86,
   68,
   74
  ],
  [
   74,
   75,
   56,
   58
  ],
  [
   58,
   59,
   36,
   38
  ],
  [
   38,
   40,
   20,
   32
  ]
 ],
 "steps": [
  {
   "n": 3,
   "t": "Price makes a clear high at 80, then turns down. Traders who are short put their stops above it."
  },
  {
   "n": 6,
   "t": "Then it makes a clear low at 25. Traders who are long put their stops below it."
  },
  {
   "n": 6,
   "t": "Now there is a pool on each side. Above is buy-side liquidity. Below is sell-side liquidity."
  },
  {
   "n": 12,
   "t": "Price runs up through the high, takes those stops and closes back below."
  },
  {
   "n": 15,
   "t": "Then it goes for the other side. Price often travels from one pool to the next."
  }
 ],
 "marks": [
  {
   "k": "tag",
   "i": 1,
   "text": "high",
   "at": 0,
   "pos": "above",
   "until": 99
  },
  {
   "k": "line",
   "p": 80,
   "at": 0,
   "s": "dash",
   "from": 1,
   "until": 99,
   "label": "buy side"
  },
  {
   "k": "tag",
   "i": 4,
   "text": "low",
   "at": 1,
   "pos": "below",
   "until": 99
  },
  {
   "k": "line",
   "p": 25,
   "at": 1,
   "s": "dash",
   "from": 4,
   "until": 99,
   "label": "sell side"
  },
  {
   "k": "ring",
   "i": 11,
   "p": 83,
   "at": 3,
   "until": 99
  },
  {
   "k": "ring",
   "i": 14,
   "p": 23,
   "at": 4,
   "until": 99
  }
 ]
}
{{< /lesson >}}

## Where to find it

- Old swing highs and lows
- Yesterday's high and low
- The highs and lows of the Asia, London and New York sessions
- Equal highs and equal lows
- One-hour and four-hour highs and lows

The more obvious the level, the more stops are likely sitting there.
## Why it comes first

Every setup I take starts here. Before I look for a gap, a block or a break of structure, I ask one question: **which pool did price just take, and which one is next?**
## Common mistakes

- **Buying right under an old high.** You may be buying where others are about to get stopped out.
- **Putting your stop where everyone else does.** The obvious spot is often the target.
- **Marking every tiny wiggle.** Stick to levels that stand out at a glance.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Where do short sellers usually put their stops?",
   "options": [
    "Below an old low",
    "Above an old high",
    "At the 50% level"
   ],
   "answer": 1,
   "why": "A short loses money when price goes up, so the stop sits above a high."
  },
  {
   "ask": "Which level likely holds the most stops?",
   "options": [
    "A small wiggle from two minutes ago",
    "Yesterday's high",
    "The middle of the range"
   ],
   "answer": 1,
   "why": "Yesterday's high is one that nearly everyone can see."
  }
 ]
}
{{< /lesson >}}

