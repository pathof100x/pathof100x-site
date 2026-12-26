---
title: "Chasing the Move"
short: ""
weight: 2
layout: "lesson"
question: "Do you want the trade, or are you scared to miss it?"
description: "Buying because price already moved, not because it reached your entry."
---

## What it is

Price takes off without you. Candle after candle. You can feel the money you're not making, so you jump in near the top.

That's FOMO, the fear of missing out. You had the right idea and paid the worst price for it.

## Try it yourself

{{< lesson "day" >}}
{
 "title": "It ran without you. What do you do?",
 "label": "A fast move up that leaves a gap, then more candles after your choice",
 "base": 0,
 "start": 6,
 "ask": "You were watching for a long, and price just flew. You're not in. It left a gap behind on the way up.",
 "candles": [
  [
   60,
   66,
   54,
   62
  ],
  [
   62,
   65,
   52,
   56
  ],
  [
   56,
   60,
   44,
   58
  ],
  [
   58,
   84,
   57,
   82
  ],
  [
   82,
   108,
   78,
   104
  ],
  [
   104,
   126,
   100,
   122
  ],
  [
   122,
   128,
   108,
   112
  ],
  [
   112,
   116,
   92,
   95
  ],
  [
   95,
   98,
   74,
   79
  ],
  [
   79,
   100,
   77,
   97
  ],
  [
   97,
   120,
   94,
   117
  ],
  [
   117,
   142,
   113,
   138
  ],
  [
   138,
   150,
   132,
   146
  ]
 ],
 "marks": [
  {
   "k": "zone",
   "a": 60,
   "b": 78,
   "from": 3,
   "s": "light",
   "label": "gap"
  }
 ],
 "choices": [
  {
   "t": "Buy now before it runs more",
   "size": 2,
   "entry": 122,
   "from": 7,
   "end": 9,
   "exit": 82,
   "go": "You're in at the top. Watch.",
   "marks": [
    {
     "k": "line",
     "p": 122,
     "label": "your buy",
     "s": "dash",
     "from": 6
    },
    {
     "k": "line",
     "p": 82,
     "label": "stop",
     "s": "dot",
     "from": 6
    }
   ],
   "say": "You got stopped out on the pullback, right before it went where you thought it would. Right idea, wrong price."
  },
  {
   "t": "Wait for it to come back to the gap",
   "size": 2,
   "entry": 78,
   "from": 9,
   "end": 12,
   "exit": 138,
   "good": true,
   "go": "Order's at the top of the gap. Now you wait.",
   "marks": [
    {
     "k": "line",
     "p": 138,
     "label": "target",
     "s": "dot",
     "from": 6
    },
    {
     "k": "line",
     "p": 78,
     "label": "entry",
     "s": "dash",
     "from": 8
    },
    {
     "k": "line",
     "p": 54,
     "label": "stop",
     "s": "dot",
     "from": 8
    }
   ],
   "say": "Same idea, same direction. You let price come to you, risked 24 points and made 60."
  },
  {
   "t": "Let it go",
   "size": 0,
   "good": true,
   "go": "No trade. Watch what it does.",
   "say": "Nothing made, nothing lost. Missing a move costs you zero. There's another one tomorrow."
  }
 ]
}
{{< /lesson >}}

Sometimes it won't come back. Then you don't have a trade, and that's fine.

## Why late is expensive

Your stop and your target don't move just because you're late. Slide the entry up and see what happens to the trade.

{{< lesson "rr" >}}
{
 "title": "The later you buy, the worse it gets",
 "control": "Where you buy",
 "move": "entry",
 "min": 78,
 "max": 126,
 "value": 78,
 "entry": 78,
 "stop": 54,
 "target": 138
}
{{< /lesson >}}

## How to catch it

- You're buying a **big candle** while it's still moving.
- You have no idea where your **stop** goes.
- The words in your head are **"it's leaving without me."**
- You wouldn't have taken this entry **ten minutes ago**.

## What to do instead

1. **Mark your entry before the move.** If price skips it, you missed it. That's allowed.
2. **Set an alert at the level** and stop staring at the candle.
3. **Check the math.** If the reward isn't at least twice the risk from here, it's too late.

## Common mistakes

- **Dropping to a faster chart to find a reason.** If you look hard enough, you'll always find one.
- **Using a tiny stop to make it fit.** It gets hit by normal noise.
- **Chasing the next one because you missed this one.** Now it's two bad decisions.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Price ran 80 points from your level without filling you. What's your loss?",
   "options": [
    "80 points",
    "Nothing"
   ],
   "answer": 1,
   "why": "You can't lose money on a trade you never took."
  },
  {
   "ask": "From here you'd risk 50 points to make 20. Good trade?",
   "options": [
    "Yes, it's going up",
    "No, the math is bad"
   ],
   "answer": 1,
   "why": "You'd have to win more than 7 out of 10 just to break even."
  },
  {
   "ask": "Price pulls back into your gap an hour later. Is that chasing?",
   "options": [
    "No, it came to your entry",
    "Yes, you're late"
   ],
   "answer": 0,
   "why": "You're buying at your level. That's the plan working."
  }
 ]
}
{{< /lesson >}}
