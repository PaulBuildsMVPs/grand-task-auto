# Grand Task Auto

A Home screen widget for the Claude app on Android. Type a task, set the minutes yourself or let Claude challenge you, and race the clock: tap **I'm finished** before the countdown hits zero and you win.

**Try a round and get it:** https://paulbuildsmvps.github.io/grand-task-auto/

## How a round goes

1. Tap **Next task** and type what you're about to do. If tasks are waiting in the queue, it loads the first of them instead.
2. Every task starts at 6 minutes. Change that with **less** and **more**, tap **Challenge me** for an estimate from Claude (1 to 180 minutes), or tap the stopwatch beside it to take the usual time from a list of common tasks.
3. Tap **Start**. The countdown ticks on your Home screen and a bar of blocks fills up as the time goes.
4. Tap **I'm finished** before zero and your avatar says **Made it!** If the clock runs out it's a loss, and the clock keeps counting so a late finish still records your real time.

## What else it does

- Today's wins and losses sit at the top, each with its percentage, and start again at midnight. Under them is the next task in the queue.
- The menu key at the top right holds Recent tasks, Historical data, Reset count, Change background, Profile and Common tasks. Common tasks loads an everyday task with its usual time, with no typing.
- An avatar keeps you company in a chat bubble, white by day and grey in dark mode. On the home view it shares longer lines: perspective, a push to start, tips for founders, students and busy people, thoughts on looking after the people you love, and every so often a compliment a friend might give you, with your name if you set one in Profile. The line changes by itself about every 5 minutes, or at a tap. The avatar changes only at a tap. The crossed arrows under the avatar change both the avatar and its line. During a task the lines are short.
- **Profile** takes the name you'd like to be called, and the avatar uses it in about a third of its lines. The first time you use the widget, the avatar asks for your name. Tap Not now to skip it, and it asks again at a tap after a week, as long as Profile is empty. The name is not sent to Claude.
- **Historical data** shows 7 or 30 days of tasks, the share finished in time, hours per day and your last 20 completed tasks under their dates, each day with its total time. **Delete all data** there clears every day's counts, times and tasks, after asking once. Recent tasks and the queue stay.
- The stopwatch opens a built-in list of 136 common tasks in 10 groups, from self-care and chores to admin, study and hobbies, each with a typical time. It needs no estimate from Claude.
- **Recent tasks** brings back a task with the time it had, in one tap. An x forgets one, and Clear all forgets them all.
- **Add task** saves tasks in a queue for later, and the key beside it opens the queue. **Add next** there puts a task at the top, so it is first up. Tap a task to load it, the x to remove it, or the arrows to move it up or down. Long names show in full there.
- Not ready to start a task you have open? **Do this next** puts it at the top of the queue, and **Add to queue** saves it for later, both with the minutes you set. A task that came from the queue goes back to its old place with Add to queue or the undo arrow, and one that is already in the queue is not doubled.
- Tap the avatar to change only the avatar, or its line for another line. A long task name is cut to one line before a round: tap it to read on.
- **Pause** stops the clock, and an undo arrow takes back a mistaken tap.
- **Change background** opens a gallery to scroll and tap: blue, shaded ones, pitch black, dark grey, tiles in five colours, or two palm street pictures.

## Get it on your phone

Claude widgets can't be passed from one account to another, so your own Claude builds a copy from the files in this repo.

You need:

- An Android phone on Android 12 or later, with the latest Claude app, an up-to-date Android System WebView (140 or later) and a Claude Pro, Max or Ultra plan. Widgets are in beta on these.
- Alternatively an iPhone with iOS 26.4 or later, with the latest Claude app and a Claude Pro, Max or Ultra plan (I have not tested this widget on iPhone yet – text entry is not possible on iPhone widgets, so you set the minutes or choose from a list of common tasks)

Steps:

1. Open the Claude app and start a new chat. Use a normal chat, not an incognito one.
2. Send this message:

   > Make me a Home screen widget from the code at https://github.com/PaulBuildsMVPs/grand-task-auto. If this device is an Android, build it from widget.js and widget.json, and keep the code as it is wherever it passes your checks. If this device is an iPhone, build it from ios/widget.js and ios/widget.json instead.

3. Claude checks the code and builds your copy, which takes a few minutes. When it's done, tap **Allow**, then **Add to home screen** on the card. The wide size, 4 cells across and 2 down, shows everything. On an iPhone, add Claude's Widgets to your Home Screen, then touch and hold it, tap Edit Widget and choose this one.

If Claude can't open the link, download [widget.js](widget.js) and [widget.json](widget.json) (on an iPhone, [ios/widget.js](ios/widget.js) and [ios/widget.json](ios/widget.json)), attach both to the chat, and send the same message.

## Good to know

- Your copy can differ a little from this one, because Claude checks the code and may adjust it.
- Your tasks stay in the widget on your phone unless you tap Challenge me, which sends that one task's name to Claude. On Android you get up to 30 estimates a day, counted toward your plan. Past that limit, or if the name says too little to go on, the widget tells you and you set the minutes yourself.
- The countdown ticks every second. The bar of blocks moves only when the phone redraws the widget, which Android can hold back, so it can stall and then catch up, most of all with Battery Saver on. A tap on the widget, away from its buttons, brings it up to date.
- The widget can't ring or vibrate when time is up.
- Your counts and history are saved on your phone only. They don't sync, and signing out or deleting the widget clears them.
- The round pictures and the home view lines load from this repository, so they need a connection the first time. The widget reads the lines again about twice a day, and sends nothing with that.

## What's in this repo

- `widget.js`: the widget's code
- `widget.json`: its name, look and settings
- `quotes.json`: what the avatar says. `home` and `friends` (the compliments) are for the home view, `task` and `cheers` for during a task. In `friends` and `cheers`, ` @` stands for the name. With no name set, it is left out of `friends`, and `cheers` are not used. Add, change or remove lines here (4 to 98 characters each, up to 200 in each list), and copies of the Android widget pick them up within about half a day
- `ios/`: the iPhone version, `widget.js` and `widget.json`. iPhone widgets can't take typed text, so you pick the minutes with less and more or tap Choose task for the same list of common tasks. It has no Recent tasks, no queue and no estimates from Claude. Its history lists completed tasks under their dates with a total per day, and Delete all data is the pink bin beside that list (in the medium size, at the top of the history). It also has Lock Screen sizes.
- `avatars/`: the 17 round pictures, and `sheet17.jpg`, which holds all of them for the widget (`sheet.jpg` is for copies made before the last 2 were added)
- `walls/tiles.png`: the tile texture behind the tile backgrounds
- `img/`: the neon sign and the screenshots on the share page. The sign is an original 3D picture; its letters are based on [Bungee](https://github.com/djrrb/Bungee), a sign typeface under the SIL Open Font License
- `index.html`: the page at the link above

A hobby project, not connected to any game or studio.
