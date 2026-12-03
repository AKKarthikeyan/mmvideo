// mm-gold-lenders review cut v4 (Director, 25 Nov 2026), built to docs/VIDEO_FORMAT_V2.md.
// Real photos, logos and filing pages on AK's paper scans; one spoken word or number at a time; graphics step on twos
// inside a 24 fps master; hard cuts. Voice: MiniMax English_Diligent_Man, one call per line (GoldTiming2.ts).
// Rights log for every picture: productions/mm-gold-lenders/MEDIA.md.
import React from "react";
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, random, staticFile, useCurrentFrame} from "remotion";
import {useVoxFonts} from "./fonts";
import {F} from "./tokens";
import {GDOCS} from "./GoldDocs";
import {GM4} from "./GoldMedia4";
import {BEAT, DUR, FILM_TOTAL_S, ORDER, SAY} from "./GoldTiming2";

const FPS = 24;
export const GOLDV4_FRAMES = Math.ceil(FILM_TOTAL_S * FPS);
const fr = (s: number) => Math.round(s * FPS);
const M = (n: string) => staticFile("voxplus/goldlenders/m4/" + n);
const YEL = "#FFF200", INK = "#1B1712", GOLD = "#B8862B";
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const two = (f: number) => f - (f % 2);   // animate on twos: 12 drawings a second

/** absolute frame where `phrase` is spoken inside line k (time proportional to characters) */
const at = (k: string, phrase = "") => {
  if (!phrase) return fr(BEAT[k]);
  const i = SAY[k].indexOf(phrase);
  if (i < 0) throw new Error(`phrase not found: ${k} "${phrase}"`);
  return fr(BEAT[k] + (DUR[k] * i) / SAY[k].length);
};
/** absolute frame where the sentence holding `phrase` ends */
const sentEnd = (k: string, phrase = "") => {
  const s = SAY[k], i = Math.max(0, s.indexOf(phrase));
  const m = s.slice(i + phrase.length).search(/[.?!:]( |$)/);
  const j = m < 0 ? s.length : i + phrase.length + m + 1;
  return fr(BEAT[k] + (DUR[k] * j) / s.length) + 6;
};
const lineEnd = (k: string) => fr(BEAT[k] + DUR[k]) + 6;

