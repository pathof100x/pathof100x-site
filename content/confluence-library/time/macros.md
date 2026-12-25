---
title: "Macros"
short: ""
weight: 4
layout: "lesson"
question: "Why does price jump near :50?"
description: "Short windows, like 9:50–10:10 and 10:50–11:10, where algorithms often run price to a nearby high or low."
---

## What they are

Macros are short, 20-minute windows around the top of the hour. Price often makes a quick run in them to grab nearby liquidity or fill a gap.

The idea is that automated orders bunch up at these times. Nobody outside can prove exactly why, but it shows up often enough to be worth knowing.

{{< lesson "tryit" >}}
{
 "title": "Find the macros",
 "kind": "clock",
 "control": "Time of the morning",
 "min": 570,
 "max": 690,
 "value": 575,
 "step": 5,
 "windows": [
  {
   "short": "9:50 to 10:10",
   "a": 590,
   "b": 610,
   "say": "In a macro. This one often brings a fake move or a reversal after the open."
  },
  {
   "short": "10:50 to 11:10",
   "a": 650,
   "b": 670,
   "say": "In a macro. It often finishes the morning move or takes the last nearby level."
  }
 ],
 "hours": [
  570,
  600,
  630,
  660,
  690
 ],
 "outside": "Between macros.",
 "label": "A morning clock with two macro windows"
}
{{< /lesson >}}

## Watch two of them work

{{< lesson "steps" >}}
{
 "title": "Two macros, two runs",
 "label": "Price takes a high in one window and a low in the next",
 "candles": [
  [
   50,
   54,
   48,
   52
  ],
  [
   52,
   56,
   50,
   54
  ],
  [
   54,
   55,
   46,
   48
  ],
  [
   48,
   52,
   46,
   50
  ],
  [
   50,
   58,
   49,
   57
  ],
  [
   57,
   60,
   55,
   56
  ],
  [
   56,
   58,
   50,
   52
  ],
  [
   52,
   54,
   46,
   48
  ],
  [
   48,
   50,
   42,
   44
  ],
  [
   44,
   48,
   40,
   46
  ],
  [
   46,
   50,
   44,
   48
  ],
  [
   48,
   49,
   40,
   42
  ],
  [
   42,
   46,
   38,
   44
  ],
  [
   44,
   46,
   36,
   40
  ],
  [
   40,
   44,
   38,
   42
  ],
  [
   42,
   44,
   38,
   40
  ],
  [
   40,
   41,
   32,
   34
  ],
  [
   34,
   36,
   30,
   32
  ],
  [
   32,
   40,
   31,
   38
  ],
  [
   38,
   46,
   37,
   44
  ],
  [
   44,
   48,
   42,
   46
  ]
 ],
 "steps": [
  {
   "n": 4,
   "t": "After the open, price leaves a high at 56."
  },
  {
   "n": 8,
   "t": "9:50 to 10:10. Price runs above that high, then turns."
  },
  {
   "n": 16,
   "t": "It drifts lower and leaves a low at 36."
  },
  {
   "n": 20,
   "t": "10:50 to 11:10. Price drops below that low, then bounces."
  },
  {
   "n": 21,
   "t": "Both runs went for the closest liquidity."
  }
 ],
 "marks": [
  {
   "k": "band",
   "a": 4,
   "b": 7,
   "at": 1,
   "text": "9:50"
  },
  {
   "k": "band",
   "a": 16,
   "b": 19,
   "at": 3,
   "text": "10:50"
  },
  {
   "k": "line",
   "p": 56,
   "at": 0,
   "s": "dot",
   "from": 1,
   "until": 1,
   "label": "high"
  },
  {
   "k": "ring",
   "i": 5,
   "p": 58,
   "at": 1,
   "until": 1
  },
  {
   "k": "line",
   "p": 36,
   "at": 2,
   "s": "dot",
   "from": 13,
   "until": 3,
   "label": "low"
  },
  {
   "k": "ring",
   "i": 17,
   "p": 33,
   "at": 3,
   "until": 3
  }
 ],
 "ticks": [
  [
   0,
   "9:30"
  ],
  [
   6,
   "10:00"
  ],
  [
   12,
   "10:30"
  ],
  [
   18,
   "11:00"
  ]
 ]
}
{{< /lesson >}}

## How I use them

Mark the nearest untouched highs and lows at 9:45. When the macro starts, watch which one price goes for. If it **sweeps** the level and turns, that can start a setup. If I am already in a trade, I expect it to get fast.
## Common mistakes

- **Entering at 9:50 because it is 9:50.** Time is a reason to pay attention, not a reason to click.
- **Trading the first spike.** It is often the trap.
- **Forgetting your stop.** Things move quickly here.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "What does price often do in a macro?",
   "options": [
    "Go to a nearby high or low",
    "Stop moving",
    "Always go up"
   ],
   "answer": 0,
   "why": "It tends to run to close liquidity."
  },
  {
   "ask": "It is 9:52 and price just swept the high of the morning. What next?",
   "options": [
    "Short right away",
    "Wait for confirmation"
   ],
   "answer": 1,
   "why": "The sweep comes first, then at least two more confluences."
  }
 ]
}
{{< /lesson >}}

