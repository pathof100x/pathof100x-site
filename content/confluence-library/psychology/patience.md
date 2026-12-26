---
title: "Patience"
short: ""
weight: 6
layout: "lesson"
question: "Are you waiting, or just watching?"
description: "Doing nothing until price does what you need it to."
---

## What it is

Most of trading is waiting. Your setup shows up when it wants to, not when you sit down.

Patience isn't being calm. It's knowing exactly what you're waiting for. If you don't know that, every candle looks like a trade.

## Try it yourself

{{< lesson "day" >}}
{
 "title": "Nothing's there yet. What do you do?",
 "label": "Sideways candles, a sweep of the low, then a move up",
 "base": 0,
 "start": 4,
 "ask": "The open is slow and price is going sideways. There's an old low sitting right below. You feel like you should be in something.",
 "candles": [
  [
   100,
   110,
   94,
   106
  ],
  [
   106,
   112,
   96,
   98
  ],
  [
   98,
   108,
   92,
   104
  ],
  [
   104,
   110,
   98,
   102
  ],
  [
   102,
   107,
   95,
   97
  ],
  [
   97,
   99,
   70,
   95
  ],
  [
   95,
   122,
   94,
   120
  ],
  [
   120,
   136,
   112,
   132
  ],
  [
   132,
   134,
   110,
   114
  ],
  [
   114,
   138,
   112,
   134
  ],
  [
   134,
   158,
   130,
   154
  ]
 ],
 "marks": [
  {
   "k": "line",
   "p": 92,
   "label": "old low",
   "s": "dot",
   "from": 2,
   "until": 0
  }
 ],
 "choices": [
  {
   "t": "Buy now, it looks ready",
   "size": 2,
   "entry": 102,
   "from": 5,
   "end": 6,
   "exit": 72,
   "go": "You're in early. Watch the low.",
   "marks": [
    {
     "k": "line",
     "p": 102,
     "label": "your buy",
     "s": "dash",
     "from": 4
    },
    {
     "k": "line",
     "p": 72,
     "label": "stop",
     "s": "dot",
     "from": 4
    }
   ],
   "say": "The sweep you should've waited for is the thing that stopped you out. Then it went up."
  },
  {
   "t": "Wait for the sweep, the shift and the gap",
   "size": 2,
   "entry": 112,
   "from": 9,
   "end": 11,
   "exit": 152,
   "good": true,
   "go": "Hands off. First the sweep.",
   "marks": [
    {
     "k": "zone",
     "a": 99,
     "b": 112,
     "at": 0,
     "from": 5,
     "s": "light",
     "label": "gap",
     "need": 8
    },
    {
     "k": "line",
     "p": 152,
     "label": "target",
     "s": "dot",
     "from": 7,
     "need": 8
    },
    {
     "k": "line",
     "p": 92,
     "label": "stop",
     "s": "dot",
     "from": 8,
     "need": 9
    }
   ],
   "say": "Low swept, highs broken, gap left behind, then price came back to it. You waited a few candles and took the same direction with a real reason."
  },
  {
   "t": "Sit out today",
   "size": 0,
   "good": true,
   "go": "No trade. Watch.",
   "say": "You missed a good one and lost nothing. If you weren't sure, this was the right call."
  }
 ]
}
{{< /lesson >}}

## Trade it or wait?

{{< lesson "quiz" >}}
{
 "title": "Trade it or wait?",
 "questions": [
  {
   "ask": "Price is in the middle of the range, between the highs and lows.",
   "options": [
    "Trade it",
    "Wait"
   ],
   "answer": 1,
   "why": "Nothing's been taken. There's no edge in the middle."
  },
  {
   "ask": "The low just got swept. No shift yet.",
   "options": [
    "Trade it",
    "Wait"
   ],
   "answer": 1,
   "why": "One piece out of three. It could keep dropping."
  },
  {
   "ask": "Low swept, structure shifted, price is back in the gap.",
   "options": [
    "Trade it",
    "Wait"
   ],
   "answer": 0,
   "why": "That's what you were waiting for. Now don't hesitate."
  }
 ]
}
{{< /lesson >}}

## What to do instead of clicking

1. **Write down what you need to see,** in order, before the open.
2. **Say which step you're on.** "Waiting for the sweep" keeps your hands busy.
3. **Use alerts.** Put one at the level and look away.
4. **Give yourself an end time.** If it hasn't shown up by then, you're done.

## Common mistakes

- **Getting in early to get a better price.** You're paying for that price with less information.
- **Being so patient you don't take it.** When it's all there, take it. Waiting forever is fear too.
- **Lowering the bar as time passes.** The setup you need at 11:00 is the same one you needed at 9:30.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "What makes waiting easier?",
   "options": [
    "Knowing exactly what you're waiting for",
    "Watching a faster chart"
   ],
   "answer": 0,
   "why": "A faster chart just gives you more candles to be tempted by."
  },
  {
   "ask": "It's the end of your window and nothing set up.",
   "options": [
    "Take the closest thing",
    "Close it for the day"
   ],
   "answer": 1,
   "why": "Close enough isn't a setup."
  },
  {
   "ask": "Everything you wanted lines up, but you hesitate. What helps?",
   "options": [
    "Smaller size",
    "Waiting for one more candle"
   ],
   "answer": 0,
   "why": "Hesitating usually means the size feels too big. One more candle usually means a worse price."
  }
 ]
}
{{< /lesson >}}