// ---------------------------------------------------------------- spec: pictures, words, logos (see TREATMENT / script.json)
type Pic = [string, string, string, any?];   // [line, phrase ("" = line start), picture, options]
const P: Pic[] = [
  ["c01a", "", "amma"], ["c01a", "gold chain", "chain"],
  ["c01c", "", "bars"], ["c01c", "So on paper", "chain"],
  ["c01d", "", "notes"],
  ["c01e", "", "street"], ["c01e", "And gold lending", "mana_ad"],
  ["c01f", "", "notes"], ["c01f", "banks", "bank_hall"], ["c01f", "jewellers", "shop"],
  ["c01g", "", "doc:tableA", {blur: 6}],
  ["c02a", "", "chain"], ["c02a", "Then it lends", "notes"],
  ["c02b", "", "chart:ltv", {loan: [0.64, 0.64]}],
  ["c02c", "", "rbi_bldg"],
  ["c02d", "", "rbi_plaque"], ["c02d", "The loan must stay", "chart:ltv", {loan: [0.64, 0.64], days: true}], ["c02d", "We'll need it", "bars"],
  ["c03a", "", "logo:lg_muthoot"], ["c03a", "These are its own figures", "doc:tableA"],
  ["c03b", "", "doc:tableA"], ["c03b", "forty-three", "doc:tableB", {hl: [["43%", "forty-three"]]}],
  ["c03c", "", "doc:tableB", {hl: [["43%", ""]]}], ["c03c", "how much more gold", "lakshmi"],
  ["c03d", "", "doc:tableB"], ["c03d", "two hundred and nine", "doc:tableC1", {hl: [["209", "two hundred and nine"]]}],
  ["c03d", "two hundred and four", "doc:tableC", {hl: [["209", ""], ["204", "two hundred and four"]]}],
  ["c03e", "", "doc:tableC", {hl: [["43%", "loans went up"], ["204", "gold went down"]]}],
  ["c04a", "", "lakshmi"], ["c04a", "dearer gold", "bars"], ["c04a", "or more lent", "notes"],
  ["c04b", "", "logo:lg_muthoot"], ["c04b", "So all of the growth", "bars"],
  ["c04c", "", "chain"], ["c04c", "carries", "notes"],
  ["c04d", "", "logo:lg_muthoot"], ["c04d", "presentation", "doc:deck", {hl: [["Gold Price/gm", "the price"]]}],
  ["c04e", "", "chart:ltv", {loan: [0.57, 0.66], from: "lending more", to: "thinner"}],
  ["c04f", "", "amma"], ["c04f", "On average", "logo:lg_rbi"],
  ["c04g", "", "street"],
  ["c04h", "", "logo:lg_muthoot"], ["c04h", "Manappuram", "mana_ad"], ["c04h", "IIFL", "iifl_ad"],
  ["c04k", "", "bars"], ["c04k", "not more gold", "lakshmi"],
  ["c05a", "", "bars"], ["c05a", "When gold falls", "chain"], ["c05a", "And loans already", "amma2"],
  ["c05b", "", "chart:ltv", {loan: [0.7, 1.0], from: "thirty", to: "all of the gold"}],
  ["c05d", "", "chart:ltv", {loan: [0.86, 0.95], from: "interest counts", to: "limit too", interest: true}], ["c05d", "the Reserve Bank says", "logo:lg_rbi"],
  ["c05e", "", "chain"], ["c05e", "In a falling market", "bars"],
  ["c06a", "", "amma3"], ["c06a", "The Reserve Bank", "rbi_plaque"],
  ["c06b", "", "notes"], ["c06b", "or add more gold", "bangles"], ["c06b", "Either one", "chart:ltv", {loan: [1.0, 0.64], from: "Either one", to: "inside the limit"}],
  ["c06c", "", "bangles"], ["c06c", "The rules say", "logo:lg_rbi"], ["c06c", "and any extra", "notes"],
  ["c06d", "", "chart:ltv", {loan: [0.9, 0.97], from: "keeps falling", to: "harder to close"}],
  ["c07a", "", "chart:stairs", {lit: 0}],
  ["c07b", "", "chart:stairs", {lit: 1}],
  ["c07c", "", "rbi_bldg"],
  ["c07d", "", "chart:stairs", {lit: 2}],
  ["c07e", "", "chart:stairs", {lit: 3}],
  ["c07f", "", "logo:lg_iifl"], ["c07f", "Its results release", "doc:iiflq", {hl: [["As gold loan growth moderates, we expect home loans and secured MSME lending to gain momentum", "As gold"]]}],
  ["c07g", "", "logo:lg_muthoot"], ["c07g", "But they", "chart:beads", {red: [1, 1]}],
  ["c07h", "", "logo:lg_iifl"], ["c07h", "rose from", "doc:gnpa", {hl: [["0.12%", "one rupee"], ["0.90%", "about nine"]]}], ["c07h", "Still small", "chart:beads", {red: [1, 9], from: "Still small", to: "wrong direction"}],
  ["c07i", "", "chart:stairs", {lit: 1, here: true}],
  ["c07j", "", "bars"], ["c07j", "every gold lender", "logos3"], ["c07j", "Bigger loans", "notes"],
  ["c07k", "", "rewind"],
  ["c08a", "", "amma2"], ["c08a", "Banks lend", "bank_hall"], ["c08a", "same rulebook", "logo:lg_rbi"],
  ["c08b", "", "bank_hall"], ["c08b", "State Bank", "logo:lg_sbi"], ["c08b", "says its personal", "doc:sbi", {hl: [["Personal Gold", "personal gold loans"]]}],
  ["c08c", "", "logo:lg_sbi"], ["c08c", "gold is a small slice", "chart:coins", {gold: "three rupees"}],
  ["c08d", "", "chain"], ["c08d", "What decides it", "amma"],
  ["c09a", "", "shop"], ["c09a", "For jewellers", "pour"],
  ["c09b", "", "bars"], ["c09b", "the World Gold Council", "logo:lg_wgc"],
  ["c09c", "", "kalitiru"],
  ["c09d", "", "logo:lg_titan"], ["c09d", "Kalyan", "logo:lg_kalyan"],
  ["c09e", "", "shop"], ["c09e", "The World Gold Council", "logo:lg_wgc"], ["c09e", "Jewellers sold", "bangles"],
  ["c09f", "", "street"], ["c09f", "But a jeweller", "shop"],
  ["c09h", "", "bangles"],
  ["c10a", "", "bars"], ["c10a", "Any lender", "chain"],
  ["c10b", "", "amma"], ["c10b", "It's branches", "street"], ["c10b", "cheap money", "notes"], ["c10b", "accurate valuation", "chain"], ["c10b", "discipline", "bars"],
  ["c10c", "", "logos3"],
  ["c10d", "", "street"], ["c10d", "how fast", "lakshmi"],
  ["c10e", "", "amma"], ["c10e", "Same weight", "chain"], ["c10e", "The only thing", "bars"], ["c10e", "And as we've seen", "chain"],
];
type Word = [string, string, string, boolean?];   // [line, phrase, on-screen text (spoken), serif number?]
const W: Word[] = [
  ["c01b", "Same weight", "SAME WEIGHT"], ["c01b", "Same purity", "SAME PURITY"], ["c01b", "Same box", "SAME BOX"],
  ["c01c", "fourteen", "−14.5%", true], ["c01d", "loan", "THE LOAN: UNCHANGED"],
  ["c01e", "nearly doubled", "×2", true],
  ["c01f", "companies", "LENDERS?"], ["c01f", "banks", "BANKS?"], ["c01f", "jewellers", "JEWELLERS?"],
  ["c02a", "part of that value", "PART, NEVER ALL"],
  ["c02b", "loan-to-value", "LOAN-TO-VALUE"], ["c02b", "safety cushion", "SAFETY CUSHION"],
  ["c02c", "caps it", "RBI CAPS IT"], ["c02d", "whole life", "FOR ITS WHOLE LIFE"],
  ["c03a", "thirtieth of September", "30 SEP", true], ["c03b", "forty-three", "+43%", true],
  ["c03c", "how much more gold", "HOW MUCH MORE GOLD?"],
  ["c03d", "two hundred and nine", "209 t", true], ["c03d", "two hundred and four", "204 t", true],
  ["c03e", "loans went up", "LOANS UP"], ["c03e", "gold went down", "GOLD DOWN"], ["c03e", "How?", "HOW?"],
  ["c04a", "more gold", "MORE GOLD"], ["c04a", "dearer gold", "DEARER GOLD"], ["c04a", "more lent", "MORE LENT ON EACH GRAM"],
  ["c04b", "slightly backwards", "SLIGHTLY BACKWARDS"], ["c04c", "almost half", "≈ 1½×", true],
  ["c04d", "the price", "THE PRICE"], ["c04e", "thinner", "THINNER"],
  ["c04f", "wrongdoing", "NOT WRONGDOING"], ["c04f", "well inside", "WELL INSIDE THE LIMITS"],
  ["c04g", "more active customers", "MORE ACTIVE CUSTOMERS"], ["c04h", "nearly doubled", "×2", true],
  ["c04k", "not more gold", "NOT MORE GOLD"],
  ["c05a", "bigger loan", "BIGGER LOAN"], ["c05a", "smaller one", "SMALLER"], ["c05a", "don't shrink", "DON'T SHRINK"],
  ["c05b", "seventy", "70%", true], ["c05b", "thirty", "−30%", true], ["c05b", "cushion is gone", "CUSHION GONE"],
  ["c05d", "bullet loan", "BULLET LOAN"], ["c05e", "lower number wins", "THE LOWER NUMBER WINS"],
  ["c06a", "crossed the limit", "OVER THE LIMIT"], ["c06a", "own policy", "EACH LENDER'S OWN POLICY"],
  ["c06b", "pay part", "PAY PART BACK"], ["c06b", "add more gold", "ADD MORE GOLD"], ["c06b", "not a default", "NOT A DEFAULT"],
  ["c06c", "auction", "AUCTION"], ["c06c", "adequate notice", "NOTICE FIRST"], ["c06c", "reserve price", "RESERVE PRICE"], ["c06c", "goes back", "THE EXTRA GOES BACK"],
  ["c06d", "guard rails", "GUARD RAILS"],
  ["c07a", "in stages", "IN STAGES"], ["c07b", "growth slows", "1 · GROWTH SLOWS", false],
  ["c07c", "at banks", "BANKS: SLOWING"], ["c07c", "sped up", "NON-BANKS: SPED UP"],
  ["c07d", "profits get squeezed", "2 · PROFITS SQUEEZED"], ["c07e", "real losses", "3 · REAL LOSSES"],
  ["c07g", "still tiny", "STILL TINY"],
  ["c07h", "one rupee", "1 IN 1,000", true], ["c07h", "about nine", "9 IN 1,000", true], ["c07h", "before the fall", "BEFORE THE FALL"],
  ["c07i", "stage one", "STAGE ONE"], ["c07j", "looked brilliant", "LOOKED BRILLIANT"],
  ["c07k", "can take back", "IT CAN TAKE IT BACK"],
  ["c08a", "same rulebook", "SAME RULEBOOK"], ["c08b", "nearly doubled", "×2", true],
  ["c08c", "three rupees", "3 IN 100", true], ["c08d", "can repay", "CAN THE BORROWER REPAY?"],
  ["c09a", "a twist", "A TWIST"], ["c09b", "far more", "FAR MORE"], ["c09c", "twenty-nine", "−29% BY WEIGHT", true],
  ["c09d", "income grew", "INCOME GREW"], ["c09d", "revenue grew", "REVENUE GREW"],
  ["c09e", "Less gold, more money", "LESS GOLD, MORE MONEY"], ["c09e", "price-led", "PRICE-LED"],
  ["c09f", "less revenue", "LESS REVENUE"], ["c09h", "count the grams", "COUNT THE GRAMS"],
  ["c10a", "not the moat", "GOLD IS NOT THE MOAT"],
  ["c10b", "trust", "TRUST"], ["c10b", "branches close to home", "BRANCHES CLOSE TO HOME"], ["c10b", "cheap money", "CHEAP MONEY"],
  ["c10b", "accurate valuation", "ACCURATE VALUATION"], ["c10b", "discipline", "DISCIPLINE"],
  ["c10c", "find out", "NOW WE'LL FIND OUT"], ["c10d", "If gold stops rising", "IF GOLD STOPS RISING"],
  ["c10e", "Same weight", "SAME WEIGHT"], ["c10e", "Same purity", "SAME PURITY"], ["c10e", "the price", "THE PRICE"],
];
/** logo stickers on the spoken name, while another picture is on screen */
const L: [string, string, string][] = [
  ["c03b", "Muthoot", "lg_muthoot"], ["c04f", "Muthoot", "lg_muthoot"], ["c04g", "Muthoot", "lg_muthoot"], ["c04k", "Muthoot", "lg_muthoot"],
  ["c07g", "Muthoot says", "lg_muthoot"], ["c02c", "Reserve Bank", "lg_rbi"], ["c07c", "Reserve Bank", "lg_rbi"], ["c06a", "The Reserve Bank", "lg_rbi"],
  ["c08c", "At SBI", "lg_sbi"], ["c09b", "World Gold Council", "lg_wgc"],
];
// sources, top-right (fact lines only); full links with timestamps are in DESCRIPTION.md
const SRC: Record<string, string> = {
  c01c: "IBJA", c01e: "Lenders' Q2 FY27 filings", c02a: "RBI Directions, 2025", c02c: "RBI Directions, 2025", c02d: "RBI Directions, 2025",
  c03a: "Muthoot Finance, Q2 FY27", c03b: "Muthoot Finance, Q2 FY27", c03c: "Muthoot Finance, Q2 FY27", c03d: "Muthoot Finance, Q2 FY27", c03e: "Muthoot Finance, Q2 FY27",
  c04c: "Muthoot Finance, Q2 FY27", c04d: "Muthoot Finance, Q2 FY27", c04e: "Muthoot Finance, Q2 FY27", c04g: "Muthoot Finance, Q2 FY27",
  c04h: "Manappuram, IIFL, Q2 FY27", c05d: "RBI Directions, 2025", c05e: "RBI Directions, 2025", c06a: "RBI Directions, 2025", c06c: "RBI Directions, 2025",
  c07c: "RBI sectoral credit, Sep 2026", c07f: "IIFL Finance, Q2 FY27", c07g: "Muthoot Finance, Q2 FY27", c07h: "IIFL Finance, Q2 FY27",
  c08a: "RBI Directions, 2025", c08b: "SBI, Q2 FY27", c08c: "SBI, Q2 FY27", c09b: "World Gold Council", c09c: "World Gold Council",
  c09d: "Titan, Kalyan, Q2 FY27", c09e: "World Gold Council", c09f: "World Gold Council",
};
const CH: Record<string, string> = {"01": "01 · The same chain", "02": "02 · How a gold loan works", "03": "03 · The number that stopped me",
  "04": "04 · The sum behind the boom", "05": "05 · Run it backwards", "06": "06 · Amma gets a letter", "07": "07 · The three stages",
  "08": "08 · What about banks?", "09": "09 · The twist: jewellers", "10": "10 · Gold is not the moat"};

