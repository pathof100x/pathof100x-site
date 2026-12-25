---
title: "Silver Bullet"
short: ""
weight: 3
layout: "lesson"
question: "When does the setup usually show up?"
description: "Three one-hour windows (3–4 AM, 10–11 AM, 2–3 PM New York) where an FVG entry often forms."
---

## What it is

The Silver Bullet is a simple model: one hour, one idea. Inside the window, price takes liquidity, moves away hard, and leaves a **fair value gap** to enter on.

{{< lesson "tryit" >}}
{
 "title": "Find the window",
 "kind": "clock",
 "control": "Time of day",
 "min": 0,
 "max": 1430,
 "value": 540,
 "step": 10,
 "windows": [
  {
   "short": "3 AM",
   "a": 180,
   "b": 240,
   "say": "London window, 3 to 4 AM."
  },
  {
   "short": "10 AM",
   "a": 600,
   "b": 660,
   "say": "New York AM window, 10 to 11 AM. This is the one most Nasdaq traders watch."
  },
  {
   "short": "2 PM",
   "a": 840,
   "b": 900,
   "say": "New York PM window, 2 to 3 PM."
  }
 ],
 "hours": [
  0,
  360,
  720,
  1080,
  1430
 ],
 "outside": "Outside the windows.",
 "label": "A 24-hour clock with three Silver Bullet windows"
}
{{< /lesson >}}

## Step by step

{{< lesson "steps" >}}
{
 "title": "A 10 AM Silver Bullet",
 "label": "A sweep, a gap and an entry between 10 and 11 AM",
 "candles": [
  [
   60,
   62,
   56,
   58
  ],
  [
   58,
   60,
   52,
   54
  ],
  [
   54,
   58,
   50,
   56
  ],
  [
   56,
   57,
   48,
   50
  ],
  [
   50,
   54,
   46,
   52
  ],
  [
   52,
   53,
   44,
   46
  ],
  [
   46,
   48,
   38,
   45
  ],
  [
   45,
   47,
   40,
   41
  ],
  [
   41,
   52,
   40,
   50
  ],
  [
   50,
   64,
   49,
   62
  ],
  [
   62,
   68,
   58,
   66
  ],
  [
   66,
   68,
   56,
   60
  ],
  [
   60,
   62,
   55,
   58
  ],
  [
   58,
   70,
   57,
   68
  ],
  [
   68,
   76,
   66,
   74
  ],
  [
   74,
   78,
   70,
   72
  ],
  [
   72,
   82,
   70,
   80
  ],
  [
   80,
   82,
   74,
   78
  ],
  [
   78,
   80,
   75,
   77
  ],
  [
   77,
   79,
   74,
   76
  ]
 ],
 "steps": [
  {
   "n": 6,
   "t": "Before 10:00. Price drifts down after the open and leaves a low at 44."
  },
  {
   "n": 7,
   "t": "The window opens. The first candle sweeps that low and closes back above it."
  },
  {
   "n": 11,
   "t": "Price turns and moves up hard, leaving a fair value gap from 52 to 58."
  },
  {
   "n": 13,
   "t": "It comes back into the gap. The entry is 57, and the stop goes under the sweep at 37."
  },
  {
   "n": 20,
   "t": "Price moves away, all inside the hour."
  }
 ],
 "marks": [
  {
   "k": "band",
   "a": 6,
   "b": 17,
   "at": 1,
   "text": "10 to 11 AM"
  },
  {
   "k": "line",
   "p": 44,
   "at": 0,
   "s": "dot",
   "from": 5,
   "until": 1,
   "label": "low"
  },
  {
   "k": "tag",
   "i": 6,
   "text": "sweep",
   "at": 1,
   "pos": "below",
   "until": 2
  },
  {
   "k": "zone",
   "a": 52,
   "b": 58,
   "at": 2,
   "s": "hot",
   "from": 8,
   "until": 2,
   "label": "FVG"
  },
  {
   "k": "zone",
   "a": 52,
   "b": 58,
   "at": 3,
   "s": "hot",
   "from": 8,
   "until": 99
  },
  {
   "k": "line",
   "p": 57,
   "at": 3,
   "s": "dash",
   "from": 8,
   "until": 99,
   "label": "entry"
  },
  {
   "k": "line",
   "p": 37,
   "at": 3,
   "s": "dash",
   "from": 6,
   "until": 99,
   "label": "stop"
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
 ],
 "lo": 32,
 "hi": 88
}
{{< /lesson >}}

## The rules

1. Know your **draw on liquidity** before the window opens.
2. Wait for a sweep and a strong move toward that draw.
3. Enter on the gap that move leaves.
4. No setup by the end of the hour? **You are done.** The window closed.
## Common mistakes

- **Forcing one every day.** Some hours give you nothing.
- **Taking the first gap you see.** It should point toward your draw.
- **Trading a gap from before the window.** The model wants one that forms inside it.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Which of these is a Silver Bullet window?",
   "options": [
    "9 to 10 AM",
    "10 to 11 AM",
    "12 to 1 PM"
   ],
   "answer": 1,
   "why": "The three are 3 to 4 AM, 10 to 11 AM and 2 to 3 PM, New York time."
  },
  {
   "ask": "It is 10:58 and nothing has set up. What do you do?",
   "options": [
    "Take the closest gap",
    "Let it go"
   ],
   "answer": 1,
   "why": "No setup, no trade."
  }
 ]
}
{{< /lesson >}}

