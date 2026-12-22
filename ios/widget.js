// Grand Task Auto for iPhone. Set the minutes with less and more, then race the clock: I'm finished in time is a win, late or not at all is a loss.
// iPhone widgets take no typed text: Next task opens the minutes, 6 by default, and Choose task a list of common tasks with their usual times. The Android widget beside this folder plays the same game with typed tasks.
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;                                           // month: 1 to 12. dayAt(2026, 11, 31) is Dec 1
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };   // each format is made 1 time: to make one is slow
const dayOf = (when, zone) => {   // NaN when there is no date: null, "", a text that is no date. Guard it, and show a dash
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;   // a day already
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};   // 1e9 to 4e9 are the seconds of 2001 to 2096. As ms they would be 5 weeks of 1970
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));   // the weekday and the date from 1 number: "Sat, Nov 14"
const daysFrom = (first, n) => Array.from({ length: n }, (_, i) => first + i);
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const count = (n, one, many = one + "s") => n + " " + (+n === 1 ? one : many);                                       // "1 day", "2 days", "0 days"
const share = (part, whole) => (!(whole > 0) || !(part > 0) ? 0 : part >= whole ? 100 : Math.min(Math.max(Math.round(part / whole * 100), 1), 99));   // the % for the words, rounded

// THE LOOK, as on the person's Android widget: their own pictures and grounds, white words, a light blue main button, wins in green and losses in red.
const REPO = "https://raw.githubusercontent.com/PaulBuildsMVPs/grand-task-auto/main/";
const INK = "#FFFFFF", GRAY = "#FFFFFFCC", GREEN = "#99EBAA", RED = "#FFB3B3", BTN = "#5A8AF0", BOX = "#FFFFFF1A", LINE = "#FFFFFF73", BAND = "#C0D4FE", ON_BAND = "#111E3B";
const fade = (a, b) => ({ linear: [a, b], from: "top", to: "bottom" }), SHEEN = { linear: ["#2036D066", "#FFFFFF47", "#FFFFFF00", "#2036D059"], from: "top", to: "bottom" }, BLOCK = { linear: ["#3E56DC", "#AEBCFF", "#8FA3FF", "#405AE1"], from: "top", to: "bottom" }, OVER = { linear: ["#DC4C3F", "#FFC0B8", "#FF9A8F", "#E14D40"], from: "top", to: "bottom" };
// The grounds that the picture key goes through. pic: a picture over the ground's color (the tiles are clear black, so they darken any color). bar: the frame of the blocks, where the usual one would vanish.
const wallOf = (name, ground, fill, pic, bar) => ({ name, ground, fill, pic: pic && REPO + "walls/" + pic, bar });
const WALLS = [wallOf("Sunset street", "#6B584B", null, "sunset.jpg"), wallOf("Blue", { light: "#2046B4", dark: "#132D77" }), wallOf("Midnight", "#17243F", fade("#22314F", "#0E1728")),
  wallOf("Blue tiles", "#0E4FA0", null, "tiles.png"), wallOf("Dusk", "#3F2A7C", fade("#5B3478", "#241848")), wallOf("Ember", "#6E2440", fade("#80353D", "#3A1120")), wallOf("Lagoon", "#0C5560", fade("#0C5560", "#0B2C45")),
  wallOf("Black", "#000000", null, null, "#20242D"), wallOf("Dark grey", "#2C2E33"), wallOf("Violet tiles", "#5B33B0", null, "tiles.png"), wallOf("Teal tiles", "#0A5C55", null, "tiles.png"),
  wallOf("Crimson tiles", "#972240", null, "tiles.png"), wallOf("Graphite tiles", "#4E525B", null, "tiles.png"), wallOf("Beach road", "#6C4E49", null, "beach.jpg")];
const FACES = 17, faceOf = i => REPO + "avatars/" + String(i % FACES + 1).padStart(2, "0") + ".jpg";   // the person's own round pictures
const QUOTES = ["Keep going.", "Believe in yourself.", "Take a real stab at it.", "Give it a good crack.", "One step, then the next.", "You've got this.", "Stay with it.", "Small wins add up.", "Done beats perfect.", "Eyes on the finish.",
  "Just this one thing.", "Make a start, keep at it.", "Steady hands, steady pace.", "Closer than you think.", "Back yourself.", "Chip away at it.", "Head down, nearly there.", "Future you says thanks.", "Beat your own clock.", "A bit quicker than last time.",
  "Finish what you started.", "No rush, just keep moving.", "Have a proper go.", "Keep the ball rolling.", "This is the hard bit. Push on.", "One task. Full focus.", "Trust yourself on this one.", "Nearly there. Keep at it.", "Show the clock who's boss.", "Good effort. More of that.",
  "Breathe, then carry on.", "You've done harder things.", "Make it count.", "Stick with it a bit longer.", "Momentum is on your side.", "Nice and steady wins it.", "Get it done, then rest.", "Crack on.", "Bit by bit.", "You're doing fine. Go on.",
  "Love your work.", "You're doing great.", "Proud of you for starting.", "Good on you. Keep it up.", "Look at you go.", "That's the spirit.", "You're on a roll.", "I'm in your corner.", "Nice one. Keep it rolling.", "You make it look easy.",
  "Well begun is half done.", "Little by little, a little becomes a lot.", "Rome wasn't built in a day.", "Slow and steady wins the race.", "Fall seven times, stand up eight.", "Where there's a will, there's a way.", "One thing at a time, and that done well."];