// ---------------------------------------------------------------- timeline
type Span = {a: number; z: number; pic: string; k: string; o: any};
const PICS: Span[] = P.map(([k, p, pic, o], i) => ({a: i === 0 ? 0 : at(k, p), z: 0, pic, k, o: o ?? {}}));
PICS.forEach((s, i) => (s.z = i + 1 < PICS.length ? PICS[i + 1].a : GOLDV4_FRAMES));
const WORDS = W.map(([k, p, t, num], i) => ({a: at(k, p), z: 0, t, num: !!num, k, p}));
WORDS.forEach((w, i) => {
  const nxt = i + 1 < WORDS.length ? WORDS[i + 1].a : GOLDV4_FRAMES;
  w.z = Math.min(nxt, Math.max(sentEnd(w.k, w.p), w.a + 29));   // held at least 1.2 s
});
const LOGOS = L.map(([k, p, n]) => { const a = at(k, p); const z = Math.min(lineEnd(k), (PICS.find((s) => s.a > a)?.a ?? GOLDV4_FRAMES)); return {a, z: Math.max(z, a + 36), n}; });
const chapterAt = (f: number) => { let c = "01"; for (const k of ORDER) if (fr(BEAT[k]) - 3 <= f) c = k.slice(1, 3); return c; };
const lineAt = (f: number) => { let l = ORDER[0]; for (const k of ORDER) if (fr(BEAT[k]) - 3 <= f) l = k; return l; };

