---
title: "Order Block"
short: "OB"
weight: 1
layout: "lesson"
question: "Which candle started the move?"
description: "The last opposite-color candle before a strong move that breaks structure. Price often returns to it."
---

## What it is

Before a strong push up, there is usually one last down candle. That candle is the order block. The idea is that big buyers were filling orders there, and some may still be waiting at that price.

- **Bullish order block:** the last **down** candle before a strong move up.
- **Bearish order block:** the last **up** candle before a strong move down.

{{< lesson "steps" >}}
{
 "title": "Find the order block",
 "label": "A bullish order block forming",
 "candles": [
  [
   70,
   84,
   68,
   72
  ],
  [
   72,
   73,
   58,
   60
  ],
  [
   60,
   61,
   38,
   42
  ],
  [
   42,
   56,
   41,
   54
  ],
  [
   54,
   55,
   45,
   46
  ],
  [
   46,
   47,
   34,
   40
  ],
  [
   40,
   60,
   39,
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
   69,
   56,
   57
  ],
  [
   57,
   58,
   45,
   49
  ],
  [
   49,
   64,
   48,
   63
  ]
 ],
 "steps": [
  {
   "n": 4,
   "t": "Price drops to a low at 38, then bounces to a high at 56."
  },
  {
   "n": 6,
   "t": "It drops again and sweeps the low. This down candle is the last one before the turn."
  },
  {
   "n": 7,
   "t": "A strong candle closes above 56. Structure is broken, so the block is confirmed."
  },
  {
   "n": 7,
   "t": "Mark that last down candle from its high to its low. That is your order block."
  },
  {
   "n": 10,
   "t": "Price comes back down into the block."
  },
  {
   "n": 11,
   "t": "Buyers step in and it pushes away."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 56,
   "at": 0,
   "s": "dot",
   "from": 3,
   "until": 2,
   "label": "high"
  },
  {
   "k": "ring",
   "i": 5,
   "p": 40,
   "at": 1,
   "until": 2
  },
  {
   "k": "tag",
   "i": 5,
   "text": "last down candle",
   "at": 1,
   "pos": "below",
   "until": 2
  },
  {
   "k": "zone",
   "a": 34,
   "b": 47,
   "at": 3,
   "s": "hot",
   "from": 5,
   "until": 99,
   "label": "OB"
  }
 ]
}
{{< /lesson >}}

## What makes a good one

- It came right after a **liquidity sweep**.
- The move away was **strong** and broke structure.
- That move left a **fair value gap** behind.
- Price has **not been back** to it yet.

Without a strong move away, it is just another candle.
## The bearish version

{{< lesson "steps" >}}
{
 "title": "Bearish order block",
 "label": "A bearish order block",
 "candles": [
  [
   50,
   52,
   36,
   48
  ],
  [
   48,
   62,
   47,
   60
  ],
  [
   60,
   82,
   59,
   78
  ],
  [
   78,
   79,
   64,
   66
  ],
  [
   66,
   75,
   65,
   74
  ],
  [
   74,
   86,
   73,
   80
  ],
  [
   80,
   81,
   60,
   62
  ],
  [
   62,
   63,
   50,
   52
  ],
  [
   52,
   64,
   51,
   63
  ],
  [
   63,
   75,
   62,
   71
  ],
  [
   71,
   72,
   56,
   57
  ]
 ],
 "steps": [
  {
   "n": 6,
   "t": "A high gets swept. This up candle is the last one before the turn."
  },
  {
   "n": 7,
   "t": "Price closes below the last low, so the block is confirmed."
  },
  {
   "n": 11,
   "t": "Price comes back up into the block and gets rejected."
  }
 ],
 "marks": [
  {
   "k": "ring",
   "i": 5,
   "p": 80,
   "at": 0,
   "until": 0
  },
  {
   "k": "zone",
   "a": 73,
   "b": 86,
   "at": 1,
   "s": "hot",
   "from": 5,
   "until": 99,
   "label": "OB"
  }
 ]
}
{{< /lesson >}}

## How it fits into a trade

