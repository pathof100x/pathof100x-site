---
title: "Inverse Fair Value Gap"
short: "iFVG"
weight: 2
layout: "lesson"
question: "What happens when a gap fails?"
description: "A fair value gap that price closes straight through. It flips sides, and it can be an early sign that the move is turning."
---

## What it is

A normal [fair value gap](../fair-value-gap/) should hold. A bearish gap should push price down. A bullish gap should push it up. When price closes straight through instead, the side that made the gap has lost control.

The gap doesn't disappear. It **flips**. A bearish gap that fails can become support. A bullish gap that fails can become resistance.

{{< lesson "steps" >}}
{
 "title": "Watch a gap flip",
 "label": "A bearish gap inverting into support",
 "candles": [
  [
   76,
   78,
   62,
   64
  ],
  [
   64,
   65,
   44,
   46
  ],
  [
   46,
   52,
   40,
   44
  ],
  [
   44,
   48,
   36,
   40
  ],
  [
   40,
   50,
   38,
   48
  ],
  [
   48,
   68,
   47,
   66
  ],
  [
   66,
   72,
   62,
   70
  ],
  [
   70,
   72,
   56,
   58
  ],
  [
   58,
   74,
   57,
   72
  ]
 ],
 "steps": [
  {
   "n": 3,
   "t": "A fast drop leaves a bearish FVG. Sellers are in control, so this gap should act as resistance."
  },
  {
   "n": 5,
   "t": "Price drifts back up toward the gap. So far, nothing has changed."
  },
  {
   "n": 6,
   "t": "This candle closes above the whole gap. Sellers should have defended it and they could not."
  },
  {
   "n": 6,
   "t": "The gap is now an inverse FVG. Old resistance can become support."
  },
  {
   "n": 8,
   "t": "Price comes back down and tests it from above."
  },
  {
   "n": 9,
   "t": "It holds, and price pushes higher."
  }
 ],
 "marks": [
  {
   "k": "zone",
   "a": 52,
   "b": 62,
   "at": 0,
   "s": "hatch",
   "from": 0,
   "until": 2,
   "label": "FVG"
  },
  {
   "k": "ring",
   "i": 5,
   "p": 66,
   "at": 2,
   "until": 2
  },
  {
   "k": "tag",
   "i": 5,
   "text": "closes above",
   "at": 2,
   "pos": "above",
   "until": 3
  },
  {
   "k": "zone",
   "a": 52,
   "b": 62,
   "at": 3,
   "s": "hot",
   "from": 0,
   "until": 99,
   "label": "iFVG"
  }
 ],
 "slots": 10
}
{{< /lesson >}}

## The close is what counts

A wick through the gap isn't enough. Wicks poke through levels all day. You want a candle to **close** beyond the far side.

Drag the close and see when it flips.

{{< lesson "tryit" >}}
{
 "title": "Close it through the gap",
 "kind": "ifvg",
 "control": "Where the last candle closes",
 "min": 42,
 "max": 74,
 "value": 48
}
{{< /lesson >}}

## The bearish version

Same idea, upside down. A bullish FVG should hold as support. When a candle closes **below** the whole gap, it flips and can become resistance.

{{< lesson "steps" >}}
{
 "title": "Bullish gap turns into resistance",
 "label": "A bullish gap inverting into resistance",
 "candles": [
  [
   34,
   48,
   32,
   46
  ],
  [
   46,
   66,
   45,
   64
  ],
  [
   64,
   70,
   58,
   66
  ],
  [
   66,
   74,
   62,
   70
  ],
  [
   70,
   72,
   60,
   62
  ],
  [
   62,
   63,
   42,
   44
  ],
  [
   44,
   48,
   38,
   40
  ],
  [
   40,
   54,
   38,
   52
  ],
  [
   52,
   53,
   36,
   38
  ]
 ],
 "steps": [
  {
   "n": 3,
   "t": "A fast rally leaves a bullish FVG."
  },
  {
   "n": 6,
   "t": "A candle closes below the whole gap. It has flipped."
  },
  {
   "n": 9,
   "t": "Price comes back up, gets rejected and drops."
  }
 ],
 "marks": [
  {
   "k": "zone",
   "a": 48,
   "b": 58,
   "at": 0,
   "s": "hatch",
   "from": 0,
   "until": 0,
   "label": "FVG"
  },
  {
   "k": "zone",
   "a": 48,
   "b": 58,
   "at": 1,
   "s": "hot",
   "from": 0,
   "until": 99,
   "label": "iFVG"
  }
 ],
 "slots": 10
}
{{< /lesson >}}

## iFVG or FVG: what's the difference?

- **FVG** is a continuation idea. The move should carry on in the same direction.
- **iFVG** is a change of direction. I treat it like a break of structure.

## How it fits into a trade

The order stays the same. The sweep comes first, and the iFVG confirms that price is turning.

