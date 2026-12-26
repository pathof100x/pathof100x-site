---
title: "Revenge Trading"
short: ""
weight: 1
layout: "lesson"
question: "Are you trading the chart, or the loss?"
description: "Taking a trade to win back money you just lost, not because your setup is there."
---

## What it is

You take a loss. It stings. A minute later you're back in, usually bigger, because you want that money back right now.

Nothing on the chart asked for that second trade. The loss did.

Everyone who trades has felt it. The feeling isn't the mistake. Clicking the button is.

## Try it yourself

{{< lesson "day" >}}
{
 "title": "You're down $200. What do you do?",
 "label": "A long trade that gets stopped out, then more candles after your choice",
 "base": -200,
 "ask": "You bought 2 MNQ with a 50 point stop, and it got hit. Price is starting to bounce. It's still early.",
 "candles": [[100,112,94,108],[108,126,104,122],[122,138,116,132],[132,148,126,144],[144,150,128,132],[132,136,112,116],[116,122,98,104],[104,108,88,97],[97,118,95,114],[114,121,102,106],[106,110,80,84],[84,90,62,70],[70,74,40,44],[44,58,36,52]],
 "start": 8,
 "marks": [
  {"k": "line", "p": 144, "from": 3, "to": 7, "s": "dash", "label": "your buy", "until": 0},
  {"k": "line", "p": 94, "from": 3, "to": 7, "s": "dot", "label": "stop", "until": 0},
  {"k": "tag", "i": 7, "text": "stopped out", "pos": "below"}
 ],
 "choices": [
  {"t": "Buy again with 10 and get it back", "size": 10, "entry": 97, "from": 9, "end": 13, "exit": 47, "marks": [{"k": "line", "p": 97, "from": 8, "s": "dash", "label": "2nd buy"}, {"k": "line", "p": 47, "from": 8, "s": "dot", "label": "stop"}], "say": "For one candle you were green and it felt like the right call. Then it rolled over. No setup, five times the size, and a $200 day became a $1,200 day."},
  {"t": "Buy again with 2, same size", "size": 2, "entry": 97, "from": 9, "end": 13, "exit": 47, "marks": [{"k": "line", "p": 97, "from": 8, "s": "dash", "label": "2nd buy"}, {"k": "line", "p": 47, "from": 8, "s": "dot", "label": "stop"}], "say": "Smaller damage, same mistake. You still bought without a setup, only because it was bouncing."},
  {"t": "Close the platform", "size": 0, "go": "Platform closed. Here's what you missed.", "good": true, "say": "Price did the same thing. You just weren't in it. A $200 loss with your rules intact is a normal day."}
 ]
}
{{< /lesson >}}

Try all three. The chart does the same thing every time. The only thing that changes is you.

## Why size is what hurts you

The first loss is small because you planned it. The second one is big because you didn't. Move the slider and look at how much work it takes just to get back to zero.

{{< lesson "hole" >}}
{
 "title": "How deep is the hole?",
 "control": "Contracts on the revenge trade",
 "min": 2, "max": 20, "value": 2, "base": 200, "loss": 100, "win": 400
}
{{< /lesson >}}

## How to catch it

You're probably revenge trading if:

- You re-entered within **minutes** of the loss.
- Your size went **up** after losing.
- You can't name the **setup** out loud.
- You're watching your **P&L** more than the chart.

Two of those and it's time to stop.

## What to do instead

1. **Set your loss limit before the open.** Pick the number while you're calm. If your platform has a daily loss lockout, turn it on.
2. **Take your hands off.** Stand up and leave the desk before you look at another entry.
3. **Say the setup out loud.** What got swept? Where's the shift? Where's the stop? If you can't answer, there's no trade.
4. **Keep the same size.** Never go up after a loss.

## Common mistakes

- **"I'll just make it back."** The market doesn't know you're down. The next trade has nothing to do with the last one.
- **Counting the time it worked.** Sometimes a revenge trade wins. That's the dangerous one, because it teaches you to do it again.
- **Calling it a second chance.** A real re-entry has a new setup. If the only thing new is your loss, it's revenge.

## Test yourself

{{< lesson "quiz" >}}
{
 "title": "Quick quiz",
 "questions": [
  {"ask": "You got stopped out. Ten minutes later price sweeps a new low, shifts, and leaves a gap. You take it at your normal size, still inside your loss limit. Is that revenge?", "options": ["Yes, you just lost", "No, it's a new setup"], "answer": 1, "why": "There's a fresh reason on the chart and the size didn't change."},
  {"ask": "You hit your daily loss limit, then see a perfect setup. What now?", "options": ["Take it, it's a good one", "You're done for the day"], "answer": 1, "why": "A limit only protects you if it holds on the days you want to break it."},
  {"ask": "You doubled your size after a loss and it won. What did you learn?", "options": ["Nothing good", "Sizing up works"], "answer": 0, "why": "You got paid for breaking a rule. Do it enough times and one of them takes the account."}
 ]
}
{{< /lesson >}}