// ---------------------------------------------------------------- pieces
/** fit a w×h picture inside the centre box */
const fit = (w: number, h: number, bw = 1240, bh = 600) => { const s = Math.min(bw / w, bh / h); return [w * s, h * s]; };
const edge = (seed: string) => {   // irregular cut-paper edge
  const pts: string[] = [], n = 14;
  const j = (i: number, t: string) => (random(`${seed}${t}${i}`) - 0.5) * 1.2;
  for (let i = 0; i <= n; i++) pts.push(`${(i / n) * 100}% ${0.6 + j(i, "t")}%`);
  for (let i = 0; i <= n; i++) pts.push(`${99.4 + j(i, "r")}% ${(i / n) * 100}%`);
  for (let i = n; i >= 0; i--) pts.push(`${(i / n) * 100}% ${99.4 + j(i, "b")}%`);
  for (let i = n; i >= 0; i--) pts.push(`${0.6 + j(i, "l")}% ${(i / n) * 100}%`);
  return `polygon(${pts.join(",")})`;
};
const Enter: React.FC<{f: number; seed: string; children: React.ReactNode; rot?: number}> = ({f, seed, children, rot = 0}) => {
  const d = Math.floor(two(f) / 2);   // drawings since the cut
  const drop = [-26, -8, 2, 0][Math.min(d, 3)];
  const jit = (random(`${seed}-${Math.floor(two(f) / 6)}`) - 0.5) * 0.5;   // slight boil every 3 drawings
  return <div style={{position: "absolute", inset: 0, transform: `translateY(${drop}px) rotate(${rot + jit}deg)`}}>{children}</div>;
};
const Tape: React.FC<{x: number; y: number; rot: number}> = ({x, y, rot}) => (
  <div style={{position: "absolute", left: x - 90, top: y - 28, width: 180, height: 56, overflow: "hidden", transform: `rotate(${rot}deg)`, opacity: 0.92,
    boxShadow: "1px 2px 3px rgba(0,0,0,0.18)"}}>
    <Img src={M("tex_kraft_scrap.png")} style={{width: 520, marginLeft: -160, marginTop: -120}}/>
  </div>
);
const Print: React.FC<{f: number; name: string; dur: number}> = ({f, name, dur}) => {
  const m = GM4[name]; const [w, h] = fit(m.w, m.h);
  const push = interpolate(f, [0, dur], [1, 1.045], {extrapolateRight: "clamp"});   // camera glide across the paper
  const rot = (random(`r-${name}-${dur}`) - 0.5) * 3;
  const img = m.f.endsWith(".mp4")
    ? <OffthreadVideo src={M(m.f)} muted style={{width: w, height: h, objectFit: "cover", display: "block"}}/>
    : <Img src={M(m.f)} style={{width: w, height: h, objectFit: "cover", display: "block"}}/>;
  return (
    <AbsoluteFill style={{transform: `scale(${push})`}}>
      <Enter f={f} seed={name} rot={rot}>
        <div style={{position: "absolute", left: 960 - w / 2 - 14, top: 450 - h / 2 - 14, filter: "drop-shadow(6px 7px 5px rgba(40,25,10,0.42))"}}>
          <div style={{background: "#F4EFE4", padding: 14, clipPath: edge(name)}}>{img}</div>
        </div>
        <Tape x={960} y={450 - h / 2 - 6} rot={-3 + rot}/>
      </Enter>
    </AbsoluteFill>
  );
};
const Sticker: React.FC<{name: string; w: number; x: number; y: number; rot?: number}> = ({name, w, x, y, rot = -3}) => {
  const m = GM4[name]; const h = (w * m.h) / m.w;
  return (
    <div style={{position: "absolute", left: x - w / 2 - 22, top: y - h / 2 - 22, padding: 22, background: "#FFFDF7", transform: `rotate(${rot}deg)`,
      clipPath: edge(name + "s"), filter: "drop-shadow(5px 6px 4px rgba(40,25,10,0.4))"}}>
      <Img src={M(m.f)} style={{width: w, height: h, display: "block"}}/>
    </div>
  );
};
const LogoBoard: React.FC<{f: number; names: string[]}> = ({f, names}) => (
  <Enter f={f} seed={names.join()}>
    {names.map((n, i) => { const x = names.length === 1 ? 960 : 960 + (i - (names.length - 1) / 2) * 520;
      const m = GM4[n]; const w = Math.min(names.length === 1 ? 760 : 420, (names.length === 1 ? 420 : 240) * (m.w / m.h));
      return <Sticker key={n} name={n} w={w} x={x} y={450} rot={[-3, 2, -1.5][i % 3]}/>; })}
  </Enter>
);
const Doc: React.FC<{f: number; a: number; k: string; name: string; o: any}> = ({f, a, k, name, o}) => {
  const d = GDOCS[name]; const [w, h] = fit(d.w, d.h, 1500, 620); const s = w / d.w;
  const push = interpolate(f, [0, 240], [1, 1.04], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{transform: `scale(${push})`}}>
      <Enter f={f} seed={name}>
        <div style={{position: "absolute", left: 960 - w / 2, top: 450 - h / 2, width: w, height: h, background: "#fff", filter: `drop-shadow(6px 7px 5px rgba(40,25,10,0.4))${o.blur ? ` blur(${o.blur}px)` : ""}`}}>
          <Img src={staticFile(`voxplus/goldlenders/docs/${name}.png`)} style={{width: w, height: h, display: "block"}}/>
          {(o.hl ?? []).map(([key, phrase]: [string, string]) => {
            const rs = (d.rects as any)[key]; if (!rs) return null;
            const p = phrase ? clamp01((two(f) - (at(k, phrase) - a)) / 12) : 1;   // wipe left to right in 0.5 s on the word
            return rs.map((r: number[], i: number) => <div key={key + i} style={{position: "absolute", left: r[0] * s - 4, top: r[1] * s - 2, width: (r[2] - r[0]) * s * p + 8, height: (r[3] - r[1]) * s + 4,
              background: YEL, mixBlendMode: "multiply", opacity: 0.9}}/>);
          })}
        </div>
      </Enter>
    </AbsoluteFill>
  );
};
/** loan vs the gold's value: a printed paper bar (diagram of an idea); loan share animates between two spoken phrases */
const Ltv: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const [l0, l1] = o.loan; const t0 = o.from ? at(k, o.from) - a : 0, t1 = o.to ? at(k, o.to) - a : 1;
  const p = clamp01((two(f) - t0) / Math.max(1, t1 - t0)), loan = l0 + (l1 - l0) * p;
  const W0 = 1100;
  return (
    <Enter f={f} seed={"ltv" + k}>
      <div style={{position: "absolute", left: 960 - W0 / 2, top: 330, width: W0, height: 150, background: "#E9C766", clipPath: edge("ltvb" + k), filter: "drop-shadow(5px 6px 4px rgba(40,25,10,0.35))"}}>
        <div style={{position: "absolute", left: 0, top: 0, bottom: 0, width: `${Math.min(1, loan) * 100}%`, background: "#2B2A33"}}/>
        {o.interest ? <div style={{position: "absolute", left: `${Math.min(1, loan) * 100}%`, top: 0, bottom: 0, width: `${Math.max(0, Math.min(1 - loan, 0.04 * p)) * 100}%`, background: "#8A3B2E"}}/> : null}
      </div>
      <div style={{position: "absolute", left: 960 - W0 / 2 + W0 * 0.75 - 3, top: 300, width: 6, height: 210, background: "#8A3B2E", opacity: 0.85}}/>
      {o.days ? Array.from({length: 10}, (_, i) => <div key={i} style={{position: "absolute", left: 960 - W0 / 2 + i * (W0 / 10) + 10, top: 540, width: W0 / 10 - 20, height: 70,
        background: "#F4EFE4", opacity: two(f) > 8 + i * 6 ? 1 : 0, filter: "drop-shadow(3px 4px 3px rgba(40,25,10,0.3))"}}/>) : null}
    </Enter>
  );
};
const Stairs: React.FC<{f: number; o: any}> = ({f, o}) => (
  <Enter f={f} seed={"st" + o.lit}>
    {[0, 1, 2].map((i) => { const on = o.here ? i === 0 : i < o.lit;
      return <div key={i} style={{position: "absolute", left: 520 + i * 300, top: 220 + i * 130, width: 300, height: 130, background: on ? "#E9C766" : "#D8CFBF",
        clipPath: edge("stair" + i), filter: "drop-shadow(5px 6px 4px rgba(40,25,10,0.35))", display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: F.serif, fontSize: 86, color: on ? INK : "rgba(27,23,18,0.35)"}}>{i + 1}</div>; })}
  </Enter>
);
/** 1,000 loans as dots; red ones = gone bad (IIFL says) */
const Beads: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const [r0, r1] = o.red; const t0 = o.from ? at(k, o.from) - a : 0, t1 = o.to ? at(k, o.to) - a : 1;
  const red = Math.round(r0 + (r1 - r0) * clamp01((two(f) - t0) / Math.max(1, t1 - t0)));
  const reds = new Set(Array.from({length: 9}, (_, i) => Math.floor(random("bead" + i) * 1000)));
  const pick = [...reds].slice(0, red);
  return (
    <Enter f={f} seed="beads">
      <div style={{position: "absolute", left: 560, top: 190, width: 800, height: 500, background: "#F4EFE4", clipPath: edge("beads"), filter: "drop-shadow(6px 7px 5px rgba(40,25,10,0.4))"}}>
        {Array.from({length: 1000}, (_, i) => <div key={i} style={{position: "absolute", left: 20 + (i % 40) * 19, top: 20 + Math.floor(i / 40) * 18.4, width: 11, height: 11, borderRadius: 6,
          background: pick.includes(i) ? "#B3261E" : "#BDB3A3", transform: pick.includes(i) ? "scale(1.6)" : undefined}}/>)}
      </div>
    </Enter>
  );
};
const Coins: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const g = two(f) >= at(k, o.gold) - a;
  return (
    <Enter f={f} seed="coins">
      <div style={{position: "absolute", left: 610, top: 150, width: 700, height: 600, background: "#F4EFE4", clipPath: edge("coins"), filter: "drop-shadow(6px 7px 5px rgba(40,25,10,0.4))"}}>
        {Array.from({length: 100}, (_, i) => <div key={i} style={{position: "absolute", left: 40 + (i % 10) * 64, top: 30 + Math.floor(i / 10) * 56, width: 46, height: 46, borderRadius: 23,
          background: g && i < 3 ? `radial-gradient(circle at 35% 30%, #F3D27A, ${GOLD} 65%)` : "#CFC6B6", boxShadow: "1px 2px 2px rgba(0,0,0,0.2)"}}/>)}
      </div>
    </Enter>
  );
};
/** signature beat: the pictures of the boom run backwards in quick hard cuts, then the gold holds */
const Rewind: React.FC<{f: number; dur: number}> = ({f, dur}) => {
  const seq = ["notes", "bars", "lakshmi", "chain", "notes", "bars", "chain", "bars"];
  const i = Math.min(seq.length - 1, Math.floor(f / 7));
  return <Print key={seq[i] + i} f={f - i * 7} name={seq[i]} dur={dur}/>;
};
const Picture: React.FC<{s: Span}> = ({s}) => {
  const f = useCurrentFrame(), dur = s.z - s.a;
  if (s.pic.startsWith("doc:")) return <Doc f={f} a={s.a} k={s.k} name={s.pic.slice(4)} o={s.o}/>;
  if (s.pic.startsWith("logo:")) return <LogoBoard f={f} names={[s.pic.slice(5)]}/>;
  if (s.pic === "logos3") return <LogoBoard f={f} names={["lg_muthoot", "lg_manappuram", "lg_iifl"]}/>;
  if (s.pic === "chart:ltv") return <Ltv f={f} a={s.a} k={s.k} o={s.o}/>;
  if (s.pic === "chart:stairs") return <Stairs f={f} o={s.o}/>;
  if (s.pic === "chart:beads") return <Beads f={f} a={s.a} k={s.k} o={s.o}/>;
  if (s.pic === "chart:coins") return <Coins f={f} a={s.a} k={s.k} o={s.o}/>;
  if (s.pic === "rewind") return <Rewind f={f} dur={dur}/>;
  return <Print f={f} name={s.pic} dur={dur}/>;
};
const Word: React.FC<{t: string; num: boolean}> = ({t, num}) => {
  const f = useCurrentFrame(); const d = Math.floor(two(f) / 2); const sc = [1.18, 1.04, 0.99, 1][Math.min(d, 3)];
  return (
    <div style={{position: "absolute", left: 0, right: 0, top: num ? 780 : 800, display: "flex", justifyContent: "center"}}>
      <div style={{position: "relative", transform: `scale(${sc}) rotate(-1.2deg)`, padding: num ? "0 26px" : "6px 24px"}}>
        <div style={{position: "absolute", left: 0, right: 0, top: num ? "22%" : 0, bottom: num ? "8%" : 0, background: YEL, mixBlendMode: "multiply", opacity: 0.95}}/>
        <div style={{position: "relative", fontFamily: num ? F.serif : F.sans, fontWeight: num ? 400 : 900, fontSize: num ? 120 : 58, color: INK, whiteSpace: "nowrap", letterSpacing: num ? 0 : 0.5}}>{t}</div>
      </div>
    </div>
  );
};
/** AK's paper scans: background sheet + a Multiply overlay that boils through three scans, 2.4 changes a second */
const Paper: React.FC = () => {
  const f = useCurrentFrame(); const i = Math.floor(f / 10) % 3;
  const over = ["tex_newsprint.jpg", "tex_gold_fade.jpg", "tex_newspaper_folded.jpg"][i];
  return (
    <AbsoluteFill>
      <Img src={M("tex_stained.jpg")} style={{position: "absolute", width: 1920, height: 1080, objectFit: "cover"}}/>
      <Img src={M(over)} style={{position: "absolute", width: 1920, height: 1080, objectFit: "cover", mixBlendMode: "multiply", opacity: 0.2,
        transform: `translate(${[0, -6, 4][i]}px, ${[0, 3, -5][i]}px) scale(1.02)`}}/>
    </AbsoluteFill>
  );
};
const Band: React.FC = () => {
  const f = useCurrentFrame(); const ch = chapterAt(f), k = lineAt(f), src = SRC[k];
  const st: React.CSSProperties = {position: "absolute", top: 54, fontFamily: F.sans, fontWeight: 700, fontSize: 24, color: INK, opacity: 0.7, fontVariant: "small-caps", letterSpacing: 1};
  return (
    <>
      <div style={{...st, left: 96}}>{CH[ch]}</div>
      {src ? <div style={{...st, right: 96, textAlign: "right"}}>Source: {src}</div> : null}
      <div style={{position: "absolute", left: 0, right: 0, bottom: 54, textAlign: "center", fontFamily: F.sans, fontSize: 17, color: INK, opacity: 0.6}}>Educational research, not investment advice</div>
    </>
  );
};

