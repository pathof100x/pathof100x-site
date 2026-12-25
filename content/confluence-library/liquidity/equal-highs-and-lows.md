---
title: "Equal Highs and Lows"
short: "EQH / EQL"
weight: 5
layout: "lesson"
question: "Why do equal highs matter?"
description: "Two or more highs (or lows) at the same price. Obvious stops that price likes to raid."
---

## What it is

When price stops at the same level twice, everyone notices. Some call it a double top or resistance, and they go short with a stop just above it.

So equal highs do not just mark a level. They **stack stops** on top of each other. The same goes for equal lows, with sell stops below.

{{< lesson "steps" >}}
{
 "title": "Why equal highs get raided",
 "label": "Two equal highs, then a run above them",
 "candles": [
  [
   40,
   46,
   36,
   44
  ],
  [
   44,
   60,
   42,
   58
  ],
  [
   58,
   78,
   56,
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
   50,
   52
  ],
  [
   52,
   62,
   50,
   60
  ],
  [
   60,
   78,
   58,
   72
  ],
  [
   72,
   74,
   58,
   60
  ],
  [
   60,
   62,
   50,
   54
  ],
  [
   54,
   64,
   52,
   62
  ],
  [
   62,
   76,
   60,
   74
  ],
  [
   74,
   85,
   66,
   68
  ],
  [
   68,
   69,
   50,
   52
  ]
 ],
 "steps": [
  {
   "n": 4,
   "t": "Price turns down from 78."
  },
  {
   "n": 8,
   "t": "It comes back and turns at 78 again. Now it looks like strong resistance."
  },
  {
   "n": 10,
   "t": "Traders go short here, and their stops pile up just above 78."
  },
  {
   "n": 12,
   "t": "Price runs through to 85, takes all of them, then closes back below."
  },
  {
   "n": 13,
   "t": "With the stops gone, price is free to fall."
  }
 ],
 "marks": [
  {
   "k": "tag",
   "i": 2,
   "text": "1",
   "at": 0,
   "pos": "above",
   "until": 99
  },
  {
   "k": "tag",
   "i": 6,
   "text": "2",
   "at": 1,
   "pos": "above",
   "until": 99
  },
  {
   "k": "line",
   "p": 78,
   "at": 1,
   "s": "dash",
   "from": 2,
   "until": 99,
   "label": "EQH"
  },
  {
   "k": "ring",
   "i": 11,
   "p": 82,
   "at": 3,
   "until": 99
  },
  {
   "k": "tag",
   "i": 11,
   "text": "raid",
   "at": 3,
   "pos": "above",
   "until": 99
  }
 ]
}
{{< /lesson >}}

## How equal is equal?

They do not need to match to the exact tick. If they line up at a glance, other traders see it too.

{{< lesson "tryit" >}}
{
 "title": "Line up the two highs",
 "kind": "equal",
 "control": "Height of the second high",
 "min": 70,
 "max": 86,
 "value": 73
}
{{< /lesson >}}

## How to use them

- **As a magnet.** Clean equal highs above price are a strong target for a long.
- **As a warning.** Do not short right below equal highs. Let them get taken first.
## Common mistakes

- **Trusting it as resistance.** A level that looks too perfect is often the next target.
- **Being too strict.** A tick or two apart still counts.
- **Forgetting the lows.** Equal lows work the same way, upside down.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Two highs sit at 21,500 and 21,500.50. Are they equal?",
   "options": [
    "Yes, close enough",
    "No, they must match exactly"
   ],
   "answer": 0,
   "why": "Half a point apart on the Nasdaq looks like the same level to everyone."
  },
  {
   "ask": "Price is just under clean equal highs. What is the safer thought?",
   "options": [
    "Short it, it is strong resistance",
    "It may run those highs first"
   ],
   "answer": 1,
   "why": "Stops are stacked above, and that attracts price."
  }
 ]
}
{{< /lesson >}}

