---
title: Departures Board
date: 2026-12
summary: A clickable departures board, styled with a rolling letter reel in React.
---

```embed
departures-board
Reload the page to see the animation. Click a station to visit its page.
```

## What?

This is a departures board with individual stations you can click on, animated with a rolling letter reel.

Nothing fancy. Does what it says on the tin.

## Why?

My partner quite likes Japanese trains. I don't mind trains, but I like electrical engineering more. The departures board combines both my partner's fondness for Japanese locomotives and my enjoyment of clever little gadgets. We're quite the pair.

Right now, you'll notice the station pages are bare save for some Japanese I pinched from Google Translate. We're travelling across Japan in late February to early March of 2027 by train. Before we go, I plan to update these pages with a brief itinerary of what we're doing in each spot, and add a gallery of pictures (if I manage to take any decent ones) once we're back.

## How?

Real Solari or Pragotron boards (yes I looked into this, yes I spent more time on it than likely necessary) are rotating drums with printed flaps hinged in the middle. The text from the computer or timetable system is split into individual characters, and the board's firmware calculates how many steps forward each flap needs to reach the new target character from its current letter. Individual motors turn the spools, flipping both halves of the flaps (need a better word than 'flaps' - I had to rename them to tiles) x times until the target is reached.

My digital interpretation works similarly. The board itself is a list of stations padded to 12 characters, then split into individual letters with their own corresponding `Tile`. Each tile starts blank, then iterates through a reel of characters until it lands on its target letter.

`useState` holds the current character (`shown`), and `useEffect` sets a timer to move `shown` one step along the reel. The letter's `key` is set to whatever `shown` is, so when `shown` changes, React throws away the old letter and draws a new one (ie 'A' -> 'B'), replaying the CSS animation. This repeats until `shown === target`.

So, each `Tile` iterates individually, with 'A' landing after one step, and 'Y' after 25. I cheated for the hinge and added a `1px` line across the middle of each tile, and a fold keyframe (`transform: rotateX(-90deg)`) to mimic the flip motion.

To me, the charm of these departure boards (the real ones, that is) is the _flip-flip-flip_ sound of the changing letters. I decided to leave this feature out, as I don't enjoy when websites play unsolicited sound effects, and thus you are left scrolling the page in panic attempting to locate the source of the sound inevitably playing at full-blast from your laptop speakers, until you remember you can left-click a Chrome tab to mute it. Perhaps in future, I'll add the sound effect with a toggle defaulted to mute, mainly for my own enjoyment. And because I can't remember how to embed audio files.