// ---------------------------------------------------------------- music and effects (licences in MEDIA.md)
const A = (n: string) => staticFile("voxplus/audio/" + n);
const QUIET = ["c01d", "c02d", "c03c", "c03d", "c03e", "c04k", "c05b", "c06b", "c07k", "c08d", "c09h", "c10e"];   // music drops under key lines
const quietSpans = QUIET.map((k) => [fr(BEAT[k]) - 6, fr(BEAT[k] + DUR[k]) + 12]);
const VOICE = ORDER.map((k) => [fr(BEAT[k]), fr(BEAT[k] + DUR[k])]);
const CUES: [string, string, number][] = [   // [first line of the cue, file, start offset s]
  ["c01a", "music_06_curious_ambience_reg1n0ld.wav", 0], ["c02a", "music_05_mini_fairytales_theme_saschaende.wav", 0], ["c03a", "music_06_curious_ambience_reg1n0ld.wav", 70],
  ["c04a", "music_01_bed.wav", 0], ["c05a", "music_07_strings_with_percussion_buythefield.wav", 0], ["c06a", "music_05_mini_fairytales_theme_saschaende.wav", 90],
  ["c07a", "music_07_strings_with_percussion_buythefield.wav", 30], ["c08a", "music_06_curious_ambience_reg1n0ld.wav", 110], ["c09a", "music_01_bed.wav", 70],
  ["c10a", "music_05_mini_fairytales_theme_saschaende.wav", 150],
];
const Bed: React.FC<{a: number; z: number; file: string; off: number}> = ({a, z, file, off}) => (
  <Sequence from={a} durationInFrames={z - a} layout="none">
    <Audio src={A(file)} startFrom={fr(off)} volume={(f) => {
      const g = a + f;
      const fade = Math.min(1, f / 24, (z - a - f) / 24);
      if (quietSpans.some(([s, e]) => g >= s && g < e)) return 0.012 * fade;
      const talking = VOICE.some(([s, e]) => g >= s - 4 && g < e + 4);
      return (talking ? 0.07 : 0.16) * fade;
    }}/>
  </Sequence>
);
const SFX: [number, string, number][] = [
  ...PICS.filter((s) => !s.pic.startsWith("chart") && s.pic !== "rewind").map((s) => [s.a, s.pic.startsWith("logo") || s.pic === "logos3" ? "sfx_thump_stamp_mpuffenbarger.wav" : "sfx_paper_slide_kingofgamers.wav", 0.35] as [number, string, number]),
  ...LOGOS.map((l) => [l.a, "sfx_thump_stamp_mpuffenbarger.wav", 0.3] as [number, string, number]),
  ...WORDS.filter((w) => w.num).map((w) => [w.a, "sfx_coin_ding_greenvwbeetle.wav", 0.25] as [number, string, number]),
  ...PICS.filter((s) => s.pic.startsWith("doc:") && s.o.hl).map((s) => [s.a + 2, "sfx_underline_stroke_zembacraftworks.wav", 0.3] as [number, string, number]),
];

