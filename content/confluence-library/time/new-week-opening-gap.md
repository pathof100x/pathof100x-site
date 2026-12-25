---
title: "New Week Opening Gap"
short: "NWOG"
weight: 7
layout: "lesson"
question: "Where did the week open?"
description: "The gap between Friday's 5 PM close and Sunday's 6 PM open. Price often reacts to it all week."
---

## What it is

Futures close on **Friday at 5 PM** and open again on **Sunday at 6 PM**, New York time. The world does not stop for the weekend, so Sunday often opens at a different price.

The space between those two prices is the new week opening gap.

{{< lesson "steps" >}}
{
 "title": "From Friday to Sunday",
 "label": "A gap between the Friday close and the Sunday open",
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
   "t": "Friday's close is at 50."
  },
  {
   "n": 4,
   "t": "Sunday's open is at 60. Price jumped from 50 to 60 while the market was closed, so there is a 10-point gap."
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
   "label": "NWOG"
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

## Up, down or none

{{< lesson "tryit" >}}
{
 "title": "Move the Sunday open",
 "kind": "open",
 "control": "Sunday's opening price",
 "min": 48,
 "max": 72,
 "value": 68,
 "label": "Friday close and an adjustable Sunday open",
 "short": "NWOG"
}
{{< /lesson >}}

## How to use it

- **Mark it on Sunday night**, with the top, the bottom and the 50% line.
- **Leave it on all week.** Price often comes back to it days later.
- **Use it as a target or a reaction level**, next to your other confluences.
- **Keep a few old ones.** Recent weeks can still matter.
## Common mistakes

- **Expecting it to fill right away.** It might take days, or never happen.
- **Trading it alone.** It is a level, not a setup.
- **Using the wrong times.** Friday 5 PM and Sunday 6 PM, New York time.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Friday closes at 21,500. Sunday opens at 21,540. Where is the NWOG?",
   "options": [
    "21,500 to 21,540",
    "Only at 21,520",
    "There is none"
   ],
   "answer": 0,
   "why": "It is the whole space between the close and the open."
  },
  {
   "ask": "Does the gap have to fill on Sunday night?",
   "options": [
    "Yes",
    "No"
   ],
   "answer": 1,
   "why": "Price may come back to it any day of the week, or not at all."
  }
 ]
}
{{< /lesson >}}

