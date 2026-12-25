---
title: "Judas Swing"
short: ""
weight: 6
layout: "lesson"
question: "Was that the real move?"
description: "An early fake move after the open that traps traders, then reverses into the true direction."
---

## What it is

Right after the open, price makes a convincing move. Traders jump on it. Then it turns around and goes the other way for the rest of the session. The first move was a lie, which is where the name comes from.

It is the manipulation part of the [Power of Three](../power-of-three/), seen up close.

{{< lesson "steps" >}}
{
 "title": "Spot the lie",
 "label": "A fake drop after the open, then the real move up",
 "candles": [
  [
   48,
   50,
   36,
   42
  ],
  [
   42,
   52,
   41,
   50
  ],
  [
   50,
   52,
   46,
   47
  ],
  [
   47,
   48,
   40,
   42
  ],
  [
   42,
   44,
   37,
   38
  ],
  [
   38,
   40,
   32,
   37
  ],
  [
   37,
   46,
   36,
   45
  ],
  [
   45,
   56,
   44,
   55
  ],
  [
   55,
   64,
   54,
   62
  ],
  [
   62,
   72,
   60,
   70
  ],
  [
   70,
   76,
   66,
   74
  ]
 ],
 "steps": [
  {
   "n": 2,
   "t": "Before the open. There is an old low at 36."
  },
  {
   "n": 5,
   "t": "The open is at 50, and price drops right away. Sellers pile in."
  },
  {
   "n": 6,
   "t": "It takes the old low, then closes back above it. The drop has run out."
  },
  {
   "n": 8,
   "t": "Price climbs back through the open. The early sellers are trapped."
  },
  {
   "n": 11,
   "t": "The real move was up all along."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 36,
   "at": 0,
   "s": "dot",
   "from": 0,
   "until": 2,
   "label": "old low"
  },
  {
   "k": "line",
   "p": 50,
   "at": 1,
   "s": "dash",
   "from": 2,
   "until": 99,
   "label": "open"
  },
  {
   "k": "tag",
   "i": 5,
   "text": "Judas low",
   "at": 2,
   "pos": "below",
   "until": 99
  }
 ]
}
{{< /lesson >}}

## How to spot it

- It happens **early**, often in the first 30 minutes.
- It goes **against** the higher timeframe bias.
- It runs into an obvious **high or low**.
- It **stops** there and closes back inside.

A real move keeps going and holds. A Judas swing takes the level and dies.
## How to use it

Do nothing during the fake move. Let it take the level, then wait for the turn: a break of structure and a gap in the direction of your bias. Your stop goes beyond the Judas low or high.
## Common mistakes

- **Trading the first five minutes.** That is when the trap is being set.
- **Calling every early move a Judas.** If it breaks a level and holds, it may be real.
- **Having no bias.** You cannot spot the fake move if you do not know which way is real.

## Test yourself

{{< lesson "tap" >}}
{
 "title": "Tap the bottom of the Judas swing",
 "label": "Eleven candles with a fake drop",
 "candles": [
  [
   48,
   50,
   36,
   42
  ],
  [
   42,
   52,
   41,
   50
  ],
  [
   50,
   52,
   46,
   47
  ],
  [
   47,
   48,
   40,
   42
  ],
  [
   42,
   44,
   37,
   38
  ],
  [
   38,
   40,
   32,
   37
  ],
  [
   37,
   46,
   36,
   45
  ],
  [
   45,
   56,
   44,
   55
  ],
  [
   55,
   64,
   54,
   62
  ],
  [
   62,
   72,
   60,
   70
  ],
  [
   70,
   76,
   66,
   74
  ]
 ],
 "answer": 5,
 "right": "Yes. It swept the old low at 36 and closed back above it.",
 "wrong": "Not that one. Find the candle that takes the old low and closes back above.",
 "marks": [
  {
   "k": "line",
   "p": 36,
   "at": 1,
   "s": "dot",
   "from": 0,
   "until": 99,
   "label": "old low"
  }
 ]
}
{{< /lesson >}}


{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Your bias is bullish. The open is followed by a fast drop into the London low. What is a good first move?",
   "options": [
    "Sell with it",
    "Wait to see if it takes the low and turns"
   ],
   "answer": 1,
   "why": "It may be the trap."
  },
  {
   "ask": "What tells you the early move was real?",
   "options": [
    "It breaks the level and holds",
    "It was fast"
   ],
   "answer": 0,
   "why": "Holding beyond the level is the difference."
  }
 ]
}
{{< /lesson >}}

