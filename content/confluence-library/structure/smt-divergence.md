---
title: "SMT Divergence"
short: "SMT"
weight: 5
layout: "lesson"
question: "Do NQ and ES agree?"
description: "One index makes a new low, the other doesn't. The disagreement hints the move down is weak."
---

## What it is

The Nasdaq (NQ) and the S&P 500 (ES) usually move together. When one makes a new low and the other refuses to, they disagree. That is SMT divergence.

It hints that the new low was about taking stops, not real selling.

{{< lesson "steps" >}}
{
 "title": "Compare the two lows",
 "label": "NQ makes a lower low while ES makes a higher low",
 "candles": [
  [
   70,
   72,
   58,
   60
  ],
  [
   60,
   62,
   46,
   48
  ],
  [
   48,
   52,
   40,
   50
  ],
  [
   50,
   62,
   48,
   60
  ],
  [
   60,
   64,
   50,
   52
  ],
  [
   52,
   54,
   32,
   36
  ],
  [
   36,
   48,
   34,
   46
  ],
  null,
  [
   70,
   72,
   58,
   60
  ],
  [
   60,
   62,
   46,
   48
  ],
  [
   48,
   52,
   40,
   50
  ],
  [
   50,
   62,
   48,
   60
  ],
  [
   60,
   64,
   50,
   52
  ],
  [
   52,
   54,
   44,
   50
  ],
  [
   50,
   62,
   48,
   60
  ]
 ],
 "steps": [
  {
   "n": 5,
   "t": "Here is NQ. It makes a low at 40, then bounces."
  },
  {
   "n": 7,
   "t": "NQ comes back and takes that low."
  },
  {
   "n": 13,
   "t": "Now ES over the same time. It made the same first low at 40."
  },
  {
   "n": 15,
   "t": "But this time ES stops at 44. It did not take its low. The two disagree."
  }
 ],
 "marks": [
  {
   "k": "tag",
   "i": 0,
   "text": "NQ",
   "at": 0,
   "pos": "above",
   "until": 99
  },
  {
   "k": "line",
   "p": 40,
   "at": 0,
   "s": "dash",
   "from": 2,
   "until": 99,
   "to": 6
  },
  {
   "k": "tag",
   "i": 5,
   "text": "lower low",
   "at": 1,
   "pos": "below",
   "until": 99
  },
  {
   "k": "tag",
   "i": 8,
   "text": "ES",
   "at": 2,
   "pos": "above",
   "until": 99
  },
  {
   "k": "line",
   "p": 40,
   "at": 2,
   "s": "dash",
   "from": 10,
   "until": 99,
   "to": 14
  },
  {
   "k": "tag",
   "i": 13,
   "text": "higher low",
   "at": 3,
   "pos": "below",
   "until": 99
  }
 ]
}
{{< /lesson >}}

## Move the ES low

{{< lesson "tryit" >}}
{
 "title": "Do they agree?",
 "kind": "smt",
 "control": "Second low on ES",
 "min": 32,
 "max": 50,
 "value": 36
}
{{< /lesson >}}

## At the highs too

It works the same at the top. If NQ makes a higher high and ES does not, buying may be running out.
## How to use it

SMT is **bias confirmation only**. I never enter because of it. It makes me trust a sweep more, and then I still need a break of structure, a gap or another confluence for the entry.

Compare the same moment on both charts, on the same timeframe, at a level that matters.
## Common mistakes

- **Entering on SMT alone.** It is a hint, not a signal.
- **Comparing different times.** Both lows must line up in time.
- **Looking for it everywhere.** It matters at key highs and lows, not in the middle.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "NQ takes the London low. ES holds above its own London low. What do you have?",
   "options": [
    "SMT divergence",
    "A break of structure",
    "Nothing"
   ],
   "answer": 0,
   "why": "One took the low and the other did not."
  },
  {
   "ask": "Can you enter on SMT alone?",
   "options": [
    "Yes",
    "No"
   ],
   "answer": 1,
   "why": "It supports your bias. The entry needs more."
  }
 ]
}
{{< /lesson >}}

