---
title: "Displacement"
short: ""
weight: 1
layout: "lesson"
question: "How do you spot real intent?"
description: "Big, fast candles that move price hard in one direction, usually leaving fair value gaps behind."
---

## What it is

Most candles are small talk. Displacement is when someone raises their voice.

Price has been quiet, then one or more large candles move it hard in one direction. That tells you a side has taken control.

{{< lesson "steps" >}}
{
 "title": "Quiet, then loud",
 "label": "Small candles followed by strong displacement",
 "candles": [
  [
   42,
   45,
   40,
   44
  ],
  [
   44,
   46,
   41,
   42
  ],
  [
   42,
   45,
   40,
   44
  ],
  [
   44,
   46,
   42,
   43
  ],
  [
   43,
   62,
   42,
   60
  ],
  [
   60,
   80,
   59,
   78
  ],
  [
   78,
   86,
   72,
   84
  ]
 ],
 "steps": [
  {
   "n": 4,
   "t": "Small candles, overlapping. Nobody is in charge."
  },
  {
   "n": 5,
   "t": "Then one candle covers more ground than all of them together."
  },
  {
   "n": 6,
   "t": "The next one follows through and closes near its high."
  },
  {
   "n": 7,
   "t": "Look at what it left behind: two fair value gaps. That is displacement."
  }
 ],
 "marks": [
  {
   "k": "band",
   "a": 0,
   "b": 3,
   "at": 0,
   "text": "quiet"
  },
  {
   "k": "tag",
   "i": 5,
   "text": "displacement",
   "at": 2,
   "pos": "above",
   "until": 2
  },
  {
   "k": "zone",
   "a": 46,
   "b": 59,
   "at": 3,
   "s": "hot",
   "from": 3,
   "until": 99,
   "label": "FVG"
  },
  {
   "k": "zone",
   "a": 62,
   "b": 72,
   "at": 3,
   "s": "hot",
   "from": 4,
   "until": 99,
   "label": "FVG"
  }
 ]
}
{{< /lesson >}}

## How to tell it is real

- The candles are clearly **bigger** than the ones before.
- They close near their **end**, without a long wick against the move.
- They leave a **fair value gap**.
- They usually **break structure**.

{{< lesson "tryit" >}}
{
 "title": "Turn up the candle",
 "kind": "push",
 "control": "Size of the candle",
 "min": 3,
 "max": 38,
 "value": 5
}
{{< /lesson >}}

## Why it matters

A sweep tells you stops were taken. Displacement tells you someone **did something about it**. If price sweeps a low and then drifts sideways, wait. If it sweeps and shoots away, now you have something to work with.

It also gives you the gap to enter on when price comes back.
## Common mistakes

- **Chasing the big candle.** The entry is on the return, not at the end of the move.
- **Counting a long wick.** If most of the candle got pushed back, it is not strong.
- **Reading news spikes as intent.** A huge candle on a news release can reverse just as fast.

## Test yourself

{{< lesson "tap" >}}
{
 "title": "Tap the first displacement candle",
 "label": "Seven candles, quiet then strong",
 "candles": [
  [
   42,
   45,
   40,
   44
  ],
  [
   44,
   46,
   41,
   42
  ],
  [
   42,
   45,
   40,
   44
  ],
  [
   44,
   46,
   42,
   43
  ],
  [
   43,
   62,
   42,
   60
  ],
  [
   60,
   80,
   59,
   78
  ],
  [
   78,
   86,
   72,
   84
  ]
 ],
 "answer": 4,
 "right": "Yes. It is far bigger than the four candles before it.",
 "wrong": "Not that one. Find the first candle that stands out from the quiet ones.",
 "marks": []
}
{{< /lesson >}}


{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Which one shows displacement?",
   "options": [
    "Five small overlapping candles",
    "A large candle that leaves a gap",
    "A candle with a long wick on both sides"
   ],
   "answer": 1,
   "why": "Size, a strong close and a gap are what you want."
  },
  {
   "ask": "Price sweeps a low and then goes sideways. What is missing?",
   "options": [
    "Displacement",
    "A higher timeframe",
    "Nothing"
   ],
   "answer": 0,
   "why": "No side has shown intent yet."
  }
 ]
}
{{< /lesson >}}