{{< lesson "steps" >}}
{
 "title": "Walk through a long",
 "label": "A long from an order block",
 "candles": [
  [
   70,
   84,
   68,
   72
  ],
  [
   72,
   73,
   58,
   60
  ],
  [
   60,
   61,
   38,
   42
  ],
  [
   42,
   56,
   41,
   54
  ],
  [
   54,
   55,
   45,
   46
  ],
  [
   46,
   47,
   34,
   40
  ],
  [
   40,
   60,
   39,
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
   69,
   56,
   57
  ],
  [
   57,
   58,
   45,
   49
  ],
  [
   49,
   64,
   48,
   63
  ],
  [
   63,
   78,
   62,
   76
  ],
  [
   76,
   88,
   74,
   86
  ]
 ],
 "steps": [
  {
   "n": 6,
   "t": "The low at 38 is swept."
  },
  {
   "n": 8,
   "t": "Price breaks structure. The last down candle, 34 to 47, is the order block."
  },
  {
   "n": 10,
   "t": "Price returns to it. The entry is at the top of the block, 47. The stop goes under the sweep, at 33."
  },
  {
   "n": 13,
   "t": "The target is the old high at 84. Risk is 14 points and reward is 37, a bit better than 1 to 2.5."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 38,
   "at": 0,
   "s": "dot",
   "from": 2,
   "until": 0,
   "label": "old low"
  },
  {
   "k": "tag",
   "i": 5,
   "text": "sweep",
   "at": 0,
   "pos": "below",
   "until": 1
  },
  {
   "k": "zone",
   "a": 34,
   "b": 47,
   "at": 1,
   "s": "hot",
   "from": 5,
   "until": 1,
   "label": "OB"
  },
  {
   "k": "zone",
   "a": 34,
   "b": 47,
   "at": 2,
   "s": "hot",
   "from": 5,
   "until": 99
  },
  {
   "k": "line",
   "p": 47,
   "at": 2,
   "s": "dash",
   "from": 5,
   "until": 99,
   "label": "entry"
  },
  {
   "k": "line",
   "p": 33,
   "at": 2,
   "s": "dash",
   "from": 5,
   "until": 99,
   "label": "stop"
  },
  {
   "k": "line",
   "p": 84,
   "at": 3,
   "s": "dash",
   "from": 0,
   "until": 99,
   "label": "target"
  }
 ],
 "lo": 28,
 "hi": 92
}
{{< /lesson >}}

## Common mistakes

- **Marking every down candle.** It has to be the last one before a move that breaks structure.
- **Using it again and again.** The first return is usually the best one.
- **Holding on when it closes through.** Then it has failed. See the [breaker block](../breaker-block/).

## Test yourself

{{< lesson "tap" >}}
{
 "title": "Tap the order block",
 "label": "Eight candles with a bullish order block",
 "candles": [
  [
   70,
   84,
   68,
   72
  ],
  [
   72,
   73,
   58,
   60
  ],
  [
   60,
   61,
   38,
   42
  ],
  [
   42,
   56,
   41,
   54
  ],
  [
   54,
   55,
   45,
   46
  ],
  [
   46,
   47,
   34,
   40
  ],
  [
   40,
   60,
   39,
   58
  ],
  [
   58,
   70,
   57,
   68
  ]
 ],
 "answer": 5,
 "right": "Yes. It is the last down candle before the strong move that broke structure.",
 "wrong": "Not that one. Find the strong candle that broke the high, then look at the last down candle before it.",
 "marks": [
  {
   "k": "zone",
   "a": 34,
   "b": 47,
   "at": 1,
   "s": "hot",
   "from": 5,
   "until": 99,
   "label": "OB"
  }
 ]
}
{{< /lesson >}}


{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "Price rallies hard and breaks structure. Where is the bullish order block?",
   "options": [
    "The biggest up candle",
    "The last down candle before the rally",
    "The highest candle"
   ],
   "answer": 1,
   "why": "It is the last opposite-color candle before the move."
  },
  {
   "ask": "An order block forms but the move away never breaks structure. How good is it?",
   "options": [
    "Just as good",
    "Weak, I would leave it"
   ],
   "answer": 1,
   "why": "The break is what confirms it."
  }
 ]
}
{{< /lesson >}}

