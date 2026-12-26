---
title: "Position Size"
short: ""
weight: 5
layout: "lesson"
question: "Can you sit through the pullback?"
description: "The size that lets you follow your plan without your emotions taking over."
---

## What it is

Size is how many contracts you trade. It also decides how you'll behave. The same pullback feels like nothing with 2 contracts and like an emergency with 20.

If you're too big, you won't follow your plan. You'll follow your heartbeat.

## Try it yourself

{{< lesson "day" >}}
{
 "title": "Same trade. How big do you go?",
 "label": "A long entry that pulls back before reaching its target",
 "base": 0,
 "start": 3,
 "ask": "Your setup is here. Buy at the line, 40 point stop, 80 point target. The only question is size.",
 "candles": [
  [
   80,
   88,
   70,
   76
  ],
  [
   76,
   84,
   64,
   82
  ],
  [
   82,
   104,
   80,
   100
  ],
  [
   100,
   108,
   90,
   94
  ],
  [
   94,
   98,
   78,
   80
  ],
  [
   80,
   84,
   68,
   70
  ],
  [
   70,
   92,
   69,
   90
  ],
  [
   90,
   118,
   88,
   114
  ],
  [
   114,
   140,
   110,
   136
  ],
  [
   136,
   164,
   132,
   160
  ],
  [
   160,
   186,
   156,
   180
  ]
 ],
 "marks": [
  {
   "k": "line",
   "p": 180,
   "label": "target",
   "s": "dot",
   "from": 2
  },
  {
   "k": "line",
   "p": 100,
   "label": "entry",
   "s": "dash",
   "from": 2
  },
  {
   "k": "line",
   "p": 60,
   "label": "stop",
   "s": "dot",
   "from": 2
  }
 ],
 "choices": [
  {
   "t": "2 contracts",
   "size": 2,
   "entry": 100,
   "from": 4,
   "end": 11,
   "exit": 180,
   "good": true,
   "go": "In with 2. Watch the pullback.",
   "say": "You were down $120 at the worst point. Annoying, not scary. So you sat still and the plan did its job."
  },
  {
   "t": "20 contracts",
   "size": 20,
   "entry": 100,
   "from": 4,
   "end": 6,
   "exit": 70,
   "go": "In with 20. Watch the pullback.",
   "say": "Down $1,200, you couldn't take it and closed by hand. Your stop never got hit. Then it went straight to your target without you."
  }
 ]
}
{{< /lesson >}}

You were right both times. Size decided who got paid.

## Let the stop pick your size

Decide the dollars first, then let the stop tell you how many contracts fit. Here the most you'll risk is $300, and MNQ is $2 a point.

{{< lesson "fit" >}}
{
 "title": "How many contracts fit?",
 "control": "Stop distance",
 "min": 10,
 "max": 160,
 "step": 5,
 "value": 50,
 "limit": 300
}
{{< /lesson >}}

## How to catch it

- You're watching **dollars**, not price.
- You want to close at the **first red candle**.
- You can't leave the **screen**.
- You sized up because of how you **feel**, not because the stop was tighter.

## What to do instead

1. **Pick one dollar amount** you can lose without thinking about it tonight. Risk that every time.
2. **Do the math before you click.** Dollars divided by stop times $2, then round down.
3. **Grow slowly,** after a long run of following your rules. Not after one big win.

## Common mistakes

- **Same contracts on every trade.** A 20 point stop and a 60 point stop aren't the same risk.
- **Rounding up.** If it says 3.7, the answer is 3.
- **Sizing up to pass an evaluation faster.** It's the quickest way to fail one.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "You risk $300. Your stop is 30 points on MNQ. How many contracts?",
   "options": [
    "5",
    "10"
   ],
   "answer": 0,
   "why": "30 points is $60 a contract. $300 divided by $60 is 5."
  },
  {
   "ask": "Same $300, but the stop is now 60 points.",
   "options": [
    "Still 5",
    "2"
   ],
   "answer": 1,
   "why": "60 points is $120 a contract. Only 2 fit, with some left over. Leave it left over."
  },
  {
   "ask": "The stop is so wide that not even 1 contract fits. What now?",
   "options": [
    "Tighten the stop",
    "Skip the trade"
   ],
   "answer": 1,
   "why": "The chart said it's too expensive for you today."
  }
 ]
}
{{< /lesson >}}
