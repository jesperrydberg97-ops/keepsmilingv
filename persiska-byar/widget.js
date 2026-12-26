// Persiska byar: a village game that teaches spoken (Tehran) Persian through answer choices.
// Every phrase stands in P: [latin letters, Persian script, Swedish].
const P = {
  salam: ["salâm!", "سلام!", "hej!"], khubi: ["khubi?", "خوبی؟", "mår du bra?"], khubam: ["khubam", "خوبم", "jag mår bra"],
  esmet: ["esmet chiye?", "اسمت چیه؟", "vad heter du?"], kim: ["esmam Kim-e", "اسمم کیمه", "jag heter Kim"],
  baladi: ["farsi baladi?", "فارسی بلدی؟", "kan du persiska?"], yekam: ["ye kam", "یه کم", "lite grann"],
  ahl: ["ahl-e kojâyi?", "اهل کجایی؟", "varifrån är du?"], sued: ["ahl-e Suedam", "اهل سوئدم", "från Sverige"],
  chay: ["befarmâ, chây!", "بفرما، چای!", "varsågod, te!"], merci: ["merci", "مرسی", "tack"],
  chi: ["chi mikhây?", "چی می‌خوای؟", "vad vill du ha?"], nun: ["ye nun mikhâm", "یه نون می‌خوام", "ett bröd, tack"],
  chand: ["chand tâ?", "چند تا؟", "hur många?"], dota: ["do tâ", "دو تا", "två stycken"], sib: ["se tâ sib", "سه تا سیب", "tre äpplen"],
  mikhori: ["chây mikhori?", "چای می‌خوری؟", "vill du ha te?"], aremerci: ["âre, merci", "آره، مرسی", "ja, tack"],
  sad: ["sad toman", "صد تومن", "hundra toman"], gerun: ["gerune!", "گرونه!", "det är dyrt!"],
  dige: ["dige chi?", "دیگه چی؟", "något mer?"], hamin: ["hamin", "همین", "det var allt"],
  bale: ["befarmâyid?", "بفرمایید؟", "vad kan jag göra?"], maryam: ["Maryam kojâst?", "مریم کجاست؟", "var är Maryam?"],
  rast: ["bepich râst", "بپیچ راست", "sväng höger"], chap: ["bepich chap", "بپیچ چپ", "sväng vänster"], rakt: ["mostaghim boro", "مستقیم برو", "gå rakt fram"],
  bageri: ["kenâr-e nunvâyi", "کنار نونوایی", "bredvid bageriet"], fahmidi: ["fahmidi?", "فهمیدی؟", "förstod du?"], dobare: ["dobâre begu", "دوباره بگو", "säg det igen"],
  kiye: ["kiye?", "کیه؟", "vem är det?"], manam: ["manam, Kim", "منم، کیم", "det är jag, Kim"],
  goshnate: ["goshnate?", "گشنته؟", "är du hungrig?"], goshname: ["âre, goshname", "آره، گشنمه", "ja, jag är hungrig"],
  madar: ["in mâdarame", "این مادرمه", "det är min mamma"], khahar: ["in khâharame", "این خواهرمه", "det är min syster"],
  mazze: ["khoshmazast?", "خوشمزه‌ست؟", "är det gott?"], kheyli: ["âre, kheyli!", "آره، خیلی!", "ja, väldigt!"],
  name: ["nâme dâri?", "نامه داری؟", "har du ett brev?"], daram: ["âre, dâram", "آره، دارم", "ja, det har jag"],
};
// card: say (what the stranger says), ans + bad (Persian answers) or sv (Swedish answers, the first is right), need (the same phrase from memory, at the gate)
const TURN = ["Sväng höger", "Sväng vänster", "Gå rakt fram"], KIN = ["Mamman", "Systern", "Pappan"];
const VILLAGES = [
  { word: ["rud", "رود", "flod"], name: "Rud", learn: "Hälsa och presentera dig", title: "Ta brevet till Maryam", text: "Fråga dig fram i fyra byar. I Rud lär du dig hälsa.", folk: ["Ali", "Nasrin", "Omid"], boss: "Vakten",
    cards: [
      { say: "salam", ans: "salam", bad: ["yekam", "kim", "sued"], need: ["Säg hej till vakten", "salam"] },
      { say: "khubi", ans: "khubam", bad: ["kim", "sued", "yekam"], need: ["Fråga hur vakten mår", "khubi"] },
      { say: "esmet", ans: "kim", bad: ["khubam", "yekam", "merci"], need: ["Fråga vad vakten heter", "esmet"] },
      { say: "baladi", ans: "yekam", bad: ["kim", "sued", "salam"], need: ["Säg att du kan lite", "yekam"] },
      { say: "ahl", ans: "sued", bad: ["yekam", "khubam", "kim"], need: ["Fråga varifrån vakten är", "ahl"] },
      { say: "chay", ans: "merci", bad: ["kim", "sued", "salam"], need: ["Tacka vakten för teet", "merci"] }],
    last: r => { const c = 1 + r(4), all = ["Hur mår du?", "Vad heter du?", "Kan du persiska?", "Varifrån är du?"]; return { ask: "Vad undrar vakten?", say: P[VILLAGES[0].cards[c].say], sv: [all[c - 1], all[c % 4], all[(c + 1) % 4]], back: [c] }; } },
  { word: ["bâzâr", "بازار", "basar"], name: "Bâzâr", learn: "Handla och räkna", title: "Maryam gick till basaren", text: "Lär dig handla, så börjar folk prata.", folk: ["Hasan", "Zari", "Parviz"], boss: "Handlaren",
    cards: [
      { say: "chi", ans: "nun", bad: ["khubam", "kim", "gerun"], need: ["Be om ett bröd", "nun"] },
      { say: "chand", ans: "dota", bad: ["gerun", "khubam", "salam"], need: ["Fråga hur många", "chand"] },
      { say: "sib", ask: "Vad lägger du i påsen?", sv: ["Tre äpplen", "Två äpplen", "Tre bröd"], need: ["Säg tre äpplen", "sib"] },
      { say: "mikhori", ans: "aremerci", bad: ["gerun", "kim", "sued"], need: ["Tacka ja", "aremerci"] },
      { say: "sad", ans: "gerun", bad: ["khubam", "kim", "sued"], need: ["Säg att det är dyrt", "gerun"] },
      { say: "dige", ans: "hamin", bad: ["khubam", "sued", "salam"], need: ["Säg att det var allt", "hamin"] }],
    last: r => { const n = r(2), t = r(2), num = [["do", "دو", "Två"], ["se", "سه", "Tre"]], it = [["nun", "نون", "bröd"], ["sib", "سیب", "äpplen"]], sv = (a, b) => num[a][2] + " " + it[b][2];
      return { ask: "Vad ska du hämta?", say: [num[n][0] + " tâ " + it[t][0] + " mikhâm", num[n][1] + " تا " + it[t][1] + " می‌خوام", "jag vill ha " + sv(n, t).toLowerCase()], sv: [sv(n, t), sv(1 - n, t), sv(n, 1 - t)], back: [1, 2] }; } },
  { word: ["kuh", "کوه", "berg"], name: "Kuh", learn: "Fråga om vägen", title: "Hon bor uppe i bergen", text: "Lär dig fråga om vägen till huset.", folk: ["Kâzem", "Mahin", "Yunes"], boss: "Herden",
    cards: [
      { say: "bale", ans: "maryam", bad: ["gerun", "yekam", "dota"], need: ["Fråga var Maryam är", "maryam"] },
      { say: "rast", ask: "Vart går du?", sv: TURN, need: ["Visa vägen: höger", "rast"] },
      { say: "chap", ask: "Vart går du?", sv: [TURN[1], TURN[0], TURN[2]], need: ["Visa vägen: vänster", "chap"] },
      { say: "rakt", ask: "Vart går du?", sv: [TURN[2], TURN[0], TURN[1]], need: ["Visa vägen: rakt fram", "rakt"] },
      { say: "bageri", ask: "Var ligger huset?", sv: ["Vid bageriet", "Vid moskén", "Vid tehuset"], need: ["Säg: bredvid bageriet", "bageri"] },
      { say: "fahmidi", ans: "dobare", bad: ["gerun", "dota", "sued"], need: ["Be att få höra igen", "dobare"] }],
    last: r => { const t = r(2), first = r(2), turn = [P.rast, P.chap][t], side = ["höger", "vänster"], pair = first ? [turn, P.rakt] : [P.rakt, turn], sv = (a, f) => (f ? side[a][0].toUpperCase() + side[a].slice(1) + ", sen rakt" : "Rakt, sen " + side[a]);
      return { ask: "Hur går du?", say: [pair[0][0] + ", " + pair[1][0], pair[0][1] + "، " + pair[1][1], pair[0][2] + ", " + pair[1][2]], sv: [sv(t, first), sv(1 - t, first), sv(t, 1 - first)], back: [1 + t, 3] }; } },
  { word: ["bâgh", "باغ", "trädgård"], name: "Bâgh", learn: "Vara gäst hos familjen", title: "Du är framme vid huset", text: "Bli insläppt och lämna brevet.", folk: ["Dâvud", "Shirin", "Yusef"], boss: "Maryam",
    cards: [
      { say: "kiye", ans: "manam", bad: ["gerun", "dobare", "hamin"], need: ["Säg att det är du", "manam"] },
      { say: "goshnate", ans: "goshname", bad: ["manam", "daram", "dota"], need: ["Säg att du är hungrig", "goshname"] },
      { say: "madar", ask: "Vem är det?", sv: KIN, need: ["Presentera din mamma", "madar"] },
      { say: "khahar", ask: "Vem är det?", sv: [KIN[1], KIN[0], KIN[2]], need: ["Presentera din syster", "khahar"] },
      { say: "mazze", ans: "kheyli", bad: ["manam", "daram", "dobare"], need: ["Säg: ja, väldigt!", "kheyli"] },
      { say: "name", ans: "daram", bad: ["goshname", "manam", "gerun"], need: ["Säg att du har det", "daram"] }],
    last: r => { const t = r(2), who = [["mâdaram", "مادرم", "min mamma"], ["khâharam", "خواهرم", "min syster"]][t]; return { ask: "Vem ska få brevet?", say: ["nâme-ro bede be " + who[0], "نامه رو بده به " + who[1], "ge brevet till " + who[2]], sv: [KIN[t], KIN[1 - t], KIN[2]], back: [2 + t, 5] }; } },
];