// THE GAME. phase: idle, ready (minutes set), run. hold: when the clock was paused. late: the bell rang. log: [in time, late] by day. spent: seconds by day. tasks: the last 20. task: the name of a chosen task, or none. cat: the kind of common tasks that shows.
const LADDER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 30, 45, 60, 90, 120], FIRST = 6, N = 11, STEP = 300000;   // less and more step along these minutes. N blocks in the bar. A new quote every 5 minutes
// Common tasks and the minutes that they usually take, by kind: the same list as in the Android widget.
const COMMON = `Self-care|Shower 10|Brush teeth 3|Get dressed 5|Skincare 5|Shave 8|Do hair 10|Wash and dry hair 25|Makeup 15|Trim nails 10|Take a bath 30|Pack a bag 10|Get ready to go out 30|Get ready for bed 15|Take a nap 20
Kitchen|Make coffee 5|Make breakfast 10|Pack lunch 10|Cook dinner 40|Bake 60|Meal prep 90|Plan meals 15|Write a shopping list 10|Empty the dishwasher 5|Load the dishwasher 8|Wash dishes 15|Wipe benches 5|Clean the stovetop 10|Clean the oven 45|Clean the fridge 30
Cleaning|Make the bed 3|Tidy a room 15|Vacuum a room 8|Vacuum the house 30|Sweep 10|Mop floors 25|Dust 15|Clean the toilet 6|Clean the bathroom 25|Clean mirrors 5|Clean windows 40|Change bed sheets 10|Take out the bins 5|Declutter a drawer 15|Declutter a wardrobe 60
Laundry|Start a wash 5|Hang out washing 12|Fold laundry 15|Put clothes away 8|Iron a shirt 5|Iron a pile 45|Hand wash 15|Sew on a button 10
Home and garden|Water plants 10|Mow the lawn 45|Weed a bed 30|Rake leaves 30|Prune a shrub 20|Change a light bulb 5|Hang a picture 15|Small repair 30|Build flat-pack 60|Unblock a drain 20|Wash the car 40|Check tyres 8
Errands|Grocery shop 45|Quick shop 15|Post office 20|Pharmacy 15|Return a parcel 20|Fill up the car 10|Haircut 45|Appointment 60|School run 30|Drop-off or pick-up 20
Admin|Answer an email 5|Clear the inbox 30|Pay a bill 5|Book an appointment 5|Phone call 10|Call a help line 30|Fill in a form 20|Check the budget 20|File papers 20|Tax return 120|Renew a licence 20|Cancel a subscription 8|Plan the day 10|Plan the week 25|Back up files 15|Sort photos 45
Work and study|Write a report 90|Make slides 60|Meeting 30|Meeting notes 15|Read an article 10|Read a chapter 30|Homework 45|Study session 50|Review notes 20|Flashcards 15|Outline an essay 30|Watch a lecture 60|Language lesson 15|Online course 45|Job application 60|Update a resume 45
Family and friends|Text a friend 3|Call family 20|Coffee catch-up 60|Write a card 10|Buy a gift 30|Wrap a gift 10|Plan an outing 20|Play with the kids 30|Help with homework 30|Bath the kids 20|Bedtime story 15|Feed a pet 5|Walk the dog 30|Clean the litter 5
Health and hobbies|Stretch 10|Walk 30|Run 30|Gym session 60|Yoga 30|Bike ride 45|Swim 45|Meditate 10|Journal 10|Read a book 30|Draw or paint 45|Practise music 30|Knit or sew 45|Puzzle 30|Play a game 45|Watch an episode 45`
 .split("\n").map(line => { const [name, ...rest] = line.split("|"); return { name, tasks: rest.map(t => [t.replace(/ \d+$/, ""), +t.match(/\d+$/)[0]]) }; });
const pad = n => String(n).padStart(2, "0"), clock = ms => { const t = Math.max(0, Math.round(ms / 1000)); return (t >= 3600 ? Math.floor(t / 3600) + ":" + pad(Math.floor(t / 60) % 60) : Math.floor(t / 60)) + ":" + pad(t % 60); };
const keep = (map, day) => Object.fromEntries(Object.entries(map ?? {}).filter(([d]) => d > day - 120));   // 120 days of a log by day
const bump = (log, day, i, by = 1) => { const row = [...(log?.[day] ?? [0, 0])]; row[i] = Math.max(0, row[i] + by); return keep({ ...log, [day]: row }, day); };
// The state as it stands at `now`: when the bell rings the task is late and its loss is counted. The clock runs on until I'm finished.
const settle = (s, now, zone) => (s.phase !== "run" || s.hold || s.late || now < s.end ? s : { ...s, late: true, log: bump(s.log, dayOf(s.end, zone), 1) });
// Ends the running task: into the last 20, into the day's time, and as the result that shows. used: seconds, or -1 when it was not finished.
const close = (s, day, at, won, used) => Object.assign(s, { phase: "idle", hold: 0, late: false, log: won ? bump(s.log, day, 0) : s.log,
  spent: keep({ ...s.spent, [day]: (s.spent?.[day] ?? 0) + (used < 0 ? s.est * 60 : used) }, day), tasks: [[s.est, used, won ? 1 : 0, day, s.start, s.task ?? ""], ...(s.tasks ?? [])].slice(0, 20),
  last: { task: s.task ?? "", est: s.est, start: s.start, end: s.end, at, won, fixed: !won, day, used } });
const per = (a, b) => a + (a + b ? " (" + share(a, a + b) + "%)" : "");
const lines = (q, cpl) => q.split(" ").reduce((all, w) => { const l = all[all.length - 1]; if (l !== undefined && (l + " " + w).length <= cpl) all[all.length - 1] = l + " " + w; else all.push(w); return all; }, []);

