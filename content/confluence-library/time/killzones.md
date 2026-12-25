---
title: "Killzones"
short: ""
weight: 2
layout: "lesson"
question: "When does price really move?"
description: "The hours when volume and volatility are highest. Trade inside them and sit out the rest."
---

## What they are

The market is open almost all day, but it does not move the same all day. Killzones are the hours when the most traders are active, so moves are bigger and cleaner.

All times are New York time.

{{< lesson "tryit" >}}
{
 "title": "Move the clock",
 "kind": "clock",
 "control": "Time of day",
 "min": 0,
 "max": 1430,
 "value": 240,
 "step": 10,
 "windows": [
  {
   "short": "London",
   "a": 120,
   "b": 300,
   "say": "London killzone, 2 to 5 AM. It often sets the high or low of the day."
  },
  {
   "short": "NY AM",
   "a": 420,
   "b": 600,
   "say": "New York AM killzone, 7 to 10 AM. News and the stock market open fall in here."
  },
  {
   "short": "NY PM",
   "a": 810,
   "b": 960,
   "say": "New York PM killzone, 1:30 to 4 PM. The afternoon move into the close."
  }
 ],
 "hours": [
  0,
  360,
  720,
  1080,
  1430
 ],
 "outside": "Outside the killzones. Moves tend to be smaller and messier, so there is no rush.",
 "label": "A 24-hour clock with three killzones"
}
{{< /lesson >}}

## The three to know

| Killzone | New York time |
|---|---|
| London | 2 to 5 AM |
| New York AM | 7 to 10 AM |
| New York PM | 1:30 to 4 PM |
## How the day connects

London often makes a move, and New York then **continues** it or **reverses** it. So before the New York open, mark the London high and low. They are two of the best liquidity levels you will have.
## How I use them

I only trade the New York open. My core window is **9:30 to 11 AM**. One session, done well, is enough. You do not get paid for screen time.
## Common mistakes

- **Trading all day.** Most of the damage happens in the slow hours.
- **Forgetting your time zone.** Everything here is New York time.
- **Trading because the clock says so.** The window tells you when to watch, not when to click.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "It is noon in New York. Which killzone are you in?",
   "options": [
    "New York AM",
    "New York PM",
    "None"
   ],
   "answer": 2,
   "why": "The AM one ended at 10, and the PM one starts at 1:30."
  },
  {
   "ask": "Why mark the London high and low before New York?",
   "options": [
    "They hold liquidity New York may go for",
    "They look good on the chart",
    "They never break"
   ],
   "answer": 0,
   "why": "Stops build up around them."
  }
 ]
}
{{< /lesson >}}

