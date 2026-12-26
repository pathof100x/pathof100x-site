---
title: "Moving Your Stop"
short: ""
weight: 3
layout: "lesson"
question: "Is your stop a rule or a suggestion?"
description: "Giving a losing trade more room because you don't want to be wrong."
---

## What it is

Price is coming for your stop. You drag it a little lower, just to give it room. Then a little lower again.

Your stop marks the price where your idea is wrong. When you move it, you're still wrong. You're just paying more to find out.

## Try it yourself

{{< lesson "day" >}}
{
 "title": "Price is almost at your stop. What do you do?",
 "label": "A long trade falling toward its stop, then more candles after your choice",
 "base": 0,
 "start": 5,
 "pos": {
  "size": 2,
  "entry": 120
 },
 "ask": "You're long 2 MNQ with a 40 point stop. It's 8 points away and you're sure it's about to bounce.",
 "candles": [
  [
   96,
   108,
   92,
   106
  ],
  [
   106,
   124,
   103,
   120
  ],
  [
   120,
   126,
   110,
   114
  ],
  [
   114,
   118,
   99,
   102
  ],
  [
   102,
   106,
   86,
   88
  ],
  [
   88,
   93,
   76,
   79
  ],
  [
   79,
   90,
   72,
   86
  ],
  [
   86,
   88,
   60,
   63
  ],
  [
   63,
   70,
   36,
   41
  ],
  [
   41,
   52,
   30,
   34
  ],
  [
   34,
   40,
   8,
   12
  ]
 ],
 "marks": [
  {
   "k": "line",
   "p": 120,
   "label": "your buy",
   "s": "dash",
   "from": 1
  },
  {
   "k": "line",
   "p": 80,
   "label": "stop",
   "s": "dot",
   "from": 1
  }
 ],
 "choices": [
  {
   "t": "Leave the stop alone",
   "size": 2,
   "entry": 120,
   "end": 6,
   "exit": 80,
   "good": true,
   "go": "Hands off. Watch.",
   "say": "Stopped out for exactly what you planned. It even bounced after, and you still did the right thing."
  },
  {
   "t": "Move it 40 points lower",
   "size": 2,
   "entry": 120,
   "end": 9,
   "exit": 40,
   "go": "More room. Watch.",
   "marks": [
    {
     "k": "line",
     "p": 40,
     "label": "new stop",
     "s": "dot",
     "from": 5
    }
   ],
   "say": "It bounced, and you felt smart for one candle. Then it took the new stop too. You paid double for the same wrong idea."
  },
  {
   "t": "Pull the stop completely",
   "size": 2,
   "entry": 120,
   "go": "No stop. Watch.",
   "say": "You're still in it, still hoping, and there's no price where you have to get out. This is how one trade ends an account."
  }
 ]
}
{{< /lesson >}}

## What moving it really does

Your target stays the same. Only the risk grows. Slide the stop lower and watch how often you'd need to be right.

{{< lesson "rr" >}}
{
 "title": "Every point you give it costs you",
 "control": "Move the stop",
 "move": "stop",
 "min": 20,
 "max": 80,
 "value": 80,
 "entry": 120,
 "stop": 80,
 "target": 200
}
{{< /lesson >}}

## How to catch it

- Your hand is on the stop and price is **close to it**.
- You're saying **"it just needs room."**
- You're looking for a **new reason** to stay in.
- You'd be **embarrassed** to show someone the change.

## What to do instead

1. **Place the stop where the idea dies,** past the low that got swept. Not where the dollars feel nice.
2. **Need more room? Take fewer contracts** before you enter, not a wider stop after.
3. **Only move it one way.** Toward your profit, never away from it.

## Common mistakes

- **Remembering the one time it saved you.** You'll forget the times it doubled the loss.
- **Using a mental stop.** You won't click it. Put the order in.
- **Moving to breakeven too early.** That's the same fear in the other direction. Give the trade the room you planned.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "You got stopped out, then price went to your target. Did you do it wrong?",
   "options": [
    "Yes, I should have moved it",
    "No, I followed the plan"
   ],
   "answer": 1,
   "why": "Check whether the stop was in the right place. Then leave it. One trade doesn't change the rule."
  },
  {
   "ask": "Your setup needs a 60 point stop, but that's too much money. What do you change?",
   "options": [
    "The number of contracts",
    "The stop"
   ],
   "answer": 0,
   "why": "The chart decides the stop. You decide the size."
  },
  {
   "ask": "When is it fine to move a stop?",
   "options": [
    "To protect profit",
    "To avoid a loss"
   ],
   "answer": 0,
   "why": "Tightening lowers your risk. Widening raises it after you already agreed to the number."
  }
 ]
}
{{< /lesson >}}
