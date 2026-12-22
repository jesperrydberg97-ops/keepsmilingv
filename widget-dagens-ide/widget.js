// Dagens idé: en kort idé från en bok eller studie varje morgon, skickad från Claude-chatten.
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o });
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    box: (o, ...kids) => VStack({ align: "leading", spacing: 6, padding: 12, background: well, cornerRadius: 16, ...o }, kids),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const S = system({ ground: { light: "#A5DDFE", dark: "#012A3E" }, well: { light: "#7DCFFE", dark: "#003A54" }, ink: { light: "#012333", dark: "#E5F4FE" }, gray: { light: "#012333BF", dark: "#E5F4FEB8" }, accent: { light: "#024E6E", dark: "#85D2FE" }, muted: { light: "#012333B8", dark: "#E5F4FE9E" } });
const { t, second, box, root, accent, muted } = S;
const BULB = { light: "#FFFFFF", dark: "#85D2FE" };

const DAY = 86400000, WAIT = DAY, OLD = 2 * WAIT + 3600000;
const LEFT = { textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" };
const text = v => (typeof v === "string" ? v.trim() : "");

// Rubriken: "Dagens idé" eller "Repetition". Gammal data visar sin ålder.
const label = (s, ctx, z, compact) => {
  const kind = s.kind === "review" ? "Repetition" : "Dagens idé";
  if (s.at > 0 && ctx.now - s.at >= OLD) return compact ? Text({ date: s.at, style: "relative", font: z, color: S.gray, lineLimit: 1, ...LEFT }) : HStack({ spacing: 4, ...LEFT }, second(kind + " ·", z, { fixedSize: true }), Text({ date: s.at, style: "relative", font: z, color: S.gray, lineLimit: 1, ...LEFT }));
  return second(kind, z, LEFT);
};
const bulb = z => Icon("lightbulb", { font: z, style: "duotone", color: S.ink, fill: BULB, label: "Glödlampa", accentable: true });
const head = (s, ctx, z) => HStack({ spacing: 8, ...LEFT }, label(s, ctx, z), bulb(z > 15 ? 28 : 17));
const action = (s, z, lines) => HStack({ spacing: 8, align: "top", ...LEFT }, Icon("arrow-right", { font: 17, weight: "bold", color: accent, label: "Gör idag" }), t(s.takeaway, z, "semibold", { lineLimit: lines, ...LEFT }));
const source = (s, z) => t(s.source, z, "regular", { color: muted, lineLimit: 2, ...LEFT });

const empty = small => VStack({ ...root, align: "leading", spacing: 6 },
  bulb(small ? 34 : 48), Spacer({ minLength: 0 }),
  t("Dagens idé", small ? 17 : 20, "bold", LEFT),
  second("Kommer i morgon.", 15, { lineLimit: 2, ...LEFT }));

widget = {
  layout: 2,
  initialState: { at: 0, kind: "new", title: "", brief: "", idea: "", takeaway: "", source: "" },
  refreshMinutes: 60,
  async load(ctx) {
    const d = storage.get("data", null), at = d && typeof d.at === "string" ? Date.parse(d.at) : NaN, s = ctx.state;
    s.at = isNaN(at) ? 0 : at;
    s.kind = d && d.kind === "review" ? "review" : "new";
    for (const k of ["title", "brief", "idea", "takeaway", "source"]) s[k] = d ? text(d[k]) : "";
    if (!s.brief) s.brief = s.idea;
  },
  timeline(ctx) { return ctx.state.at ? [{ at: ctx.state.at + Math.max(OLD, DAY), state: {} }] : []; },
  render(ctx) {
    const s = ctx.state, f = ctx.family;
    if (!s.title) return empty(f === "small");
    if (f === "small") return VStack({ ...root, align: "leading", spacing: 4 },
      label(s, ctx, 15, true),
      Spacer({ minLength: 0 }),
      t(s.title, 17, "bold", { lineLimit: 5, ...LEFT, accentable: true }));
    if (f === "medium") return HStack({ ...root, spacing: 16, align: "top" },
      bulb(48),
      VStack({ align: "leading", spacing: 4, ...FULL, frameAlign: "topLeading" },
        label(s, ctx, 15),
        t(s.title, 20, "bold", { lineLimit: 3, ...LEFT, accentable: true }),
        Spacer({ minLength: 0 }),
        source(s, 13)));
    if (f === "extraWide") return HStack({ ...root, spacing: 32, align: "top" },
      VStack({ align: "leading", spacing: 8, ...FULL, frameAlign: "topLeading" }, head(s, ctx, 15), t(s.title, 28, "bold", { lineLimit: 2, ...LEFT, accentable: true }), t(s.idea, 15, "regular", { lineLimit: 9, ...LEFT }), Spacer({ minLength: 0 }), source(s, 13)),
      box({ ...FULL, frameAlign: "topLeading", cornerRadius: "concentric", spacing: 8, padding: 16, margin: { top: -4, trailing: -4, bottom: -4 } }, second("Gör idag", 15), t(s.takeaway, 20, "semibold", { lineLimit: 5, ...LEFT }), Spacer({ minLength: 0 }), Icon("arrow-right", { font: 28, weight: "bold", color: accent, label: "Gör idag" })));
    const xl = f === "extraLarge";
    return VStack({ ...root, align: "leading", spacing: xl ? 12 : 8 },
      head(s, ctx, 15),
      t(s.title, xl ? 28 : 20, "bold", { lineLimit: 2, ...LEFT, accentable: true }),
      t(xl ? s.idea : s.brief, 15, "regular", { lineLimit: xl ? 14 : 6, ...LEFT }),
      Spacer({ minLength: 0 }),
      box({ ...LEFT, margin: { leading: -4, trailing: -4 } }, action(s, 15, 3)),
      source(s, 13));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => VStack({ spacing: 0 }, Icon("lightbulb", { font: 20, style: "fill", label: "Idé" }), Text(ctx.state.title ? "Idé" : "Snart", { font: 13, weight: "semibold", lineLimit: 1, minScale: 0.6 })),
    rectangular: ctx => VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text(ctx.state.kind === "review" ? "Repetition" : "Dagens idé", { font: 15, weight: "semibold", lineLimit: 1 }),
      Text(ctx.state.title || "Kommer i morgon bitti", { font: 15, lineLimit: 2, minScale: 0.6 })),
    inline: ctx => Text(ctx.state.title && ctx.state.title.length <= 22 ? ctx.state.title : "Dagens idé", { lineLimit: 1, minScale: 0.6 }),
  },
};