export const GoldV4: React.FC = () => {
  useVoxFonts();
  return (
    <AbsoluteFill style={{background: "#EFE6D2"}}>
      <Paper/>
      {PICS.map((s, i) => <Sequence key={"p" + i} from={s.a} durationInFrames={Math.max(1, s.z - s.a)}><Picture s={s}/></Sequence>)}
      {LOGOS.map((l, i) => <Sequence key={"l" + i} from={l.a} durationInFrames={l.z - l.a}><Sticker name={l.n} w={Math.min(300, 130 * GM4[l.n].w / GM4[l.n].h)} x={300} y={240} rot={-4}/></Sequence>)}
      {WORDS.map((w, i) => <Sequence key={"w" + i} from={w.a} durationInFrames={Math.max(1, w.z - w.a)}><Word t={w.t} num={w.num}/></Sequence>)}
      <Band/>
      {ORDER.map((k) => <Sequence key={k} from={fr(BEAT[k])} durationInFrames={fr(DUR[k]) + 12} layout="none"><Audio src={staticFile("voxplus/goldlenders/vo2/" + k + ".wav")}/></Sequence>)}
      {CUES.map(([k, file, off], i) => { const a = Math.max(0, fr(BEAT[k]) - 12), z = i + 1 < CUES.length ? fr(BEAT[CUES[i + 1][0]]) - 12 : GOLDV4_FRAMES;
        return <Bed key={"m" + i} a={a} z={z} file={file} off={off}/>; })}
      {SFX.map(([a, file, v], i) => <Sequence key={"s" + i} from={Math.max(0, a)} durationInFrames={48} layout="none"><Audio src={A(file)} volume={v}/></Sequence>)}
    </AbsoluteFill>
  );
};