// THE GAME. s.queue: cards still to talk through, as village * 10 + card. s.lit: the phrases of this village that sat without help.
const rnd = s => n => (s.seed = (s.seed * 16807) % 2147483647) % n;
const mix = (s, list) => { const r = rnd(s), a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = r(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function lay(s, card, right, wrong) {   // 1 right answer and 2 wrong ones, in a new order each time. duo: the 2 that the small widget shows
  const opts = mix(s, [right, ...mix(s, wrong).slice(0, 2)]), ok = opts.indexOf(right), duo = [ok, (ok + 1 + rnd(s)(2)) % 3].sort((a, b) => a - b);
  s.card = { ...card, opts: opts.map(o => (Array.isArray(o) ? o : [o])), ok, duo }; s.pick = null; s.hint = false;
}
function deal(s) {
  const V = VILLAGES[s.v];
  if (s.phase === "talk") {
    const id = s.queue[0], c = VILLAGES[Math.floor(id / 10)].cards[id % 10], base = { id, who: id % 3, ask: c.ask ?? "Vad svarar du?", say: P[c.say] };
    return c.sv ? lay(s, base, c.sv[0], c.sv.slice(1)) : lay(s, base, P[c.ans], c.bad.map(k => P[k]));
  }
  if (s.gate === 2) { const g = V.last(rnd(s)); return lay(s, { who: 3, ask: g.ask, say: g.say, back: g.back }, g.sv[0], g.sv.slice(1)); }
  const c = mix(s, [0, 1, 2, 3, 4, 5]).find(i => i !== s.used), [need, key] = V.cards[c].need;
  s.used = c;
  lay(s, { who: 3, ask: "Vad säger du?", need, back: [c] }, P[key], V.cards.filter((_, i) => i !== c).map(o => P[o.need[1]]));
}
const right = s => s.pick !== null && s.pick === s.card.ok;
const actions = {
  help(ctx) { const s = ctx.state; if (s.phase === "talk" && s.pick === null) s.hint = true; },
  answer(ctx, args) {
    const s = ctx.state; if (!s.card || s.pick !== null) return;
    s.pick = args.i;
    if (s.phase === "talk" && right(s) && !s.hint && Math.floor(s.card.id / 10) === s.v) s.lit = s.lit.map((x, i) => (i === s.card.id % 10 ? 1 : x));
  },
  next(ctx) {
    const s = ctx.state, V = s.v * 10;
    if (s.phase === "end") { Object.assign(s, { v: 0, phase: "trip", lit: [0, 0, 0, 0, 0, 0], card: null, pick: null, hint: false }); return; }
    if (s.phase === "trip") {
      s.seed = (s.seed + (Math.floor(ctx.now) % 1000003)) % 2147483646 + 1;
      s.queue = [0, 1, 2, 3, 4, 5].map(i => V + i);
      if (s.v) { const old = mix(s, Array.from({ length: s.v * 6 }, (_, i) => Math.floor(i / 6) * 10 + i % 6)); s.queue.splice(4, 0, old[0]); s.queue.splice(2, 0, old[1]); }   // 2 phrases from earlier villages come back
      s.phase = "talk"; s.used = -1; return deal(s);
    }
    if (s.pick === null) return;
    if (s.phase === "talk") {
      const id = s.queue.shift();
      if (!right(s) || s.hint) s.queue.splice(2, 0, id);   // missed, or right with help: it comes back after 2 others
      if (!s.queue.length) { s.phase = "gate"; s.gate = 0; }
      return deal(s);
    }
    if (!right(s)) { const back = s.card.back; s.lit = s.lit.map((x, i) => (back.includes(i) ? 0 : x)); s.queue = back.map(i => V + i); s.phase = "talk"; return deal(s); }   // the gate stays shut: practise what was missed
    s.gate += 1;
    if (s.gate < 3) return deal(s);
    s.card = null; s.pick = null; s.gate = 0;
    if (s.v === 3) { s.phase = "end"; return; }
    s.v += 1; s.lit = [0, 0, 0, 0, 0, 0]; s.phase = "trip";
  },
};

// THE LOOK. Persian blue at dusk, turquoise houses, a warm window for each phrase that sits.
const FULL = { maxWidth: "infinity", maxHeight: "infinity" }, WIDE = { maxWidth: "infinity" }, LEFT = { ...WIDE, frameAlign: "leading" };
const GROUND = "#123F7D", NIGHT = "#0A2447", WHITE = "#FFFFFF", SOFT = "#FFFFFFC2", DIM = "#0A2447B8", HOUSE = "#2FB5B2", TILE = "#8FE3DA", LAMP = "#FFD24A", CORAL = "#FF9C86";
const t = (s, font, weight = "regular", o = {}) => Text(String(s), { font, weight, color: WHITE, lineLimit: 1, ...o });
const rtl = s => "\u200F" + s + "\u200F";   // keeps ! and ? on the left of the Persian words
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
const SHAPES = [
  [["M", 0, 1], ["L", 0, 0.5], ["L", 0.1, 0.5], ["C", 0.12, -0.1, 0.88, -0.1, 0.9, 0.5], ["L", 1, 0.5], ["L", 1, 1], ["Z"]],
  [["M", 0, 1], ["L", 0, 0.45], ["L", 0.52, 0.45], ["L", 0.52, 0], ["L", 0.96, 0], ["L", 0.96, 0.45], ["L", 1, 0.45], ["L", 1, 1], ["Z"]],
  [["M", 0, 1], ["L", 0, 0.42], ["C", 0.02, 0.05, 0.48, 0.05, 0.5, 0.42], ["C", 0.52, 0.05, 0.98, 0.05, 1, 0.42], ["L", 1, 1], ["Z"]]];
const house = (lit, i, w, h) => ZStack({ align: "bottom", width: w, height: h }, Path({ d: SHAPES[i % 3], fill: HOUSE, width: w, height: h, opacity: lit ? 1 : 0.4 }),
  lit ? RoundedRectangle({ radius: w * 0.12, fill: LAMP, width: w * 0.28, height: h * 0.34, offset: { x: 0, y: -h * 0.12 }, accentable: true }) : null);
const street = (s, w, h, gap) => { const lit = s.phase === "end" || s.phase === "gate" ? [1, 1, 1, 1, 1, 1] : s.lit, n = lit.filter(Boolean).length; return HStack({ align: "bottom", spacing: gap, height: h, label: n + " av 6 fraser" }, lit.map((x, i) => house(x, i, (w - gap * 5) / 6, h))); };
// a villager in w x h: shoulders, head, and a felt hat, a scarf or a beard
const LOOKS = [["hat", "#8A5A3C"], ["scarf", "#D94F70"], ["beard", "#3B2A20"], ["hat", "#2E1F16"], ["scarf", "#7A4FC0"]], COATS = ["#E4572E", "#F2A7B5", "#F0E2C0", "#8E6AD8", "#F4B860", "#C8E06A", "#FF9C86"];
function villager(s, w, h) {
  const who = s.phase === "end" ? 3 : s.card?.who ?? 0, [kind, top] = LOOKS[who === 3 && s.v === 3 ? 4 : who], coat = COATS[(s.v * 3 + who) % 7], d = w * 0.56, x = (w - d) / 2, y = h * 0.17, skin = "#E8B48A", sad = s.pick !== null && s.card && !right(s);
  const at = (dx, dy, node) => ZStack({ align: "topLeading", offset: { x: dx, y: dy } }, node), eye = Circle({ fill: NIGHT, width: w * 0.055, height: w * 0.055 });
  return ZStack({ align: "topLeading", width: w, height: h, frameAlign: "topLeading", label: person(s) },
    kind === "scarf" ? at(x - w * 0.09, y - h * 0.09, Ellipse({ fill: top, width: d + w * 0.18, height: d + h * 0.2 })) : null,
    Path({ d: [["M", 0, 1], ["C", 0, 0.62, 0.2, 0.62, 0.5, 0.62], ["C", 0.8, 0.62, 1, 0.62, 1, 1], ["Z"]], fill: coat, width: w, height: h }),
    kind === "beard" ? at(x, y + d * 0.35, Ellipse({ fill: top, width: d, height: d * 0.86 })) : null,
    at(x + (kind === "beard" ? d * 0.06 : 0), y, Circle({ fill: skin, width: kind === "beard" ? d * 0.88 : d, height: kind === "beard" ? d * 0.88 : d })),
    kind === "hat" ? at(x - d * 0.04, y - h * 0.12, Path({ d: [["M", 0, 1], ["C", 0.02, -0.25, 0.98, -0.25, 1, 1], ["Z"]], fill: top, width: d * 1.08, height: d * 0.52 })) : null,
    at(w / 2 - d * 0.24, y + d * 0.42, eye), at(w / 2 + d * 0.24 - w * 0.055, y + d * 0.42, eye),
    at(w / 2 - d * 0.16, y + d * 0.6, Path({ d: sad ? [["M", 0, 0.8], ["Q", 0.5, 0, 1, 0.8]] : [["M", 0, 0.1], ["Q", 0.5, 1.2, 1, 0.1]], stroke: NIGHT, lineWidth: Math.max(1.5, w * 0.03), lineCap: "round", width: d * 0.32, height: d * 0.16 })));
}
const person = s => { const V = VILLAGES[s.v]; return s.phase === "end" ? V.boss : !s.card ? V.folk[0] : s.card.who === 3 ? V.boss : V.folk[s.card.who]; };

// what the stranger says. A tap on it asks what it means
function bubble(ctx, w, h, big) {
  const s = ctx.state, small = ctx.family === "small", script = settingsOf(ctx).option, open = s.hint || s.pick !== null, ink = small ? WHITE : NIGHT, dim = small ? SOFT : DIM, room = w - (small ? 8 : 20);
  const say = s.card ? s.card.say : s.phase === "end" ? ["tamum shod!", "تموم شد!", "klart!"] : VILLAGES[s.v].word, frame = { align: "leading", spacing: small ? 0 : 6, width: w, height: h, frameAlign: "leading", padding: { horizontal: small ? 4 : 10 }, ...(small ? {} : { background: WHITE, cornerRadius: 14 }) };
  if (s.card && !say) return VStack(frame, t(s.card.need, small ? 15 : 17, "bold", { color: ink, lineLimit: 2, minScale: 0.85, width: room, frameAlign: "leading" }));
  const fa = script === "Bara persiska", long = say[0].length > 16, gate = s.phase === "gate" && s.pick === null, plain = !s.card || open;
  const main = t(fa ? rtl(say[1]) : say[0], long ? (small ? 13 : 15) : small ? 15 : big ? 20 : 17, "bold", { color: ink, lineLimit: long ? 2 : 1, minScale: 0.7, width: room, frameAlign: "leading" });
  const second = script === "Båda" && !small && (big || (!long && !open)) ? t(rtl(say[1]), big ? 17 : 15, "regular", { color: ink, minScale: 0.7, width: room, frameAlign: "leading" }) : null;
  const foot = plain ? (long && !big ? null : t(say[2], big || (open && !small) ? 15 : 13, "regular", { color: dim, lineLimit: small ? 1 : 2, minScale: 0.9, width: room, frameAlign: "leading" })) : gate ? (small && long ? null : t("Utan hjälp", big ? 15 : 13, "regular", { color: dim }))
    : HStack({ spacing: 6 }, big ? Icon("question", { font: 17, weight: "semibold", color: dim }) : null, t("Vad betyder det?", big ? 15 : 13, "semibold", { color: small ? LAMP : dim }));
  return plain || gate ? VStack(frame, main, second, foot) : Button({ action: "help" }, VStack(frame, main, second, foot));
}
// 1 answer. With help on, its Swedish stands beside it
function option(ctx, i, w, h) {
  const s = ctx.state, o = s.card.opts[i], script = settingsOf(ctx).option, wide = w > 200, fa = script === "Bara persiska" && o[1], main = fa ? rtl(o[1]) : o[0], box = { width: w, height: h, padding: { horizontal: 10 }, background: TILE, cornerRadius: 12 };
  const help = s.hint && o[2] ? o[2] : null, first = font => t(main, font, "semibold", { color: NIGHT, ...(wide ? {} : { minScale: 0.85 }) });
  return Button({ action: "answer", args: { i } }, wide ? HStack({ spacing: 8, ...box }, first(15), Spacer({ minLength: 4 }), help ? t(help, 13, "regular", { color: NIGHT }) : o[1] && script === "Båda" ? t(rtl(o[1]), 15, "regular", { color: NIGHT }) : null)
    : VStack({ align: "leading", spacing: 0, ...box, frameAlign: "leading" }, first(help ? 13 : 15), help ? t(help, 13, "regular", { color: NIGHT, minScale: 0.75 }) : null));
}
const go = (label, w, h, fill) => Button({ action: "next" }, t(label, 15, "semibold", { color: NIGHT, background: fill, width: w, height: h, cornerRadius: 12 }));
// the place of the answers: the answers, or what came of the choice, or the way on
function below(ctx, w, h) {
  const s = ctx.state, V = VILLAGES[s.v], small = ctx.family === "small", wide = w > 200, script = settingsOf(ctx).option;
  if (s.card && s.pick === null) { const list = small ? s.card.duo : [0, 1, 2], g = 8, one = (h - g * (list.length - 1)) / list.length; return VStack({ spacing: g, width: w, height: h }, list.map(i => option(ctx, i, w, one))); }
  if (!s.card) {
    const end = s.phase === "end";
    return VStack({ align: "leading", spacing: small ? 4 : 8, width: w, height: h, frameAlign: "topLeading" },
      t(end ? "Brevet är framme!" : V.title, small ? 15 : wide ? 20 : 17, "bold", { lineLimit: 2, padding: { horizontal: 4 } }),
      t(end ? (wide ? "Fyra byar och 24 fraser på persiska." : "24 fraser") : small ? "By " + (s.v + 1) + ": " + V.name : wide ? V.text : "By " + (s.v + 1) + " av 4", 15, "regular", { color: SOFT, lineLimit: wide ? 2 : 1, padding: { horizontal: 4 } }),
      Spacer({ minLength: 0 }), go(end ? "Börja om" : s.v ? "Gå dit" : "Börja prata", w, wide ? 40 : 36, LAMP));
  }
  const ok = right(s), a = s.card.opts[s.card.ok], fact = a[1] ? a : [a[0], "", ""], fa = script === "Bara persiska" && fact[1], ink = small ? WHITE : NIGHT, mark = small ? (ok ? LAMP : CORAL) : NIGHT;
  const head = ok ? (s.hint ? "Rätt, med hjälp" : "Rätt!") : !wide ? "Inte riktigt" : person(s) + " förstår inte", tall = wide ? 40 : 36;
  return VStack({ align: "leading", spacing: small ? 0 : 8, width: w, height: h },
    VStack({ align: "leading", spacing: wide ? 7 : 6, width: w, height: h - tall - (small ? 0 : 8), frameAlign: small ? "topLeading" : "leading", padding: { horizontal: small ? 4 : 10 }, ...(small ? {} : { background: ok ? LAMP : CORAL, cornerRadius: 14 }) },
      HStack({ spacing: 6 }, t(head, small ? 13 : 15, "semibold", { color: mark, minScale: 0.85 }), Icon(ok ? "check" : "x", { font: 17, weight: "bold", color: mark, effect: { value: s.pick } })),
      t(fa ? rtl(fact[1]) : fact[0], wide ? 20 : 15, "bold", { color: ink, minScale: 0.85 }),
      fact[2] ? t(fact[2], wide ? 15 : 13, "regular", { color: small ? SOFT : ink, minScale: 0.85 }) : null),
    go(s.phase === "gate" && !ok ? "Öva på den" : "Vidare", w, tall, WHITE));
}
const status = s => (s.phase === "gate" ? VILLAGES[s.v].boss + ": " + (s.gate + 1) + " av 3" : s.phase === "end" ? "Klart" : s.lit.filter(Boolean).length + " av 6 fraser");
function board(ctx, w, h) {   // large, and the main part of the two extra large sizes
  const s = ctx.state, talk = 88, man = 70, low = h - 24 - 8 - 38 - 10 - talk - 10 - 24;
  return VStack({ align: "leading", spacing: 0, width: w, height: h },
    HStack({ width: w, height: 24, align: "bottom", padding: { horizontal: 4 } }, t(VILLAGES[s.v].name, 17, "semibold"), Spacer({ minLength: 8 }), t(status(s), 15, "regular", { color: SOFT, contentTransition: "numericText" })),
    VStack({ padding: { top: 8, bottom: 10, horizontal: 4 } }, street(s, w - 8, 38, 6)),
    HStack({ spacing: 0, height: talk }, villager(s, man, talk), Path({ d: [["M", 1, 0], ["L", 0, 0.5], ["L", 1, 1], ["Z"]], fill: WHITE, width: 10, height: 18 }), bubble(ctx, w - man - 10, talk, true)),
    s.pick !== null ? null : s.card ? t(s.card.ask, 13, "regular", { color: SOFT, height: 34, padding: { top: 8, horizontal: 4 }, frameAlign: "topLeading" }) : VStack({ height: 34 }, Spacer()),
    s.pick !== null ? VStack({ padding: { top: 10 } }, below(ctx, w, low + 24)) : below(ctx, w, low));
}
function route(ctx, w, h, two) {   // the way through the 4 villages
  const s = ctx.state, end = s.phase === "end", row = (h - 28) / 4;
  return VStack({ align: "leading", spacing: 0, width: w, height: h, padding: { horizontal: 4 } }, t("Vägen till Maryam", 17, "semibold", { height: 28, frameAlign: "top" }),
    VILLAGES.map((V, i) => { const past = end || i < s.v, now = !end && i === s.v, say = past ? "Klar" : now ? "Här" : "By " + (i + 1);
      return HStack({ spacing: 10, height: row }, house(past || now, i, two ? 44 : 28, two ? 40 : 24),
        two ? VStack({ align: "leading", spacing: 7 }, t(V.name + ", " + V.word[2], 15, "semibold"), t(V.learn, 15, "regular", { color: SOFT })) : HStack({ spacing: 8 }, t(V.name, 13, "semibold"), t(V.learn, 13, "regular", { color: SOFT })),
        Spacer({ minLength: 6 }), t(say, two ? 15 : 13, now ? "bold" : "regular", { color: now ? LAMP : SOFT })); }));
}

widget = {
  layout: 2,
  settings: { option: { title: "Bokstäver", type: "list", choices: ["Båda", "Bara latinska", "Bara persiska"], default: "Båda" } },
  initialState: { v: 0, phase: "trip", lit: [0, 0, 0, 0, 0, 0], queue: [], gate: 0, used: -1, card: null, pick: null, hint: false, seed: 4711 },
  actions,
  extraWide: ctx => widget.render(ctx),
  render(ctx) {
    const s = ctx.state, f = ctx.family, w = ctx.width - 32, h = ctx.height - 32, root = { containerBackground: { linear: [GROUND, GROUND] }, tint: LAMP, color: WHITE, design: "rounded", padding: 0, ...FULL };
    if (f === "small") {
      const quiet = !s.card || s.pick !== null;   // the way on, or what came of the choice, takes the room of the line too
      return VStack({ ...root, align: "leading", spacing: 0 }, VStack({ padding: { horizontal: 4 } }, street(s, w - 8, 13, 4)), quiet ? VStack({ padding: { top: 8 } }, below(ctx, w, h - 21)) : [bubble(ctx, w, 37), VStack({ padding: { top: 8 } }, below(ctx, w, h - 58))]);
    }
    if (f === "medium") {
      const left = 146, r = w - left - 8;
      return HStack({ ...root, align: "top", spacing: 8 },
        VStack({ align: "leading", spacing: 8, width: left, height: h }, HStack({ spacing: 8, height: 48, padding: { top: 4, leading: 4 } }, villager(s, 36, 44), VStack({ align: "leading", spacing: 5 }, t(s.card ? person(s) + ", " + VILLAGES[s.v].name : VILLAGES[s.v].name, 13, "semibold", { minScale: 0.8 }), street(s, 96, 20, 3))), bubble(ctx, left, h - 56)),
        below(ctx, r, h));
    }
    if (f === "extraWide") { const c = (w - 32) / 2; return HStack({ ...root, align: "top", spacing: 32 }, board(ctx, c, h), route(ctx, c, h, true)); }
    if (f === "extraLarge") return VStack({ ...root, align: "leading", spacing: 20 }, board(ctx, w, 326), route(ctx, w, h - 346));
    return VStack(root, board(ctx, w, h));
  },
};