widget = {
  layout: 2,
  initialState: { phase: "idle", est: FIRST, start: 0, end: 0, hold: 0, late: false, last: null, log: {}, spent: {}, tasks: [], view: "main", span: 7, face: 0, skip: 0, seed: 0, wall: 0, wiped: null, sure: false, task: "", cat: 0 },
  refreshMinutes: 60,
  load(ctx) { Object.assign(ctx.state, settle(ctx.state, ctx.now, ctx.timeZone)); },
  // Pictures ahead, 5 minutes apart at least: the bell, a new quote each 5 minutes, and each midnight a new day's count. The blocks light by themselves.
  timeline(ctx) {
    const s = settle(ctx.state, ctx.now, ctx.timeZone), at = new Set();
    if (s.phase === "run" && !s.hold) for (let k = Math.floor((ctx.now - s.end) / STEP) + 1, n = 0; n < 8; k++, n++) at.add(s.end + k * STEP);
    else if (s.last && !s.last.fixed && s.last.end > ctx.now) at.add(s.last.end);   // till then the undo can take back I'm finished
    const marks = [...at].filter(t => t > ctx.now).sort((a, b) => a - b).slice(0, 30);
    return [...midnights(ctx.now).filter(m => marks.every(t => Math.abs(m.at - t) >= STEP)), ...marks.map(t => ({ at: t, state: {} }))].sort((a, b) => a.at - b.at);
  },
  relevantNow(ctx) { const s = ctx.state; return s.phase === "run" || !!(s.last && ctx.now - s.last.at < STEP); },
  actions: {
    next(ctx) { const s = ctx.state; Object.assign(s, settle(s, ctx.now, ctx.timeZone)); if (s.phase !== "idle") return; if (s.last) s.last.fixed = true;
      Object.assign(s, { phase: "ready", est: FIRST, task: "", wiped: null, view: "main", seed: Math.floor(ctx.now / 1000) % 997 }); },
    less(ctx) { const s = ctx.state; if (s.phase === "ready") s.est = [...LADDER].reverse().find(n => n < s.est) ?? s.est; },
    more(ctx) { const s = ctx.state; if (s.phase === "ready") s.est = LADDER.find(n => n > s.est) ?? s.est; },
    cycle(ctx) { const s = ctx.state; if (s.phase === "ready") s.est = LADDER.find(n => n > s.est) ?? LADDER[0]; },   // small: 1 key that steps up, and after 120 back to 1
    start(ctx) { const s = ctx.state; if (s.phase === "ready") Object.assign(s, { phase: "run", start: ctx.now, end: ctx.now + s.est * 60000, hold: 0, late: false }); },
    pause(ctx) { const s = ctx.state; Object.assign(s, settle(s, ctx.now, ctx.timeZone)); if (s.phase !== "run" || s.late) return;
      if (s.hold) Object.assign(s, { start: s.start + ctx.now - s.hold, end: s.end + ctx.now - s.hold, hold: 0 }); else s.hold = ctx.now; },
    done(ctx) { const s = ctx.state; Object.assign(s, settle(s, ctx.now, ctx.timeZone)); if (s.phase !== "run") return;
      const at = s.hold || ctx.now; close(s, dayOf(ctx.now, ctx.timeZone), at, !s.late && at < s.end, Math.round((at - s.start) / 1000)); },
    stop(ctx) { const s = ctx.state; Object.assign(s, settle(s, ctx.now, ctx.timeZone)); if (s.phase === "run" && s.late) close(s, dayOf(ctx.now, ctx.timeZone), s.end, false, -1); },   // a late task that was not finished
    // Takes back the last tap: a start, the minutes, a reset, or an I'm finished while its clock still runs.
    undo(ctx) { const s = ctx.state; Object.assign(s, settle(s, ctx.now, ctx.timeZone)); const l = s.last, w = s.wiped;
      if (s.phase === "run") { if (!s.late) Object.assign(s, { phase: "ready", hold: 0 }); }
      else if (s.phase === "ready") Object.assign(s, { phase: "idle", task: "" });
      else if (w) Object.assign(s, { log: { ...s.log, [w.day]: w.log }, spent: { ...s.spent, [w.day]: w.spent }, tasks: w.tasks, last: w.last, wiped: null });
      else if (l && !l.fixed && ctx.now < l.end) Object.assign(s, { phase: "run", task: l.task ?? "", est: l.est, start: l.start, end: l.end, hold: 0, late: false, log: bump(s.log, l.day, 0, -1),
        spent: { ...s.spent, [l.day]: Math.max(0, (s.spent?.[l.day] ?? 0) - Math.max(0, l.used ?? 0)) }, tasks: (s.tasks ?? []).slice(1), last: null }); },
    zero(ctx) { const s = ctx.state, day = dayOf(ctx.now, ctx.timeZone); if (s.phase !== "idle") return;   // today's count back to 0. The undo brings it back
      const log = { ...s.log }, spent = { ...s.spent }, tasks = s.tasks ?? []; s.wiped = { day, log: log[day] ?? [0, 0], spent: spent[day] ?? 0, tasks, last: s.last };
      delete log[day]; delete spent[day]; Object.assign(s, { log, spent, tasks: tasks.filter(t => t[3] !== day), last: s.last ? { ...s.last, fixed: true } : null }); },
    history(ctx) { Object.assign(ctx.state, { view: "history", sure: false }); },
    back(ctx) { const s = ctx.state; Object.assign(s, { view: s.view === "times" && s.cat ? "times" : "main", sure: false, cat: 0 }); },
    // Choose task: the kinds of common tasks, then those of 1 kind. A tap on one takes its name and its minutes, which less and more can still change.
    times(ctx, a) { Object.assign(ctx.state, { view: "times", cat: a?.c ?? 0 }); },
    take(ctx, a) { const s = ctx.state, t = COMMON[(s.cat ?? 0) - 1]?.tasks[a?.i]; if (t && s.phase === "ready") Object.assign(s, { task: t[0], est: t[1], view: "main", cat: 0 }); },
    // All the days' counts, times and tasks go, today's too, once a second tap says yes. No undo brings them back.
    erase(ctx, a) { const s = ctx.state; if (a?.yes) Object.assign(s, { log: {}, spent: {}, tasks: [], last: null, wiped: null }); s.sure = a?.yes == null; },
    span(ctx) { ctx.state.span = ctx.state.span === 30 ? 7 : 30; },
    face(ctx) { ctx.state.face = ((ctx.state.face ?? 0) + 1) % FACES; },
    wall(ctx) { ctx.state.wall = ((ctx.state.wall ?? 0) + 1) % WALLS.length; },
    cheer(ctx) { ctx.state.skip = ((ctx.state.skip ?? 0) + 1) % QUOTES.length; },
  },
  leftOut: { small: ["less", "more", "pause", "undo", "stop", "zero", "history", "back", "span", "wall", "face", "cheer", "erase", "times", "take"], medium: ["cycle"], large: ["cycle"], extraLarge: ["cycle"] },
  extraWide: ctx => widget.render(ctx),
  render(ctx) {
    const s = settle(ctx.state, ctx.now, ctx.timeZone), f = ctx.family, today = dayOf(ctx.now, ctx.timeZone), wall = WALLS[(s.wall ?? 0) % WALLS.length];
    const run = s.phase === "run", ready = s.phase === "ready", idle = s.phase === "idle", paused = run && !!s.hold, late = run && !!s.late, live = run && !paused && !late, on = run || ready;
    const last = idle && s.last?.day === today ? s.last : null, [wins, losses] = s.log?.[today] ?? [0, 0];
    const canUndo = run ? !late : ready || !!s.wiped || !!(s.last && !s.last.fixed && ctx.now < s.last.end);
    const T = (v, font, weight = "regular", color = INK, o = {}) => Text(String(v), { font, weight, color, lineLimit: 1, ...o }), G = (v, font = 13, o = {}) => T(v, font, "regular", GRAY, o);
    const main = (label, action, o = {}) => Button({ action }, HStack({ spacing: 6, height: o.h ?? 40, maxWidth: "infinity", background: BTN, clip: "capsule" }, o.icon ? Icon(o.icon, { font: 17, weight: "bold", color: INK }) : null, T(label, 15, "bold")));
    const PLATE = wall.pic ? "#00000052" : BOX, quiet = (label, action, o = {}) => Button({ action, hidden: !!o.hidden, ...(o.args ? { args: o.args } : {}) }, HStack({ spacing: 4, height: 32, padding: { horizontal: o.tight ? 6 : 12 }, background: PLATE, clip: "capsule", border: { color: LINE, width: 1 }, ...(o.wide ? { maxWidth: "infinity" } : o.w ? { width: o.w } : {}) },
      o.icon ? Icon(o.icon, { font: 13, weight: "bold", color: INK }) : null, T(label, 13, "semibold", INK, o.scale ? { minScale: 0.75 } : {})));
    const round = (icon, label, action, hidden = false, o = {}) => Button({ action, hidden }, Icon(icon, { label, font: 17, color: INK, width: 32, height: 32, ...o }));
    const undoKey = late ? round("x", "Not finished", "stop") : round("arrow-bend-up-left", "Undo", "undo", !canUndo), wallKey = round("image-square", "Background: " + wall.name + ". A tap shows the next one", "wall", false, { frameAlign: "trailing" });
    const fits = (text, font, room) => text.length * font * 0.62 <= room;
    // Today's wins and losses, with their shares where they fit.
    const forms = [[per(wins, losses), per(losses, wins)], [wins, losses]], pickForm = (font, room, both) => forms.find(([a, b]) => both ? fits("W: " + a + "  L: " + b, font, room) : fits("W: " + a, font, room) && fits("L: " + b, font, room)) ?? forms[1];
    const tally = (font, room) => { const [a, b] = pickForm(font, room, true); return HStack({ spacing: 4 }, G("W:", font), T(a, font, "semibold", GREEN, { padding: { trailing: 8 } }), G("L:", font), T(b, font, "semibold", RED)); };
    const tallyStack = (font, room) => { const [a, b] = pickForm(font, room, false); return VStack({ align: "leading", spacing: 4 }, HStack({ spacing: 4 }, G("W:", font, { width: 18, frameAlign: "leading" }), T(a, font, "semibold", GREEN)), HStack({ spacing: 4 }, G("L:", font, { width: 18, frameAlign: "leading" }), T(b, font, "semibold", RED))); };
    // The hero: the time left (live), over (late), paused, the minutes to set, or the last result.
    const word = live ? "left" : late ? "over" : paused ? "paused" : "";
    const clockText = font => live ? Text({ timerInterval: [s.start, s.end], countsDown: true, font, weight: "bold", monospacedDigit: true, color: INK, lineLimit: 1, fixedSize: true })
      : late ? Text({ date: s.end, style: "timer", font, weight: "bold", monospacedDigit: true, color: RED, lineLimit: 1, minScale: 0.5, maxWidth: "infinity", frameAlign: "leading" }) : T(clock(s.end - s.hold), font, "bold", INK, { monospacedDigit: true });
    const timeRow = font => late || (live && s.est >= 60) ? clockText(Math.min(font, s.est >= 60 ? 28 : font)) : HStack({ spacing: 4, align: "lastTextBaseline" }, clockText(s.est >= 60 ? Math.min(font, 28) : font), G(word, font > 28 ? 15 : 13, { fixedSize: true }));
    const result = (font, room = 999) => { const text = last ? (last.won ? "Made it!" : "Too slow!") : fits("No task yet", font, room) ? "No task yet" : "No task", size = fits(text, font, room) ? font : 20;
      return T(text, size, "bold", last ? (last.won ? GREEN : RED) : INK); };
    const meta = last ? (last.used >= 0 ? "Done in " + clock(last.used * 1000) + " of " + last.est + " min" : "Not finished in " + last.est + " min") : "Next task sets the minutes", brief = last ? (last.used >= 0 ? "Done in " + clock(last.used * 1000) : "Not finished") : "";
    const minutes = font => T(s.est + " min", font, "bold", INK, { contentTransition: "numericText" });
    const steps = (gap, icons) => HStack({ spacing: gap }, quiet(icons ? "less" : "\u2212 less", "less", { icon: icons ? "minus" : null, wide: true, tight: true }), quiet(icons ? "more" : "+ more", "more", { icon: icons ? "plus" : null, wide: true, tight: true }));
    const choose = name => quiet(name || "Choose task", "times", { icon: name ? null : "timer", wide: true, scale: true });   // medium has no other place for the name of a chosen task than this key
    const pauseKey = late ? HStack({ spacing: 6, height: 32 }, Icon("warning", { font: 15, color: RED }), T("Over time", 15, "semibold", RED)) : quiet(paused ? "Continue" : "Pause", "pause", { icon: paused ? "play" : "pause", w: 108 });
    // The round picture and the quote that comes from it. A tap on the picture shows the next one, on the quote another quote. The quote changes every 5 minutes too.
    const turn = run ? Math.max(0, Math.floor(((s.hold || ctx.now) - s.end) / STEP) + 24) : 0, nth = (s.seed ?? 0) + turn * 7 + (s.skip ?? 0) * 11;
    const talk = (room, most, font, d = 40) => { const cpl = Math.floor((room - d - 30) / (font * 0.6)), ok = QUOTES.filter(q => lines(q, cpl).length <= most), q = ok.length ? ok[nth % ok.length] : "Keep going.";
      return HStack({ spacing: 0, align: "center", width: room }, Button({ action: "face" }, Image(faceOf(s.face ?? 0), { mode: "fill", width: d, height: d, clip: "circle", label: "Picture " + ((s.face ?? 0) % FACES + 1) + " of " + FACES + ". A tap shows the next one" })),
        Button({ action: "cheer" }, HStack({ spacing: 0, width: room - d, height: Math.max(d, Math.ceil(most * font * 1.2 + 3 * (most - 1) + 10)) }, Rectangle({ fill: BAND, width: 9, height: 9, rotation: 45, margin: { leading: 4, trailing: -5 } }),
          Text(lines(q, cpl).join("\n"), { font, weight: "medium", color: ON_BAND, lineLimit: most, padding: { horizontal: 10, vertical: 4 }, minHeight: 32, background: BAND, cornerRadius: 12, label: q + ". A tap shows another" }), Spacer({ minLength: 0 })))); };
    // The bar: blocks in a dark frame, lit whole, one more at each step of the time. It shows from the start on: before it, its room stays free. With no task its blocks are pale.
    const bar = (w, h) => { const inset = Math.round(h * 0.16), bh = h - 2 * inset - 2, bw = Math.min(bh, Math.floor((w - 2 * inset - 2 - (N - 1) * 3) / N)), B = (s.end - s.start) / (N - 1), at = s.hold || ctx.now;
      const frame = { width: w, height: h, background: idle ? "#05070D4D" : wall.bar ?? "#05070D", cornerRadius: Math.round(h * 0.22), border: { color: idle ? "#9BA1AB66" : "#9BA1AB", width: 1.5 } };
      if (ready) return Rectangle({ fill: "clear", width: w, height: h });
      const block = i => { const due = Math.round(s.start + i * B);
        if (live) return ZStack({ width: bw, height: bh, cornerRadius: 2 }, Progress({ timerInterval: [due - 1000, due], tint: "#8FA3FF", width: bw, scale: bh / 3 }), Rectangle({ fill: SHEEN, width: bw, height: bh }));   // the bar is about 4 high: drawn larger than the block, so the cut leaves it square
        return RoundedRectangle({ radius: 2, width: bw, height: bh, fill: idle ? "#FFFFFF1F" : late ? OVER : at >= due - 500 ? BLOCK : "#FFFFFF1F" }); };
      return HStack({ ...frame, spacing: 0, padding: { horizontal: inset + 1 }, label: idle ? "The time bar, empty with no task" : "Time used, in blocks" }, Array.from({ length: N }, (_, i) => [i ? Spacer({ minLength: 0 }) : null, block(i)])); };
    // The last days: a dot on the base line for a day with no task, and from it a bar of the tasks in time (green) over those that were late (red).
    const span = s.span === 30 ? 30 : 7, days = daysFrom(today - span + 1, span), sum = days.reduce((t, d) => { const [a, b] = s.log?.[d] ?? [0, 0]; return { a: t.a + a, b: t.b + b, sec: t.sec + (s.spent?.[d] ?? 0) }; }, { a: 0, b: 0, sec: 0 });
    const strip = (w, h) => { const n = days.length, col = Math.floor(w / n), cw = Math.max(4, Math.min(16, col - 3)), top = Math.max(1, ...days.map(d => (s.log?.[d] ?? [0, 0]).reduce((x, y) => x + y, 0))), unit = (h - cw) / top;
      return ZStack({ label: count(sum.a + sum.b, "task") + " in the last " + span + " days, " + sum.a + " in time, " + sum.b + " late" }, HStack({ spacing: 0, width: w, align: "bottom" }, days.map(d => { const [a, b] = s.log?.[d] ?? [0, 0];
        return [VStack({ spacing: 4, width: col }, VStack({ spacing: 0, width: cw, height: h }, Spacer({ minLength: 0 }), a ? Capsule({ fill: GREEN, width: cw, height: Math.max(cw, a * unit) }) : null,
          b ? Capsule({ fill: RED, width: cw, height: Math.max(cw, b * unit) }) : null, a + b ? null : Circle({ fill: d === today ? INK : "#FFFFFF4D", width: cw, height: cw })),
          span === 7 ? G(sayDay(d, ctx.locale, { weekday: col < 36 ? "narrow" : "short" }), 13, d === today ? { color: INK, weight: "semibold" } : {}) : null)]; }))); };
    const hours = sec => sec < 3570 ? Math.round(sec / 60) + "min" : (sec / 3600).toFixed(1) + " hours";   // 34min, 1.1 hours
    const stat = (label, value) => VStack({ align: "leading", spacing: 2, maxWidth: "infinity", frameAlign: "leading" }, G(label, 13), T(value, 15, "semibold"));
    const stats = HStack({ spacing: 8 }, stat("Tasks", sum.a + sum.b), stat("In time", sum.a + sum.b ? share(sum.a, sum.a + sum.b) + "%" : "0%"), stat("Time", hours(sum.sec)));
    // The pink key with the bin: Delete all data. With no room for the words, the bin alone.
    const bin = words => Button({ action: "erase" }, HStack({ spacing: 4, height: 32, ...(words ? { padding: { horizontal: 10 } } : { width: 32 }), background: "#FF8A8A4D", clip: "capsule" },
      Icon("trash", { font: 15, color: "#FFD9D9", ...(words ? {} : { label: "Delete all data" }) }), words ? T("Delete all data", 13, "semibold", "#FFD9D9") : null));
    const head = (title, w, withBin) => HStack({ spacing: 8, height: 32, width: w }, round("caret-left", "Back", "back"), T(title, 17, "semibold", INK, { maxWidth: "infinity", frameAlign: "leading" }), withBin ? bin(false) : null, quiet(span === 7 ? "30 days" : "7 days", "span", { w: 76 }));
    // After a tap on the bin: the question, in the head's place, with the No first. Yes deletes every day.
    const ask = w => VStack({ align: "leading", spacing: 8, width: w }, T("This will delete all historical data and can not be reversed. Are you sure?", 15, "regular", INK, { lineLimit: 4, maxWidth: "infinity", frameAlign: "leading" }),
      HStack({ spacing: 8 }, quiet("Cancel", "erase", { wide: true, args: { yes: 0 } }), quiet("Yes, delete all", "erase", { wide: true, args: { yes: 1 } })));
    // Completed tasks under their dates, the newest day first. Under each day a line and its total, below the column of times. Whole days only, 40 rows at most.
    const spentOn = t => t[1] < 0 ? t[0] * 60 : t[1], listed = []; for (const d of [...new Set((s.tasks ?? []).map(t => t[3]))]) { const mine = s.tasks.filter(t => t[3] === d); if (listed.length + mine.length + 2 > 40) break;
      listed.push({ day: d }, ...mine, { sum: mine.reduce((n, t) => n + spentOn(t), 0) }); }
    const row = (t, hgt) => { if (t.day != null) return HStack({ height: hgt, maxWidth: "infinity", align: "bottom" }, T(sayDay(t.day, ctx.locale), 13, "semibold", GRAY, { maxWidth: "infinity", frameAlign: "leading", padding: { bottom: 4 } }));
      if (t.sum != null) return VStack({ align: "trailing", spacing: 4, height: hgt, maxWidth: "infinity", frameAlign: "topTrailing" }, Rectangle({ fill: "#FFFFFF73", width: 104, height: 1 }), T("Total: " + hours(t.sum), 13, "semibold"));
      const [est, used, won, , start, name] = t, ink = won ? GREEN : RED;
      if (name) return HStack({ spacing: 6, height: hgt, maxWidth: "infinity" }, Icon(won ? "check" : "x", { font: 15, weight: "bold", color: ink, width: 18, label: won ? "Made it" : "Too slow" }), T(name, 13, "semibold", INK, { maxWidth: "infinity", frameAlign: "leading" }), G(used >= 0 ? hours(used) + " of " + est + "min" : "Not done, " + est + "min", 13, { monospacedDigit: true }));
      return HStack({ spacing: 8, height: hgt, maxWidth: "infinity" }, T(won ? "Made it" : "Too slow", 15, "semibold", won ? GREEN : RED, { width: 80, frameAlign: "leading" }),
        G(formatOf(ctx.locale, { hour: "numeric", minute: "2-digit", hour12: ctx.units?.hours !== 24, timeZone: ctx.timeZone }).format(new Date(start)), 13, { width: 62, frameAlign: "leading" }),
        G(used >= 0 ? hours(used) + " of " + est + "min" : "Not done, " + est + "min", 13, { monospacedDigit: true, maxWidth: "infinity", frameAlign: "trailing" })); };
    const list = (w, k) => listed.length ? List({ id: "tasks", spacing: 0 }, Header({ height: 32, spacing: 8 }, T("Completed tasks", 15, "semibold", INK, { maxWidth: "infinity", frameAlign: "leading", minScale: 0.8 }), s.sure ? null : bin(false)), listed.map(t => row(t, k)))
      : VStack({ spacing: 6, ...FULL }, HStack({ spacing: 8, height: 32 }, T("No tasks yet", 15, "semibold", INK, { maxWidth: "infinity", frameAlign: "leading" }), s.sure ? null : bin(true)), Spacer({ minLength: 0 }),
        Icon("flag-checkered", { font: 28, style: "duotone", color: INK, fill: BTN }), G("Your finished tasks show here", 15), Spacer({ minLength: 0 }));
    const panel = (w, h, title) => VStack({ align: "leading", spacing: 10, width: w }, title ? T(span === 7 ? "Last 7 days" : "Last 30 days", 15, "semibold") : null, stats, strip(w, h));
    // The ground: the color, its shading, and the picture over it, from edge to edge. The words stand 20 inside.
    const root = (...kids) => ZStack({ fullBleed: true, padding: 0, ...FULL, containerBackground: { linear: [wall.ground, wall.ground] }, tint: BTN, color: INK, lineGap: 3 },
      wall.fill ? Rectangle({ fill: wall.fill, ...FULL }) : null, wall.pic ? Image(wall.pic, { mode: "fill", width: ctx.width, height: ctx.height }) : null, VStack({ padding: 20, spacing: 0, ...FULL }, kids));
    // Large: the whole game in 1 column. Also the top of extra large, and the left of the wide iPad size.
    const big = w => VStack({ align: "leading", spacing: 6, width: w, height: 318 },
      HStack({ spacing: 0, height: 32 }, T((on ? s.task : last?.task) || "Grand Task Auto", 17, "semibold", INK, { maxWidth: "infinity", frameAlign: "leading", minScale: 0.7 }), undoKey, wallKey), tally(15, w),
      run ? timeRow(48) : ready ? minutes(48) : result(34), idle ? G(meta, 15) : null, Spacer({ minLength: 0 }),
      on ? talk(w, 2, 15, 44) : VStack({ spacing: 8 }, quiet("Reset count", "zero", { wide: true }), quiet("Historical data", "history", { wide: true })),
      ready ? HStack({ height: 40, spacing: 0 }, steps(8, true)) : bar(w, 40), ready ? choose() : run ? HStack({ spacing: 0 }, pauseKey, Spacer({ minLength: 0 })) : null,
      main(idle ? "Next task" : ready ? "Start" : "I'm finished", idle ? "next" : ready ? "start" : "done", { icon: ready ? "play" : null, h: 44 }));
    const view = s.view === "history" && f !== "small", note = () => G("Count is saved and reset daily at 24:00 hrs", 13, { maxWidth: "infinity", frameAlign: "leading" });   // the first line of the history
    // The list of common tasks, on the pages of a List. Medium: 2 in a row, each name over its minutes.
    const c = COMMON[(s.cat ?? 0) - 1], timing = s.view === "times" && ready && f !== "small", timesList = k => { const two = f === "medium", each = c ? c.tasks : COMMON;
      const cell = (t, i) => Button(c ? { action: "take", args: { i } } : { action: "times", args: { c: i + 1 } }, c ? (two ? VStack({ align: "leading", spacing: 2, height: k, maxWidth: "infinity", frameAlign: "leading" }, T(t[0], 13, "semibold", INK, { minScale: 0.8 }), G(t[1] + " min", 13)) : HStack({ spacing: 8, height: k, maxWidth: "infinity" }, T(t[0], 15, "regular", INK, { maxWidth: "infinity", frameAlign: "leading" }), G(t[1] + " min", 15, { monospacedDigit: true })))
        : HStack({ spacing: 8, height: k, maxWidth: "infinity" }, T(t.name, two ? 13 : 15, two ? "semibold" : "regular", INK, { maxWidth: "infinity", frameAlign: "leading" }), two ? null : Icon("caret-right", { font: 15, color: GRAY })));
      return List({ id: "times" + (s.cat ?? 0), spacing: 0 }, Header({ height: 32, spacing: 8 }, round("caret-left", "Back", "back"), T(c ? c.name : "Common tasks", 15, "semibold", INK, { maxWidth: "infinity", frameAlign: "leading", minScale: 0.7 })),
        two ? Array.from({ length: Math.ceil(each.length / 2) }, (_, r) => HStack({ spacing: 12, height: k, maxWidth: "infinity" }, cell(each[2 * r], 2 * r), each[2 * r + 1] ? cell(each[2 * r + 1], 2 * r + 1) : Spacer({ minLength: 0 }))) : each.map(cell)); };
    if (timing && f !== "extraWide") return root(timesList(f === "medium" ? 45 : 40));
    if (f === "small") return root(VStack({ align: "leading", spacing: 0, ...FULL }, idle ? null : G(live ? "Time left" : late ? "Over time" : paused ? "Paused" : "New task", 13),
      run ? (live ? Text({ timerInterval: [s.start, s.end], countsDown: true, font: 34, weight: "bold", monospacedDigit: true, color: INK, lineLimit: 1, minScale: 0.6 }) : clockText(34)) : ready ? minutes(34) : result(17), idle && last ? G(brief, 15) : null,
      HStack({ spacing: 8, padding: { top: 8 } }, T("W: " + wins, 15, "semibold", GREEN), T("L: " + losses, 15, "semibold", RED)), Spacer({ minLength: 0 }),
      ready ? HStack({ spacing: 8 }, main("Start", "start"), Button({ action: "cycle" }, Icon("plus", { label: "More time", font: 17, weight: "bold", color: INK, width: 40, height: 40, background: BOX, clip: "circle" })))
        : main(idle ? "Next task" : "Finished", idle ? "next" : "done")));
    if (f === "medium") {
      const L = 138, R = 302 - L - 12;
      if (view && s.sure) return root(ask(302), Spacer({ minLength: 0 }));
      if (view) return root(head(span === 7 ? "Last 7 days" : "Last 30 days", 302, true), note(), Spacer({ minLength: 0 }), HStack({ spacing: 16, align: "bottom" }, strip(186, 52), VStack({ align: "leading", spacing: 4, maxWidth: "infinity" },
        G("Tasks " + (sum.a + sum.b), 13), G("In time " + (sum.a + sum.b ? share(sum.a, sum.a + sum.b) : 0) + "%", 13), G("Time " + hours(sum.sec), 13))));
      const col = { align: "leading", spacing: 0, width: L, maxHeight: "infinity" }, gap = n => Spacer({ minLength: n });
      const left = idle ? VStack(col, G(last?.task || "Grand Task Auto", 15, { minScale: 0.7 }), result(28, L), last ? G(brief, 13) : null, gap(4), main("Next task", "next"))
        : ready ? VStack(col, minutes(34), gap(6), steps(6, false), gap(6), main("Start", "start", { icon: "play", h: 36 }))
        : VStack(col, s.task ? T(s.task, 13, "semibold", INK, { minScale: 0.7 }) : null, timeRow(s.task ? 24 : 28), gap(2), pauseKey, gap(2), main(fits("I'm finished", 15, L - 24) ? "I'm finished" : "Finished", "done", s.task ? { h: 36 } : {}));
      const right = VStack({ spacing: 0, width: R, maxHeight: "infinity" }, HStack({ spacing: 0, height: 36 }, tallyStack(13, R - 72), Spacer({ minLength: 0 }), undoKey, wallKey), gap(4),
        idle ? HStack({ spacing: 8 }, quiet("Reset", "zero", { wide: true }), quiet("History", "history", { wide: true })) : talk(R, 2, 13), gap(4), ready ? choose(s.task) : bar(R, 32));
      return root(HStack({ spacing: 12, ...FULL, align: "top" }, left, right));
    }
    if (f === "extraWide") return root(HStack({ spacing: 32, align: "top", ...FULL }, view ? VStack({ align: "leading", spacing: 12, width: 335 }, s.sure ? ask(335) : [head(span === 7 ? "Last 7 days" : "Last 30 days", 335), note(), stats], strip(335, 150)) : big(335),
      VStack({ spacing: 12, width: 335, maxHeight: "infinity" }, view ? list(335, 36) : timing ? timesList(40) : panel(335, 210, true))));
    const sums = G(count(sum.a + sum.b, "task") + " \u00b7 " + (sum.a + sum.b ? share(sum.a, sum.a + sum.b) : 0) + "% in time \u00b7 " + hours(sum.sec), 13);
    if (view) return root(s.sure ? ask(302) : head(span === 7 ? "Last 7 days" : "Last 30 days", 302),   // with the question up, the large size gives the days' room to the list
      VStack({ align: "leading", spacing: 8, padding: { top: 4 } }, s.sure ? null : note(), f === "extraLarge" && !s.sure ? stats : null, f === "extraLarge" || !s.sure ? strip(302, f === "extraLarge" ? 190 : 52) : null, f === "extraLarge" || s.sure ? null : sums),
      VStack({ spacing: 0, padding: { top: 4 }, ...FULL }, list(302, 32)));
    if (f === "extraLarge") return root(big(302), Spacer({ minLength: 0 }), panel(302, 84, true));
    return root(big(302));
  },
  // The Lock Screen: the time left while a task runs, else today's wins and losses.
  lockScreen: {
    circular: ctx => { const s = settle(ctx.state, ctx.now, ctx.timeZone), [w, l] = s.log?.[dayOf(ctx.now, ctx.timeZone)] ?? [0, 0];
      return s.phase === "run" && !s.hold && !s.late ? VStack({ spacing: 0 }, Icon("timer", { font: 15 }), Text({ timerInterval: [s.start, s.end], countsDown: true, font: 15, weight: "semibold", monospacedDigit: true, lineLimit: 1, minScale: 0.6 }))
        : VStack({ spacing: 0 }, Icon("flag-checkered", { font: 15 }), Text(w + "–" + l, { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => { const s = settle(ctx.state, ctx.now, ctx.timeZone), [w, l] = s.log?.[dayOf(ctx.now, ctx.timeZone)] ?? [0, 0], live = s.phase === "run" && !s.hold && !s.late;
      return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Grand Task Auto", { font: 15, weight: "semibold", lineLimit: 1 }),
        live ? HStack({ spacing: 4 }, Text({ timerInterval: [s.start, s.end], countsDown: true, font: 15, monospacedDigit: true, lineLimit: 1, fixedSize: true }), Text("left", { font: 15, color: "secondary" })) : Text(s.late ? "Over time" : s.hold ? "Paused" : w + " made it, " + l + " too slow", { font: 15, lineLimit: 1, minScale: 0.6 }),
        live ? Progress({ timerInterval: [s.start, s.end] }) : Text("Today", { font: 15, color: "secondary", lineLimit: 1 })); },
    inline: ctx => { const s = settle(ctx.state, ctx.now, ctx.timeZone), [w, l] = s.log?.[dayOf(ctx.now, ctx.timeZone)] ?? [0, 0];
      return s.phase === "run" && !s.hold && !s.late ? HStack(Text("Task"), Text({ date: s.end, style: "timer" })) : Text(w + " made it, " + l + " too slow"); },
  },
};
