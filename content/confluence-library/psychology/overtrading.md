---
title: "Overtrading"
short: ""
weight: 4
layout: "lesson"
question: "Is this a setup, or are you just not done?"
description: "Taking trades after your day is already finished."
---

## What it is

You hit your goal early. You should be done, but you feel good and the chart is right there. So you take one more.

It happens on green days as much as red ones. You're not looking for a setup anymore. You just don't want it to be over.

## Try it yourself

{{< lesson "day" >}}
{
 "title": "You're up $400. What do you do?",
 "label": "A finished winning trade, then choppy candles after your choice",
 "base": 400,
 "start": 5,
 "ask": "Your trade hit its target and your goal for the day is done. Price is going sideways and you've got time.",
 "candles": [
  [
   60,
   66,
   56,
   64
  ],
  [
   64,
   80,
   62,
   78
  ],
  [
   78,
   98,
   76,
   96
  ],
  [
   96,
   114,
   94,
   112
  ],
  [
   112,
   118,
   102,
   106
  ],
  [
   106,
   114,
   98,
   110
  ],
  [
   110,
   116,
   100,
   103
  ],
  [
   103,
   112,
   94,
   108
  ],
  [
   108,
   111,
   90,
   93
  ],
  [
   93,
   98,
   78,
   82
  ],
  [
   82,
   94,
   78,
   90
  ]
 ],
 "marks": [
  {
   "k": "line",
   "p": 112,
   "label": "target hit",
   "s": "dot",
   "from": 3,
   "until": 0
  }
 ],
 "choices": [
  {
   "t": "One more with 2 contracts",
   "size": 2,
   "entry": 106,
   "from": 6,
   "end": 10,
   "exit": 81,
   "go": "Back in. No setup, just a feeling.",
   "marks": [
    {
     "k": "line",
     "p": 106,
     "label": "your buy",
     "s": "dash",
     "from": 5
    },
    {
     "k": "line",
     "p": 81,
     "label": "stop",
     "s": "dot",
     "from": 5
    }
   ],
   "say": "It chopped around, then stopped you out. You gave back a quarter of a good day for nothing."
  },
  {
   "t": "Go bigger, it's house money",
   "size": 8,
   "entry": 106,
   "from": 6,
   "end": 10,
   "exit": 81,
   "go": "8 contracts. Watch the number.",
   "marks": [
    {
     "k": "line",
     "p": 106,
     "label": "your buy",
     "s": "dash",
     "from": 5
    },
    {
     "k": "line",
     "p": 81,
     "label": "stop",
     "s": "dot",
     "from": 5
    }
   ],
   "say": "One bored trade erased the whole day. It was never house money. It was yours."
  },
  {
   "t": "Close it. Day's done",
   "size": 0,
   "good": true,
   "go": "You're done. Watch what you skipped.",
   "say": "You kept all $400. The chop after your trade had nothing for you."
  }
 ]
}
{{< /lesson >}}

## Setup or boredom?

{{< lesson "quiz" >}}
{
 "title": "What's really behind the click?",
 "questions": [
  {
   "ask": "London low gets swept, structure shifts, and there's a clean gap.",
   "options": [
    "Setup",
    "Boredom"
   ],
   "answer": 0,
   "why": "You can name every piece of it."
  },
  {
   "ask": "You've been staring for an hour, and this candle looks strong.",
   "options": [
    "Setup",
    "Boredom"
   ],
   "answer": 1,
   "why": "A strong candle isn't a setup. An hour of waiting made it look like one."
  },
  {
   "ask": "You won the last two, and you feel like you can't miss today.",
   "options": [
    "Setup",
    "Boredom"
   ],
   "answer": 1,
   "why": "That's confidence, not a chart. The next trade doesn't know about the last two."
  },
  {
   "ask": "Your friend just posted a long.",
   "options": [
    "Setup",
    "Boredom"
   ],
   "answer": 1,
   "why": "It might be his setup. It isn't yours."
  }
 ]
}
{{< /lesson >}}

## How to catch it

- You're on your **third trade** and it's worse than the first.
- You keep **changing timeframes** until something shows up.
- You already hit your **goal** or your **limit**.
- You feel like you **should** be in something.

## What to do instead

1. **Set a max number of trades** before the open. When they're used, you're done.
2. **Decide what ends the day,** a goal, a limit or a time. Whichever comes first.
3. **Close the platform,** not just the position. If the chart's open, you'll trade it.

## Common mistakes

- **Calling it house money.** Once it's in your account, it's your money.
- **Thinking more trades means more profit.** You have a few good setups in a day at most. The rest is noise.
- **Only counting the P&L.** A green overtrading day still trained a bad habit.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "You hit your goal at 9:50. The best thing you can do?",
   "options": [
    "Press while you're hot",
    "Walk away"
   ],
   "answer": 1,
   "why": "You did the job. Leaving is part of it."
  },
  {
   "ask": "Your limit is 3 trades. You've taken 3, all small losses. A 4th looks good.",
   "options": [
    "Take it",
    "Skip it"
   ],
   "answer": 1,
   "why": "The limit is for exactly this moment."
  },
  {
   "ask": "A day with zero trades is...",
   "options": [
    "A waste",
    "Fine if nothing set up"
   ],
   "answer": 1,
   "why": "Not trading is a decision too."
  }
 ]
}
{{< /lesson >}}
