---
title: "New Day Opening Gap"
short: "NDOG"
weight: 8
layout: "lesson"
question: "Where did today open?"
description: "The gap between the 5 PM close and the 6 PM reopen. A smaller daily magnet and reaction level."
---

## What it is

From Monday to Thursday, futures stop for **one hour**, from 5 to 6 PM New York time. When they reopen, the price can be a little different.

That small space is the new day opening gap. Think of it as the little brother of the [weekly one](../new-week-opening-gap/).

{{< lesson "steps" >}}
{
 "title": "Across the daily break",
 "label": "A gap between the 5 PM close and the 6 PM open",
 "candles": [
  [
   52,
   56,
   48,
   54
  ],
  [
   54,
   56,
   46,
   48
  ],
  [
   48,
   52,
   44,
   50
  ],
  [
   60,
   64,
   58,
   62
  ],
  [
   62,
   63,
   54,
   56
  ],
  [
   56,
   58,
   52,
   55
  ],
  [
   55,
   66,
   54,
   64
  ],
  [
   64,
   70,
   60,
   68
  ]
 ],
 "steps": [
  {
   "n": 3,
   "t": "The 5 PM close is at 50."
  },
  {
   "n": 4,
   "t": "The 6 PM open is at 60. Price jumped from 50 to 60 while the market was closed, so there is a 10-point gap."
  },
  {
   "n": 4,
   "t": "Mark the gap and its middle, at 55."
  },
  {
   "n": 6,
   "t": "Price comes back into the gap and reaches the middle."
  },
  {
   "n": 8,
   "t": "It reacts there and moves away."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 50,
   "at": 0,
   "s": "dot",
   "from": 2,
   "until": 1,
   "label": "close"
  },
  {
   "k": "line",
   "p": 60,
   "at": 1,
   "s": "dot",
   "from": 3,
   "until": 1,
   "label": "open"
  },
  {
   "k": "zone",
   "a": 50,
   "b": 60,
   "at": 1,
   "s": "hot",
   "from": 2,
   "until": 1
  },
  {
   "k": "zone",
   "a": 50,
   "b": 60,
   "at": 2,
   "s": "hot",
   "from": 2,
   "until": 99,
   "label": "NDOG"
  },
  {
   "k": "line",
   "p": 55,
   "at": 2,
   "s": "dash",
   "from": 2,
   "until": 99,
   "label": "50%"
  }
 ],
 "slots": 9
}
{{< /lesson >}}

## Move the open

{{< lesson "tryit" >}}
{
 "title": "Move the 6 PM open",
 "kind": "open",
 "control": "The 6 PM opening price",
 "min": 48,
 "max": 72,
 "value": 56,
 "label": "5 PM close and an adjustable 6 PM open",
 "short": "NDOG"
}
{{< /lesson >}}

## Daily or weekly?

| | NDOG | NWOG |
|---|---|---|
| Forms | Most weekdays | Once a week |
| Time closed | 1 hour | A full weekend |
| Usual size | Small | Larger |
| Best use | Today | All week |
## How to use it

Mark it each evening with its 50% line. During the New York session, check whether it lines up with something else, like a fair value gap or an order block. When two levels sit in the same spot, that spot matters more.
## Common mistakes

- **Marking tiny ones.** If the gap is only a tick or two, ignore it.
- **Leaving dozens on the chart.** Keep the last few days.
- **Trading it alone.** It supports a setup. It is not one.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "What times make the NDOG?",
   "options": [
    "The 9:30 open and the 4 PM close",
    "The 5 PM close and the 6 PM open"
   ],
   "answer": 1,
   "why": "It forms across the one-hour daily break."
  },
  {
   "ask": "An NDOG lines up with a fair value gap. What does that mean?",
   "options": [
    "The level matters more",
    "They cancel each other out"
   ],
   "answer": 0,
   "why": "Two reasons in the same place are better than one."
  }
 ]
}
{{< /lesson >}}

