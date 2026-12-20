# Grand Task Auto

A Home screen widget for the Claude app on Android. Type a task, Claude estimates how long it takes, and you race the clock: tap **I'm finished** before the countdown hits zero and you win.

**Try a round and get it:** https://paulbuildsmvps.github.io/grand-task-auto/

## How a round goes

1. Tap **Next task** and type what you're about to do.
2. Claude sets the minutes, from 1 to 120. Nudge the time with **less** and **more** if you disagree.
3. Tap **Start**. The countdown ticks on your Home screen and a bar of blocks fills up as the time goes.
4. Tap **I'm finished** before zero and it says **Made it!** If the clock runs out it's a loss, and the clock keeps counting so a late finish still records your real time.

## What else it does

- Today's wins and losses sit at the top, each with its percentage, and start again at midnight.
- **Historical data** shows 7 or 30 days of tasks, the share finished in time, hours per day and your last 20 tasks.
- **Recent tasks** brings back a task with the time it had, in one tap. An x forgets one, and Clear all forgets them all.
- A round picture and a quote keep you company during a task. Tap the picture to change it, and the quote for another.
- **Pause** stops the clock, and an undo arrow takes back a mistaken tap.
- The picture key at the top right changes the background: blue, shaded ones, pitch black, dark grey, tiles in five colours, or two palm street pictures.

## Get it on your phone

Claude widgets can't be passed from one account to another, so your own Claude builds a copy from the two files in this repo.

You need:

- An Android phone on Android 12 or later, with the latest Claude app and an up-to-date Android System WebView (140 or later)
- A Claude Pro, Max or Ultra plan. Widgets are in beta on these.

Steps:

1. Open the Claude app and start a new chat. Use a normal chat, not an incognito one.
2. Send this message:

   > Make me an Android Home screen widget from the code at https://github.com/PaulBuildsMVPs/grand-task-auto (the files widget.js and widget.json). Keep the code as it is wherever it passes your checks.

3. Claude checks the code and builds your copy, which takes a few minutes. When it's done, tap **Allow**, then **Add to home screen** on the card. The wide size, 4 cells across and 2 down, shows everything.

If Claude can't open the link, download [widget.js](widget.js) and [widget.json](widget.json), attach both to the chat, and send the same message.

## On iPhone, or want your own twist?

The code here runs on Android only, and nobody has tried this on an iPhone yet. On an iPhone or iPad with iOS 26.4 or later, or to have Claude design your own version, send this instead:

> Make me a Home screen widget called Grand Task Auto. I type one task and you estimate the minutes, from 1 to 120. I can adjust the estimate, then tap Start for a countdown and Done when I finish. Done before zero is a win. If time runs out it's a loss, and the clock keeps counting until I tap Done. Show today's wins and losses with their percentages, keep a history by day, and let me pick a recent task again with the time it had.

## Good to know

- Your copy can differ a little from this one, because Claude checks the code and may adjust it.
- Each new task's estimate is an answer from Claude: up to 30 a day on a phone, counted toward your plan. Tasks you've timed before reuse their time, and past the limit you set the minutes yourself.
- The countdown ticks every second. The bar of blocks moves only when the phone redraws the widget, which Android can hold back, so it can stall and then catch up, most of all with Battery Saver on.
- The widget can't ring or vibrate when time is up.
- Your counts and history are saved on your phone only. They don't sync, and signing out or deleting the widget clears them.
- The round pictures load from this repository, so they need a connection the first time.

## What's in this repo

- `widget.js`: the widget's code
- `widget.json`: its name, look and settings
- `avatars/`: the 15 round pictures, and `sheet.jpg`, which holds all of them for the widget
- `walls/tiles.png`: the tile texture behind the tile backgrounds
- `index.html`: the page at the link above

A hobby project, not connected to any game or studio.