{{< lesson "steps" >}}
{
 "title": "Walk through a long",
 "label": "A long trade using an inverse fair value gap",
 "candles": [
  [
   62,
   64,
   50,
   52
  ],
  [
   52,
   54,
   40,
   44
  ],
  [
   44,
   60,
   43,
   58
  ],
  [
   58,
   84,
   57,
   66
  ],
  [
   66,
   68,
   52,
   54
  ],
  [
   54,
   55,
   41,
   42
  ],
  [
   42,
   46,
   36,
   41
  ],
  [
   41,
   50,
   40,
   49
  ],
  [
   49,
   62,
   48,
   60
  ],
  [
   60,
   64,
   57,
   59
  ],
  [
   59,
   60,
   49,
   53
  ],
  [
   53,
   66,
   52,
   65
  ],
  [
   65,
   78,
   64,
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
   "n": 4,
   "t": "An old low sits at 40 and an old high at 84."
  },
  {
   "n": 7,
   "t": "Price drops fast, leaves a bearish FVG, then wicks under the old low and closes back above. That is the sweep."
  },
  {
   "n": 9,
   "t": "Buyers push back and a candle closes above the whole gap. It is now an iFVG."
  },
  {
   "n": 11,
   "t": "Wait for the retest. The entry is at 51, inside the flipped gap. The stop goes under the swept low, at 35."
  },
  {
   "n": 14,
   "t": "The target is 83, just under the old high. Risk is 16 points and reward is 32, so 1 to 2."
  }
 ],
 "marks": [
  {
   "k": "line",
   "p": 40,
   "at": 0,
   "label": "old low",
   "s": "dot",
   "from": 1,
   "until": 1
  },
  {
   "k": "line",
   "p": 84,
   "at": 0,
   "label": "old high",
   "s": "dot",
   "from": 3,
   "until": 3
  },
  {
   "k": "zone",
   "a": 46,
   "b": 52,
   "at": 1,
   "s": "hatch",
   "from": 4,
   "until": 1,
   "label": "FVG"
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
   "a": 46,
   "b": 52,
   "at": 2,
   "s": "hot",
   "from": 4,
   "until": 2,
   "label": "iFVG"
  },
  {
   "k": "zone",
   "a": 46,
   "b": 52,
   "at": 3,
   "s": "hot",
   "from": 4,
   "until": 99
  },
  {
   "k": "line",
   "p": 51,
   "at": 3,
   "label": "entry",
   "s": "dash",
   "from": 8,
   "until": 99
  },
  {
   "k": "line",
   "p": 35,
   "at": 3,
   "label": "stop",
   "s": "dash",
   "from": 6,
   "until": 99
  },
  {
   "k": "line",
   "p": 83,
   "at": 4,
   "label": "target",
   "s": "dash",
   "from": 3,
   "until": 99
  }
 ],
 "lo": 32,
 "hi": 90
}
{{< /lesson >}}

That's the sweep plus one confluence so far. You still need a second one, like a break of structure, SMT divergence or buying in discount.

## Common mistakes

- **Counting a wick.** Wait for the close.
- **Flipping on the first gap in a stack.** If price left several gaps, wait until the last one in the way is broken.
- **Buying the breakout candle.** The better entry is usually the retest.
- **Skipping the sweep.** A flipped gap in the middle of nowhere is easy to get chopped up in.

## Test yourself

{{< lesson "tap" >}}
{
 "title": "Tap the candle that flips the gap",
 "label": "Seven candles with a bearish gap",
 "candles": [
  [
   76,
   78,
   62,
   64
  ],
  [
   64,
   65,
   44,
   46
  ],
  [
   46,
   52,
   40,
   44
  ],
  [
   44,
   64,
   43,
   50
  ],
  [
   50,
   52,
   42,
   48
  ],
  [
   48,
   68,
   47,
   66
  ],
  [
   66,
   72,
   62,
   70
  ]
 ],
 "answer": 5,
 "right": "Correct. It closes at 66, above the top of the gap at 62.",
 "wrong": "Not that one. Look at where the candle closes, not where its wick reaches.",
 "marks": [
  {
   "k": "zone",
   "a": 52,
   "b": 62,
   "at": 0,
   "s": "hatch",
   "from": 0,
   "until": 0,
   "label": "FVG"
  },
  {
   "k": "zone",
   "a": 52,
   "b": 62,
   "at": 1,
   "s": "hot",
   "from": 0,
   "until": 99,
   "label": "iFVG"
  }
 ]
}
{{< /lesson >}}
{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {
   "ask": "A candle wicks above a bearish FVG and closes back inside it. Is the gap inverted?",
   "options": [
    "Yes",
    "No"
   ],
   "answer": 1,
   "why": "The candle has to close beyond the far side of the gap."
  },
  {
   "ask": "A bullish FVG gets closed through to the downside. What can it act as now?",
   "options": [
    "Resistance",
    "Support",
    "Nothing, it is gone"
   ],
   "answer": 0,
   "why": "It flips. Old support can become resistance."
  }
 ]
}
{{< /lesson >}}
