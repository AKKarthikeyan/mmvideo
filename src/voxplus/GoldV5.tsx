// mm-gold-lenders FINAL (built from review cut v5, approved by AK 25 Nov 2026; builder polish: no celebrity images, no photo repeat within 90 s;
// reviewer fix round 25 Nov: REVIEW.md "Fix round"): AK's v4 notes. Big layered prints (subject 60-80% of frame, 2-3
// overlapping cut-outs) on a different paper scan per chapter, camera push and drift, one picture per beat's line, premium and
// context photos, and loan-to-value as self-drawing cream line art on a dark board. Voice and timing unchanged (GoldTiming2.ts).
// Rights log for every picture: productions/mm-gold-lenders/MEDIA.md.
import React from "react";
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, random, staticFile, useCurrentFrame} from "remotion";
import {useVoxFonts} from "./fonts";
import {F} from "./tokens";
import {GDOCS} from "./GoldDocs";
import {GM5} from "./GoldMedia5";
import {BEAT, DUR, FILM_TOTAL_S, ORDER, SAY} from "./GoldTiming2";

const FPS = 24;
export const GOLDV5_FRAMES = Math.ceil(FILM_TOTAL_S * FPS);
const fr = (s: number) => Math.round(s * FPS);
const M = (f: string) => staticFile("voxplus/goldlenders/" + f);
const TX = (t: string) => M("m4/tex_" + t);
const YEL = "#FFF200", INK = "#1B1712", GOLD = "#B8862B", CREAM = "#F3EAD3", AMB = "#E2B54A", RED = "#E0644C";
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const two = (f: number) => f - (f % 2);   // animate on twos: 12 drawings a second

/** absolute frame where `phrase` is spoken inside line k (time proportional to characters) */
const at = (k: string, phrase = "") => {
  if (!phrase) return fr(BEAT[k]);
  const i = SAY[k].indexOf(phrase);
  if (i < 0) throw new Error(`phrase not found: ${k} "${phrase}"`);
  return fr(BEAT[k] + (DUR[k] * i) / SAY[k].length);
};
const sentEnd = (k: string, phrase = "") => {
  const s = SAY[k], i = Math.max(0, s.indexOf(phrase));
  const m = s.slice(i + phrase.length).search(/[.?!:]( |$)/);
  const j = m < 0 ? s.length : i + phrase.length + m + 1;
  return fr(BEAT[k] + (DUR[k] * j) / s.length) + 6;
};
const lineEnd = (k: string) => fr(BEAT[k] + DUR[k]) + 6;

// ---------------------------------------------------------------- spec
// [line, phrase ("" = line start), picture, options]. picture = GM5 name (a print; options co: cut-outs laid over it, lg: logo
// stamp, pos: crop focus), "doc:<GDOCS>", "logo:<name>", "logos3", "ltv" (line art), "stairs", "chart:beads", "chart:coins", "rewind".
type Pic = [string, string, string, any?];
const LTV0 = {v: [1, 1], l: [0.64, 0.64]};
const P: Pic[] = [
  ["c01a", "", "amma", {co: ["hands_bangles"]}], ["c01a", "gold chain", "pohar"],
  ["c01c", "", "bars"], ["c01c", "So on paper", "bride_hands"],
  ["c01d", "", "notes", {co: ["amma_c"]}],
  ["c01e", "", "jstore"], ["c01e", "And gold lending", "chains4"], ["c01e", "Some lenders say", "logos:lg_manappuram,lg_iifl,lg_sbi"],
  ["c01f", "", "bangle_display"], ["c01f", "banks", "bank_hall"], ["c01f", "jewellers", "diwali_sale"],
  ["c01g", "", "doc:tableA", {blur: 6}],
  ["c02a", "", "chain_box"],
  ["c02a", "weighs it", "ltv", {...LTV0, intro: {scale: "weighs it", value: "works out", loan: "Then it lends", notes: "lends her part", cushion: "never all"}}],
  ["c02b", "", "ltv", {...LTV0, lbl: {loan: "between the loan", value: "gold's value", cushion: "safety cushion"}}],
  ["c02c", "", "rbi_hq", {lg: "lg_rbi"}],
  ["c02d", "", "rbi_plaque"], ["c02d", "The loan must stay", "ltv", {...LTV0, limit: "within that limit", days: "whole life", lbl: {loan: "The loan must"}}], ["c02d", "We'll need it", "heart"],
  ["c03a", "", "mu_heritage", {lg: "lg_muthoot", co: ["mu_weigh"]}], ["c03a", "These are its own figures", "doc:tableA"],
  ["c03b", "", "mu_crowd", {lg: "lg_muthoot"}], ["c03b", "forty-three", "doc:tableB", {hl: [["43%", "forty-three"]]}],
  ["c03c", "", "doc:tableB", {hl: [["43%", ""]]}], ["c03c", "how much more gold", "bangles"],
  ["c03d", "", "doc:tableB"], ["c03d", "its customers had pledged", "hands_bangles", {co: ["mu_branch"]}], ["c03d", "two hundred and nine", "doc:tableC1", {hl: [["209", "two hundred and nine"]]}],
  ["c03d", "two hundred and four", "doc:tableC", {hl: [["209", ""], ["204", "two hundred and four"]]}],
  ["c03e", "", "doc:tableC", {hl: [["43%", "loans went up"], ["204", "gold went down"]]}],
  ["c04a", "", "chains4"], ["c04a", "dearer gold", "bars"], ["c04a", "or more lent", "notes"],
  ["c04b", "", "logo:lg_muthoot"], ["c04b", "So all of the growth", "mu_branch2", {lg: "lg_muthoot"}],
  ["c04c", "", "bride_hands"],
  ["c04d", "", "doc:deck", {hl: [["Gold Price/gm", "the price"]]}],
  ["c04e", "", "ltv", {v: [1, 1], l: [0.57, 0.66], from: "lending more", to: "thinner", lbl: {loan: "lending more", cushion: "safety cushion"}}],
  ["c04f", "", "amma"], ["c04f", "On average", "ltv", {v: [1, 1], l: [0.66, 0.66], limit: "well inside", lbl: {limit: "Reserve Bank"}}],
  ["c04g", "", "woman_saree", {lg: "lg_muthoot"}],
  ["c04h", "", "logo:lg_muthoot"], ["c04h", "Manappuram", "mana_ad", {lg: "lg_manappuram"}], ["c04h", "IIFL", "iifl_ad", {lg: "lg_iifl"}],
  ["c04k", "", "mu_weigh", {lg: "lg_muthoot"}], ["c04k", "not more gold", "bangle_display"],
  ["c05a", "", "pour"], ["c05a", "When gold falls", "chain_box"], ["c05a", "And loans already", "amma"],
  ["c05b", "", "ltv", {v: [1, 0.7], l: [0.7, 0.7], from: "If gold falls", to: "all of the gold", lbl: {loan: "Take a loan"}}],
  ["c05d", "", "ltv", {v: [0.7, 0.7], l: [0.7, 0.7], interest: ["interest counts", "limit too"], limit: "limit too", lbl: {interest: "interest counts", loan: "bullet loan"}}],
  ["c05e", "", "pohar"], ["c05e", "In a falling market", "bars"],
  ["c06a", "", "amma", {co: ["notes"]}], ["c06a", "The Reserve Bank", "rbi_bldg", {lg: "lg_rbi"}],
  ["c06b", "", "ltv", {v: [0.7, 0.7], l: [0.7, 0.5], from: "pay part", to: "add more gold", limit: "", lbl: {loan: "pay part", limit: "inside the limit"}}],
  ["c06c", "", "bangles"], ["c06c", "The rules say", "logo:lg_rbi"], ["c06c", "and any extra", "hands_bangles", {co: ["amma_c"]}],
  ["c06d", "", "ltv", {v: [0.74, 0.6], l: [0.7, 0.7], from: "keeps falling", to: "harder to close", limit: ""}],
  ["c07a", "", "stairs", {lit: 0, draw: true}],
  ["c07b", "", "stairs", {lit: 1}],
  ["c07c", "", "rbi_hq", {lg: "lg_rbi", co: ["village"]}],
  ["c07d", "", "stairs", {lit: 2}], ["c07d", "Branches", "bank_hall"],
  ["c07e", "", "stairs", {lit: 3}], ["c07e", "These only appear", "bangle_display"],
  ["c07f", "", "iifl_ad", {lg: "lg_iifl"}], ["c07f", "Its results release", "doc:iiflq", {hl: [["As gold loan growth moderates, we expect home loans and secured MSME lending to gain momentum", "As gold"]]}],
  ["c07g", "", "mu_crowd", {lg: "lg_muthoot"}],
  ["c07h", "", "chains4", {lg: "lg_iifl"}], ["c07h", "rose from", "doc:gnpa", {reveal: [["0.12%", "one rupee"], ["0.90%", "about nine"]]}], ["c07h", "Still small", "chart:beads", {red: [1, 9], from: "Still small", to: "wrong direction"}],
  ["c07i", "", "stairs", {lit: 1, here: true}],
  ["c07j", "", "heart"], ["c07j", "every gold lender", "jstore"], ["c07j", "Bigger loans", "notes"],
  ["c07k", "", "rewind"],
  ["c08a", "", "amma"], ["c08a", "Banks lend", "sbi_branch"], ["c08a", "same rulebook", "logo:lg_rbi"],
  ["c08b", "", "logo:lg_sbi"], ["c08b", "says its personal", "doc:sbi", {hl: [["Personal Gold", "personal gold loans"]]}],
  ["c08c", "", "sbi_hq", {lg: "lg_sbi"}], ["c08c", "gold is a small slice", "chart:coins", {gold: "three rupees"}],
  ["c08d", "", "woman_saree"], ["c08d", "What decides it", "amma_walk"],
  ["c09a", "", "bride_namaste"], ["c09a", "For jewellers", "pour"],
  ["c09b", "", "bangle_display"], ["c09b", "the World Gold Council", "logo:lg_wgc"],
  ["c09c", "", "bangles"],
  ["c09d", "", "ti_imprint", {lg: "lg_titan", co: ["ti_durga"]}], ["c09d", "Kalyan", "kalyan_store", {lg: "lg_kalyan", co: ["kj_neck"]}],
  ["c09e", "", "bride_nose"], ["c09e", "The World Gold Council", "logo:lg_wgc"], ["c09e", "Jewellers sold", "diwali_sale"],
  ["c09f", "", "amma_door"], ["c09f", "But a jeweller", "chains4"],
  ["c09h", "", "notes"],
  ["c10a", "", "heart"], ["c10a", "Any lender", "chain_box"],
  ["c10b", "", "wedding"], ["c10b", "It's branches", "sbi_branch"], ["c10b", "cheap money", "bank_hall"], ["c10b", "accurate valuation", "jstore"], ["c10b", "discipline", "rbi_bldg"],
  ["c10c", "", "rbi_hq"],
  ["c10d", "", "village"],
  ["c10e", "", "amma", {co: ["hands_bangles"]}], ["c10e", "Same weight", "pohar"], ["c10e", "The only thing", "bars"], ["c10e", "And as we've seen", "pohar"],
];
type Word = [string, string, string, boolean?, string?];   // 5th: phrase where the word must be gone   // [line, phrase, on-screen text (spoken), serif number?]
const W: Word[] = [
  ["c01b", "Same weight", "SAME WEIGHT"], ["c01b", "Same purity", "SAME PURITY"], ["c01b", "Same box", "SAME BOX"],
  ["c01c", "fourteen", "−14.5%", true], ["c01d", "loan", "THE LOAN: UNCHANGED"],
  ["c01e", "nearly doubled", "NEARLY ×2", true],
  ["c01f", "companies", "LENDERS?"], ["c01f", "banks", "BANKS?"], ["c01f", "jewellers", "JEWELLERS?"],
  ["c02a", "part of that value", "PART, NEVER ALL"],
  ["c02b", "loan-to-value", "LOAN-TO-VALUE"],
  ["c02c", "caps it", "RBI CAPS IT"], ["c02d", "whole life", "FOR ITS WHOLE LIFE"],
  ["c03a", "thirtieth of September", "30 SEP", true], ["c03b", "forty-three", "+43%", true],
  ["c03c", "how much more gold", "HOW MUCH MORE GOLD?"],
  ["c03d", "two hundred and nine", "209 t", true], ["c03d", "two hundred and four", "204 t", true],
  ["c03e", "loans went up", "LOANS UP"], ["c03e", "gold went down", "GOLD DOWN"], ["c03e", "How?", "HOW?"],
  ["c04a", "more gold", "MORE GOLD"], ["c04a", "dearer gold", "DEARER GOLD"], ["c04a", "more lent", "MORE LENT ON EACH GRAM"],
  ["c04b", "slightly backwards", "SLIGHTLY BACKWARDS"], ["c04c", "almost half", "≈ 1½×", true],
  ["c04d", "the price", "THE PRICE"], ["c04e", "thinner", "THINNER"],
  ["c04f", "wrongdoing", "NOT WRONGDOING"], ["c04f", "well inside", "WELL INSIDE THE LIMITS"],
  ["c04g", "more active customers", "MORE ACTIVE CUSTOMERS"], ["c04h", "nearly doubled", "NEARLY ×2", true],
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
  ["c07h", "one rupee", "≈1 IN 1,000", true], ["c07h", "about nine", "≈9 IN 1,000", true], ["c07h", "before the fall", "BEFORE THE FALL"],
  ["c07i", "stage one", "STAGE ONE"], ["c07j", "looked brilliant", "LOOKED BRILLIANT"],
  ["c07k", "can take back", "IT CAN TAKE IT BACK"],
  ["c08a", "same rulebook", "SAME RULEBOOK"], ["c08b", "nearly doubled", "NEARLY ×2", true],
  ["c08c", "three rupees", "≈3 IN 100", true], ["c08d", "can repay", "CAN THE BORROWER REPAY?"],
  ["c09a", "a twist", "A TWIST"], ["c09b", "far more", "FAR MORE"], ["c09c", "twenty-nine", "−29% BY WEIGHT", true],
  ["c09d", "income grew", "INCOME GREW", false, "Kalyan"], ["c09d", "revenue grew", "REVENUE GREW"],
  ["c09e", "Less gold, more money", "LESS GOLD, MORE MONEY"], ["c09e", "price-led", "PRICE-LED"],
  ["c09f", "less revenue", "LESS REVENUE"], ["c09h", "count the grams", "COUNT THE GRAMS"],
  ["c10a", "not the moat", "GOLD IS NOT THE MOAT"],
  ["c10b", "trust", "TRUST"], ["c10b", "branches close to home", "BRANCHES CLOSE TO HOME"], ["c10b", "cheap money", "CHEAP MONEY"],
  ["c10b", "accurate valuation", "ACCURATE VALUATION"], ["c10b", "discipline", "DISCIPLINE"],
  ["c10c", "find out", "NOW WE'LL FIND OUT"], ["c10d", "If gold stops rising", "IF GOLD STOPS RISING"],
  ["c10e", "Same weight", "SAME WEIGHT"], ["c10e", "Same purity", "SAME PURITY"], ["c10e", "the price", "THE PRICE"],
];
/** logo stamps on the spoken name, while another picture is on screen */
const L: [string, string, string][] = [
  ["c03b", "Muthoot", "lg_muthoot"], ["c04d", "Muthoot's own presentation", "lg_muthoot"], ["c04e", "Muthoot's own safety", "lg_muthoot"], ["c04f", "Muthoot", "lg_muthoot"], ["c04f", "Reserve Bank", "lg_rbi"],
  ["c07g", "Muthoot says", "lg_muthoot"], ["c02c", "Reserve Bank", "lg_rbi"], ["c07c", "Reserve Bank", "lg_rbi"],
  ["c05d", "the Reserve Bank says", "lg_rbi"], ["c09b", "World Gold Council", "lg_wgc"],
];
const SRC: Record<string, string> = {
  c01c: "IBJA", c01e: "Lenders' Q2 FY27 filings", c02a: "RBI Directions, 2025", c02c: "RBI Directions, 2025", c02d: "RBI Directions, 2025",
  c03a: "Muthoot Finance, Q2 FY27", c03b: "Muthoot Finance, Q2 FY27", c03c: "Muthoot Finance, Q2 FY27", c03d: "Muthoot Finance, Q2 FY27", c03e: "Muthoot Finance, Q2 FY27",
  c04c: "Our calculation from Muthoot Finance, Q2 FY27", c04d: "Muthoot Finance, Q2 FY27", c04e: "Muthoot Finance, Q2 FY27", c04g: "Muthoot Finance, Q2 FY27",
  c04h: "Manappuram, IIFL, Q2 FY27", c05d: "RBI Directions, 2025", c05e: "RBI Directions, 2025", c06a: "RBI Directions, 2025", c06c: "RBI Directions, 2025",
  c07c: "RBI sectoral credit, Sep 2026", c07f: "IIFL Finance, Q2 FY27", c07g: "Muthoot Finance, Q2 FY27", c07h: "IIFL's figures, Q2 FY27",
  c08a: "RBI Directions, 2025", c08b: "SBI, Q2 FY27", c08c: "Our calculation from SBI, Q2 FY27", c09b: "World Gold Council", c09c: "World Gold Council",
  c09d: "Titan, Kalyan, Q2 FY27", c09e: "World Gold Council", c09f: "World Gold Council",
};
const CH: Record<string, string> = {"01": "01 · The same chain", "02": "02 · How a gold loan works", "03": "03 · The number that stopped me",
  "04": "04 · The sum behind the boom", "05": "05 · Run it backwards", "06": "06 · Amma gets a letter", "07": "07 · The three stages",
  "08": "08 · What about banks?", "09": "09 · The twist: jewellers", "10": "10 · Gold is not the moat"};
/** AK's scans, a different sheet per chapter; the overlay boils through three others */
const BG: Record<string, string> = {"01": "gold_light.jpg", "02": "newsprint.jpg", "03": "newspaper_folded.jpg", "04": "gold_fade.jpg", "05": "stained.jpg",
  "06": "newsprint.jpg", "07": "newspaper_folded.jpg", "08": "stained.jpg", "09": "gold_light.jpg", "10": "gold_fade.jpg"};

// ---------------------------------------------------------------- timeline
type Span = {a: number; z: number; pic: string; k: string; o: any};
const PICS: Span[] = P.map(([k, p, pic, o], i) => ({a: i === 0 ? 0 : at(k, p), z: 0, pic, k, o: o ?? {}}));
PICS.forEach((s, i) => (s.z = i + 1 < PICS.length ? PICS[i + 1].a : GOLDV5_FRAMES));
const WORDS = W.map(([k, p, t, num, until], i) => ({a: at(k, p), z: 0, t, num: !!num, k, p, until}));
WORDS.forEach((w, i) => {
  const nxt = i + 1 < WORDS.length ? WORDS[i + 1].a : GOLDV5_FRAMES;
  w.z = Math.min(nxt, Math.max(sentEnd(w.k, w.p), w.a + 29));   // held at least 1.2 s
  if (w.until) w.z = Math.min(w.z, at(w.k, w.until));
});
const LOGOS = L.map(([k, p, n]) => { const a = at(k, p); const z = Math.min(lineEnd(k), (PICS.find((s) => s.a > a)?.a ?? GOLDV5_FRAMES)); return {a, z: Math.max(z, a + 36), n}; });
const chapterAt = (f: number) => { let c = "01"; for (const k of ORDER) if (fr(BEAT[k]) - 3 <= f) c = k.slice(1, 3); return c; };
const lineAt = (f: number) => { let l = ORDER[0]; for (const k of ORDER) if (fr(BEAT[k]) - 3 <= f) l = k; return l; };
const isBoard = (pic: string) => pic === "ltv" || pic === "stairs";
const boardAt = (f: number) => { const s = PICS.find((p) => p.a <= f && f < p.z); return !!s && isBoard(s.pic); };

// ---------------------------------------------------------------- paper pieces
const edge = (seed: string) => {   // irregular cut-paper edge
  const pts: string[] = [], n = 14;
  const j = (i: number, t: string) => (random(`${seed}${t}${i}`) - 0.5) * 1.2;
  for (let i = 0; i <= n; i++) pts.push(`${(i / n) * 100}% ${0.6 + j(i, "t")}%`);
  for (let i = 0; i <= n; i++) pts.push(`${99.4 + j(i, "r")}% ${(i / n) * 100}%`);
  for (let i = n; i >= 0; i--) pts.push(`${(i / n) * 100}% ${99.4 + j(i, "b")}%`);
  for (let i = n; i >= 0; i--) pts.push(`${0.6 + j(i, "l")}% ${(i / n) * 100}%`);
  return `polygon(${pts.join(",")})`;
};
/** drop-in on twos plus a slight boil; `delay` staggers the cut-outs */
const Enter: React.FC<{f: number; seed: string; children: React.ReactNode; rot?: number; delay?: number}> = ({f, seed, children, rot = 0, delay = 0}) => {
  const g = f - delay; if (g < 0) return null;
  const d = Math.floor(two(g) / 2);
  const drop = [-34, -10, 3, 0][Math.min(d, 3)], sc = [1.06, 1.015, 0.998, 1][Math.min(d, 3)];
  const jit = (random(`${seed}-${Math.floor(two(g) / 6)}`) - 0.5) * 0.5;
  return <div style={{position: "absolute", inset: 0, transform: `translateY(${drop}px) rotate(${rot + jit}deg) scale(${sc})`}}>{children}</div>;
};
const Tape: React.FC<{x: number; y: number; rot: number}> = ({x, y, rot}) => (
  <div style={{position: "absolute", left: x - 90, top: y - 28, width: 180, height: 56, overflow: "hidden", transform: `rotate(${rot}deg)`, opacity: 0.92,
    boxShadow: "1px 2px 3px rgba(0,0,0,0.18)"}}>
    <Img src={TX("kraft_scrap.png")} style={{width: 520, marginLeft: -160, marginTop: -120}}/>
  </div>
);
/** one cut-out print centred on (x, y), fitted inside bw×bh and never blown up past 2.3× its pixels */
const Card: React.FC<{name: string; x: number; y: number; bw: number; bh: number; tape?: boolean; border?: number}> = ({name, x, y, bw, bh, tape, border = 14}) => {
  const m = GM5[name]; const s = Math.min(bw / m.w, bh / m.h, 2.3); const w = m.w * s, h = m.h * s;
  const img = m.f.endsWith(".mp4")
    ? <OffthreadVideo src={M(m.f)} muted style={{width: w, height: h, objectFit: "cover", display: "block"}}/>
    : <Img src={M(m.f)} style={{width: w, height: h, objectFit: "cover", display: "block"}}/>;
  return (
    <>
      <div style={{position: "absolute", left: x - w / 2 - border, top: y - h / 2 - border, filter: "drop-shadow(8px 10px 7px rgba(40,25,10,0.45))"}}>
        <div style={{background: "#F4EFE4", padding: border, clipPath: edge(name + x)}}>{img}</div>
      </div>
      {tape ? <Tape x={x + (random(name + "tx") - 0.5) * w * 0.4} y={y - h / 2 - 4} rot={(random(name + "tr") - 0.5) * 10}/> : null}
    </>
  );
};
const Sticker: React.FC<{name: string; w: number; x: number; y: number; rot?: number}> = ({name, w, x, y, rot = -3}) => {
  const m = GM5[name]; const h = (w * m.h) / m.w;
  return (
    <div style={{position: "absolute", left: x - w / 2 - 22, top: y - h / 2 - 22, padding: 22, background: "#FFFDF7", transform: `rotate(${rot}deg)`,
      clipPath: edge(name + "s"), filter: "drop-shadow(6px 7px 5px rgba(40,25,10,0.42))"}}>
      <Img src={M(m.f)} style={{width: w, height: h, display: "block"}}/>
    </div>
  );
};
const logoW = (n: string, h: number, max: number) => Math.min(max, (h * GM5[n].w) / GM5[n].h);
/** camera: slow push and a seeded drift across the paper */
const Camera: React.FC<{f: number; dur: number; seed: string; children: React.ReactNode}> = ({f, dur, seed, children}) => {
  const p = clamp01(f / Math.max(72, dur));   // push kept to 6% so the print never rides into the band
  const dir = random(seed + "d") < 0.5 ? -1 : 1, dy = (random(seed + "y") - 0.5) * 30;
  return <AbsoluteFill style={{transform: `translate(${dir * 44 * p}px, ${dy * p}px) scale(${1 + 0.06 * p})`}}>{children}</AbsoluteFill>;
};
/** the collage: main print 60-80% of the frame, up to two cut-outs overlapping its edges, optional logo stamp */
const Collage: React.FC<{f: number; dur: number; name: string; o: any}> = ({f, dur, name, o}) => {
  const co: string[] = o.co ?? [];
  const main = co.length === 0 ? {x: 960, y: 520, bw: 1580, bh: 750} : co.length === 1 ? {x: 880, y: 520, bw: 1440, bh: 740} : {x: 960, y: 520, bw: 1340, bh: 730};
  const spots = co.length === 1 ? [{x: 1530, y: 700, bw: 620, bh: 440}] : [{x: 400, y: 730, bw: 560, bh: 400}, {x: 1530, y: 340, bw: 540, bh: 380}];
  const rot = (random(`r-${name}-${dur}`) - 0.5) * 3;
  return (
    <Camera f={f} dur={dur} seed={name + dur}>
      <Enter f={f} seed={name} rot={rot}><Card name={name} {...main} tape/></Enter>
      {co.map((c, i) => <Enter key={c} f={f} seed={c + i} rot={[4, -5][i] + rot} delay={8 + i * 6}><Card name={c} {...spots[i]} border={11}/></Enter>)}
      {o.lg ? <Enter f={f} seed={o.lg} delay={4}><Sticker name={o.lg} w={logoW(o.lg, 150, 340)} x={co.length === 2 ? 1530 : 330} y={co.length === 2 ? 700 : 250} rot={-4}/></Enter> : null}
    </Camera>
  );
};
const LogoBoard: React.FC<{f: number; dur: number; names: string[]}> = ({f, dur, names}) => (
  <Camera f={f} dur={dur} seed={names.join()}>
    {names.map((n, i) => { const one = names.length === 1; const x = one ? 960 : 960 + (i - 1) * 560;
      return <Enter key={n} f={f} seed={n} delay={i * 5}><Sticker name={n} w={logoW(n, one ? 520 : 280, one ? 1000 : 470)} x={x} y={470 + (one ? 0 : [30, -40, 20][i])} rot={[-3, 2, -1.5][i % 3]}/></Enter>; })}
  </Camera>
);
const Doc: React.FC<{f: number; a: number; k: string; name: string; o: any}> = ({f, a, k, name, o}) => {
  const d = GDOCS[name]; const s0 = Math.min(1720 / d.w, 720 / d.h); const w = d.w * s0, h = d.h * s0, s = w / d.w;
  const push = interpolate(f, [0, 240], [1, 1.05], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{transform: `scale(${push})`}}>
      <Enter f={f} seed={name}>
        <div style={{position: "absolute", left: 960 - w / 2, top: 520 - h / 2, width: w, height: h, background: "#fff", filter: `drop-shadow(8px 10px 7px rgba(40,25,10,0.42))${o.blur ? ` blur(${o.blur}px)` : ""}`}}>
          <Img src={staticFile(`voxplus/goldlenders/docs/${name}${o.reveal ? "_blur" : ""}.png`)} style={{width: w, height: h, display: "block"}}/>
          {(o.reveal ?? []).map(([key, phrase]: [string, string]) => {   // blurred cell comes sharp, left to right, on its spoken word
            const r = (d.rects as any)[key][0]; const p = clamp01((two(f) - (at(k, phrase) - a)) / 12); if (p <= 0) return null;
            return <div key={"rv" + key} style={{position: "absolute", left: r[0] * s - 6, top: r[1] * s - 4, width: (r[2] * s + 12) * p, height: r[3] * s + 8, overflow: "hidden"}}>
              <Img src={staticFile(`voxplus/goldlenders/docs/${name}.png`)} style={{position: "absolute", left: -(r[0] * s - 6), top: -(r[1] * s - 4), width: w, height: h, maxWidth: "none"}}/></div>;
          })}
          {[...(o.hl ?? []), ...(o.reveal ?? [])].map(([key, phrase]: [string, string]) => {
            const rs = (d.rects as any)[key]; if (!rs) return null;
            const p = phrase ? clamp01((two(f) - (at(k, phrase) - a)) / 12) : 1;   // wipe left to right in 0.5 s on the word
            if (p <= 0) return null;
            return rs.map((r: number[], i: number) => <div key={key + i} style={{position: "absolute", left: r[0] * s - 4, top: r[1] * s - 2, width: (r[2] * s + 8) * p, height: r[3] * s + 4,   // rects are [x, y, w, h]
              background: YEL, mixBlendMode: "multiply", opacity: 0.9}}/>);
          })}
        </div>
      </Enter>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- line art on the dark board
const Board: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill>
    <div style={{position: "absolute", left: 70, top: 124, width: 1780, height: 716, clipPath: edge("board"), filter: "drop-shadow(8px 10px 8px rgba(30,20,10,0.5))"}}>
      <Img src={TX("gold_dark.jpg")} style={{position: "absolute", width: 1780, height: 716, objectFit: "cover"}}/>
      <div style={{position: "absolute", inset: 0, background: "rgba(22,18,13,0.8)"}}/>
    </div>
    {children}
  </AbsoluteFill>
);
/** stroke that draws itself: pathLength 1, p = 0..1 */
const draw = (p: number): React.SVGProps<SVGPathElement> => ({pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - p, opacity: p > 0 ? 1 : 0} as any);
const Lbl: React.FC<{x: number; y: number; t: string; p: number; c?: string; size?: number}> = ({x, y, t, p, c = CREAM, size = 34}) =>
  p > 0 ? <text x={x} y={y + (1 - p) * 10} textAnchor="middle" fill={c} opacity={p} style={{fontFamily: F.sans, fontWeight: 900, fontSize: size, letterSpacing: 2}}>{t}</text> : null;
const chainLinks = (n = 17) => Array.from({length: n}, (_, i) => {
  const t = i / (n - 1), x = 300 + 300 * t, y = 210 + 175 * Math.sin(Math.PI * t), ang = Math.atan2(175 * Math.PI * Math.cos(Math.PI * t), 300) * 180 / Math.PI;
  return {x, y, ang, flat: i % 2 === 0};
});
/** loan-to-value: chain on a scale; the gold's value as a long box; the loan fills part of it, the rest is the cushion (dotted).
 *  v = value (1 = full width), l = loan, both animating between two spoken phrases; labels appear on their spoken words */
const Ltv: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const g = two(f);
  const ev = (ph: string | undefined, d = 12, fallback = 0) => ph === undefined ? (o.intro ? clamp01((g - fallback) / 8) : 1) : clamp01((g - (at(k, ph) - a)) / d);   // a returning board is already drawn
  const intro = o.intro ?? {};
  const pChain = ev(intro.chain, 14), pScale = ev(intro.scale, 14, 2), pValue = ev(intro.value, 14, 4), pLoan = ev(intro.loan, 12, 6), pCush = ev(intro.cushion, 14, 8);
  const t0 = o.from ? at(k, o.from) - a : 0, t1 = o.to ? at(k, o.to) - a : 1, pm = clamp01((g - t0) / Math.max(1, t1 - t0));
  const v = o.v[0] + (o.v[1] - o.v[0]) * pm, l = o.l[0] + (o.l[1] - o.l[0]) * pm;
  const X0 = 760, Y0 = 300, H = 140, U = 980, VW = U * v, LW = U * l * pLoan, LWf = U * l;
  const iw = o.interest ? U * 0.07 * clamp01((g - (at(k, o.interest[0]) - a)) / Math.max(1, at(k, o.interest[1]) - at(k, o.interest[0]))) : 0;
  const over = LWf + iw > VW;
  const lbl = o.lbl ?? {}, lb = (key: string) => (lbl[key] !== undefined ? ev(lbl[key], 8) : 0);
  const pNotes = intro.notes !== undefined ? ev(intro.notes, 16) : 1;
  const nx = X0 + LWf / 2 + (1500 - X0 - LWf / 2) * pNotes, ny = Y0 + H / 2 + (640 - Y0 - H / 2) * pNotes;
  const pLimit = o.limit !== undefined ? ev(o.limit, 10) : 0, xl = X0 + 0.75 * VW;
  const amma = GM5.amma_c;
  return (
    <Board>
      <svg width={1920} height={1080} style={{position: "absolute", inset: 0}} fill="none" stroke={CREAM} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
        {/* Amma's chain, link by link */}
        {chainLinks().map((c, i, all) => i / all.length < pChain
          ? <ellipse key={i} cx={c.x} cy={c.y} rx={c.flat ? 19 : 17} ry={c.flat ? 10 : 3} transform={`rotate(${c.ang} ${c.x} ${c.y})`} stroke={AMB}/> : null)}
        <circle cx={450} cy={402} r={20} stroke={AMB} opacity={pChain >= 1 ? 1 : 0}/>
        {/* the scale that weighs it */}
        <path d="M250 450 L650 450" {...draw(pScale)}/>
        <path d="M280 450 L250 600 L650 600 L620 450" {...draw(pScale)}/>
        <path d="M400 500 L500 500 L500 560 L400 560 Z" {...draw(pScale)} strokeWidth={4}/>
        {/* the gold's value */}
        <path d={`M${X0} ${Y0} L${X0 + VW} ${Y0} L${X0 + VW} ${Y0 + H} L${X0} ${Y0 + H} Z`} {...draw(pValue)} stroke={AMB}/>
        {/* the loan */}
        <rect x={X0} y={Y0} width={Math.min(LW, Math.max(0, VW))} height={H} fill={AMB} stroke="none" opacity={0.92}/>
        {over ? <rect x={X0 + VW} y={Y0} width={Math.max(0, LWf + iw - VW) * pLoan} height={H} fill={RED} stroke="none" opacity={0.9}/> : null}
        {iw > 0 && !over ? <rect x={X0 + LWf} y={Y0} width={iw} height={H} fill={RED} stroke="none" opacity={0.85}/> : null}
        <path d={`M${X0 + LWf} ${Y0 - 30} L${X0 + LWf} ${Y0 + H + 30}`} {...draw(pLoan)}/>
        {/* the cushion: what is left of the value, ringed with a dotted line */}
        {!over && VW - LWf - iw > 4 ? <rect x={X0 + LWf + iw + 12} y={Y0 + 12} width={Math.max(0, VW - LWf - iw - 24) * pCush} height={H - 24} stroke={CREAM} strokeDasharray="2 14" strokeWidth={6} opacity={pCush > 0 ? 1 : 0}/> : null}
        {/* the limit */}
        {o.limit !== undefined ? <path d={`M${xl} ${Y0 - 50} L${xl} ${Y0 + H + 50}`} stroke={RED} strokeWidth={5} strokeDasharray="14 10" opacity={pLimit}/> : null}
        {/* days of the loan */}
        {o.days ? Array.from({length: 12}, (_, i) => <rect key={i} x={X0 + i * (VW / 12) + 8} y={Y0 + H + 70} width={VW / 12 - 16} height={46} strokeWidth={3}
          opacity={g >= at(k, o.days) - a + i * 3 ? 1 : 0}/>) : null}
        {/* the money goes to Amma */}
        {pLoan > 0.5 ? [0, 1, 2].map((i) => <g key={i} transform={`translate(${nx - 70 + i * 10} ${ny - 22 - i * 12})`}>
          <rect width={140} height={64} rx={6} fill="#2A241B" stroke={AMB} strokeWidth={4}/>
          <text x={70} y={46} textAnchor="middle" fill={AMB} stroke="none" style={{fontFamily: F.serif, fontSize: 40}}>₹</text></g>) : null}
      </svg>
      {amma ? <div style={{position: "absolute", left: 1640 - 110, top: 640 - 110, width: 220, height: 220, borderRadius: 110, overflow: "hidden", border: `6px solid ${CREAM}`}}>
        <Img src={M(amma.f)} style={{width: 220, height: 220, objectFit: "cover"}}/></div> : null}
      <svg width={1920} height={1080} style={{position: "absolute", inset: 0}}>
        <Lbl x={X0 + LWf / 2} y={Y0 - 26} t="LOAN" p={lb("loan")} c={AMB}/>
        <Lbl x={X0 + VW / 2} y={Y0 + H + 52} t="GOLD'S VALUE" p={lb("value")}/>
        <Lbl x={X0 + (LWf + iw + VW) / 2} y={Y0 - 26} t="CUSHION" p={!over && VW - LWf > 60 ? lb("cushion") : 0}/>
        <Lbl x={X0 + LWf + iw / 2 + 40} y={Y0 + H + 52} t="INTEREST" p={lb("interest")} c={RED}/>
        <Lbl x={xl} y={Y0 - 64} t="LIMIT" p={lb("limit")} c={RED} size={30}/>
      </svg>
    </Board>
  );
};
/** the three stages as a staircase drawn in line art; lit steps fill gold */
const Stairs: React.FC<{f: number; o: any}> = ({f, o}) => {
  const g = two(f), p = o.draw ? clamp01(g / 18) : 1;
  const steps = [[330, 250], [730, 420], [1130, 590]];
  return (
    <Board>
      <svg width={1920} height={1080} style={{position: "absolute", inset: 0}} fill="none" stroke={CREAM} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
        {steps.map(([x, y], i) => { const on = o.here ? i === 0 : i < o.lit;
          return <g key={i}>
            {on ? <rect x={x} y={y} width={400} height={790 - y} fill={AMB} opacity={0.22} stroke="none"/> : null}
            <path d={`M${x} ${y} L${x + 400} ${y}`} stroke={on ? AMB : CREAM} strokeWidth={on ? 10 : 6} {...draw(clamp01(p * 3 - i))}/>
            <path d={`M${x + 400} ${y} L${x + 400} ${y + 170}`} {...draw(clamp01(p * 3 - i - 0.5))}/>
            <text x={x + 200} y={y - 30} textAnchor="middle" fill={on ? AMB : CREAM} stroke="none" opacity={clamp01(p * 3 - i)} style={{fontFamily: F.serif, fontSize: 96}}>{i + 1}</text>
          </g>; })}
        {o.here ? <circle cx={530} cy={250 - 140} r={16 + 4 * Math.sin(g / 4)} fill={RED} stroke="none"/> : null}
      </svg>
    </Board>
  );
};
const Beads: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const [r0, r1] = o.red; const t0 = o.from ? at(k, o.from) - a : 0, t1 = o.to ? at(k, o.to) - a : 1;
  const red = Math.round(r0 + (r1 - r0) * clamp01((two(f) - t0) / Math.max(1, t1 - t0)));
  const pick = [...new Set(Array.from({length: 9}, (_, i) => Math.floor(random("bead" + i) * 1000)))].slice(0, red);
  return (
    <Enter f={f} seed="beads">
      <div style={{position: "absolute", left: 960 - 560, top: 480 - 350, width: 1120, height: 700, background: "#F4EFE4", clipPath: edge("beads"), filter: "drop-shadow(8px 10px 7px rgba(40,25,10,0.42))"}}>
        {Array.from({length: 1000}, (_, i) => <div key={i} style={{position: "absolute", left: 30 + (i % 40) * 26.5, top: 28 + Math.floor(i / 40) * 26, width: 15, height: 15, borderRadius: 8,
          background: pick.includes(i) ? "#B3261E" : "#BDB3A3", transform: pick.includes(i) ? "scale(1.7)" : undefined}}/>)}
      </div>
    </Enter>
  );
};
const Coins: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const g = two(f) >= at(k, o.gold) - a;
  return (
    <Enter f={f} seed="coins">
      <div style={{position: "absolute", left: 960 - 450, top: 470 - 380, width: 900, height: 760, background: "#F4EFE4", clipPath: edge("coins"), filter: "drop-shadow(8px 10px 7px rgba(40,25,10,0.42))"}}>
        {Array.from({length: 100}, (_, i) => <div key={i} style={{position: "absolute", left: 50 + (i % 10) * 82, top: 40 + Math.floor(i / 10) * 70, width: 60, height: 60, borderRadius: 30,
          background: g && i < 3 ? `radial-gradient(circle at 35% 30%, #F3D27A, ${GOLD} 65%)` : "#CFC6B6", boxShadow: "1px 2px 2px rgba(0,0,0,0.2)"}}/>)}
      </div>
    </Enter>
  );
};
/** signature beat: the boom's pictures run backwards in quick hard cuts, then the gold holds */
const Rewind: React.FC<{f: number; dur: number}> = ({f, dur}) => {
  const seq = ["bride_hands", "chain_box", "wedding", "bars"];
  const i = Math.min(seq.length - 1, Math.floor(f / 7));
  return <Collage key={seq[i] + i} f={f - i * 7} dur={dur} name={seq[i]} o={{}}/>;
};
const Picture: React.FC<{s: Span}> = ({s}) => {
  const f = useCurrentFrame(), dur = s.z - s.a;
  if (s.pic.startsWith("doc:")) return <Doc f={f} a={s.a} k={s.k} name={s.pic.slice(4)} o={s.o}/>;
  if (s.pic.startsWith("logo:")) return <LogoBoard f={f} dur={dur} names={[s.pic.slice(5)]}/>;
  if (s.pic.startsWith("logos:")) return <LogoBoard f={f} dur={dur} names={s.pic.slice(6).split(",")}/>;
  if (s.pic === "logos3") return <LogoBoard f={f} dur={dur} names={["lg_muthoot", "lg_manappuram", "lg_iifl"]}/>;
  if (s.pic === "ltv") return <Ltv f={f} a={s.a} k={s.k} o={s.o}/>;
  if (s.pic === "stairs") return <Stairs f={f} o={s.o}/>;
  if (s.pic === "chart:beads") return <Beads f={f} a={s.a} k={s.k} o={s.o}/>;
  if (s.pic === "chart:coins") return <Coins f={f} a={s.a} k={s.k} o={s.o}/>;
  if (s.pic === "rewind") return <Rewind f={f} dur={dur}/>;
  return <Collage f={f} dur={dur} name={s.pic} o={s.o}/>;
};
const Word: React.FC<{t: string; num: boolean; a: number}> = ({t, num, a}) => {
  const f = useCurrentFrame(); const d = Math.floor(two(f) / 2); const sc = [1.18, 1.04, 0.99, 1][Math.min(d, 3)];
  const dark = boardAt(a + f);
  return (
    <div style={{position: "absolute", left: 0, right: 0, top: num ? 790 : 810, display: "flex", justifyContent: "center"}}>
      <div style={{position: "relative", transform: `scale(${sc}) rotate(-1.2deg)`, padding: num ? "0 26px" : "6px 24px"}}>
        <div style={{position: "absolute", left: 0, right: 0, top: num ? "22%" : 0, bottom: num ? "8%" : 0, background: YEL, mixBlendMode: dark ? "normal" : "multiply", opacity: 0.95}}/>
        <div style={{position: "relative", fontFamily: num ? F.serif : F.sans, fontWeight: num ? 400 : 900, fontSize: num ? 120 : 58, color: INK, whiteSpace: "nowrap", letterSpacing: num ? 0 : 0.5}}>{t}</div>
      </div>
    </div>
  );
};
const Paper: React.FC = () => {
  const f = useCurrentFrame(); const i = Math.floor(f / 10) % 3; const base = BG[chapterAt(f)];
  const over = ["newsprint.jpg", "stained.jpg", "newspaper_folded.jpg"].filter((t) => t !== base).concat(["gold_fade.jpg"]).slice(0, 3)[i];
  return (
    <AbsoluteFill>
      <Img src={TX(base)} style={{position: "absolute", width: 1920, height: 1080, objectFit: "cover"}}/>
      <Img src={TX(over)} style={{position: "absolute", width: 1920, height: 1080, objectFit: "cover", mixBlendMode: "multiply", opacity: 0.24,
        transform: `translate(${[0, -6, 4][i]}px, ${[0, 3, -5][i]}px) scale(1.02)`}}/>
    </AbsoluteFill>
  );
};
const Band: React.FC = () => {
  const f = useCurrentFrame(); const ch = chapterAt(f), k = lineAt(f), src = SRC[k];
  const st: React.CSSProperties = {position: "absolute", top: 64, fontFamily: F.sans, fontWeight: 700, fontSize: 24, color: INK, opacity: 0.72, fontVariant: "small-caps", letterSpacing: 1};
  return (
    <>
      <div style={{...st, left: 96}}>{CH[ch]}</div>
      {src ? <div style={{...st, right: 96, textAlign: "right"}}>Source: {src}</div> : null}
      <div style={{position: "absolute", left: 0, right: 0, bottom: 64, textAlign: "center", fontFamily: F.sans, fontSize: 17, color: INK, opacity: 0.62}}>Educational research, not investment advice</div>
    </>
  );
};

// ---------------------------------------------------------------- music and effects (licences in MEDIA.md), as v4
const A = (n: string) => staticFile("voxplus/audio/" + n);
const QUIET = ["c01d", "c02d", "c03c", "c03d", "c03e", "c04k", "c05b", "c06b", "c07k", "c08d", "c09h", "c10e"];
const quietSpans = QUIET.map((k) => [fr(BEAT[k]) - 6, fr(BEAT[k] + DUR[k]) + 12]);
/** planned silences: music fully out from the end of the line for this long (s) */
const SILENT = ([["c03e", 1.6], ["c07k", 1.8]] as [string, number][]).map(([k, s]) => [fr(BEAT[k] + DUR[k]) - 2, fr(BEAT[k] + DUR[k] + s)]);
const VOICE = ORDER.map((k) => [fr(BEAT[k]), fr(BEAT[k] + DUR[k])]);
const CUES: [string, string, number][] = [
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
      if (SILENT.some(([s, e]) => g >= s && g < e)) return 0;
      if (quietSpans.some(([s, e]) => g >= s && g < e)) return 0.012 * fade;
      const talking = VOICE.some(([s, e]) => g >= s - 4 && g < e + 4);
      return (talking ? 0.07 : 0.16) * fade;
    }}/>
  </Sequence>
);
const SFX: [number, string, number][] = [
  ...PICS.filter((s) => !s.pic.startsWith("chart") && !isBoard(s.pic) && s.pic !== "rewind").map((s) => [s.a, s.pic.startsWith("logo") || s.pic === "logos3" ? "sfx_thump_stamp_mpuffenbarger.wav" : "sfx_paper_slide_kingofgamers.wav", 0.35] as [number, string, number]),
  ...PICS.filter((s) => isBoard(s.pic)).map((s) => [s.a + 2, "sfx_underline_stroke_zembacraftworks.wav", 0.3] as [number, string, number]),
  ...LOGOS.map((l) => [l.a, "sfx_thump_stamp_mpuffenbarger.wav", 0.3] as [number, string, number]),
  ...WORDS.filter((w) => w.num).map((w) => [w.a, "sfx_coin_ding_greenvwbeetle.wav", 0.25] as [number, string, number]),
  ...PICS.filter((s) => s.pic.startsWith("doc:") && s.o.hl).map((s) => [s.a + 2, "sfx_underline_stroke_zembacraftworks.wav", 0.3] as [number, string, number]),
];

export const GoldV5: React.FC<{voice?: boolean}> = ({voice = true}) => {   // voice=false: music + SFX stem for the regional tracks (25 Nov)
  useVoxFonts();
  return (
    <AbsoluteFill style={{background: "#EFE6D2"}}>
      <Paper/>
      {PICS.map((s, i) => <Sequence key={"p" + i} from={s.a} durationInFrames={Math.max(1, s.z - s.a)}><Picture s={s}/></Sequence>)}
      {LOGOS.map((l, i) => <Sequence key={"l" + i} from={l.a} durationInFrames={l.z - l.a}><Sticker name={l.n} w={logoW(l.n, 140, 300)} x={330} y={boardAt(l.a) ? 730 : 250} rot={-4}/></Sequence>)}
      {WORDS.map((w, i) => <Sequence key={"w" + i} from={w.a} durationInFrames={Math.max(1, w.z - w.a)}><Word t={w.t} num={w.num} a={w.a}/></Sequence>)}
      <Band/>
      {voice && ORDER.map((k) => <Sequence key={k} from={fr(BEAT[k])} durationInFrames={fr(DUR[k]) + 12} layout="none"><Audio src={staticFile("voxplus/goldlenders/vo2/" + k + ".wav")}/></Sequence>)}
      {CUES.map(([k, file, off], i) => { const a = Math.max(0, fr(BEAT[k]) - 12), z = i + 1 < CUES.length ? fr(BEAT[CUES[i + 1][0]]) - 12 : GOLDV5_FRAMES;
        return <Bed key={"m" + i} a={a} z={z} file={file} off={off}/>; })}
      {SFX.map(([a, file, v], i) => <Sequence key={"s" + i} from={Math.max(0, a)} durationInFrames={48} layout="none"><Audio src={A(file)} volume={v}/></Sequence>)}
    </AbsoluteFill>
  );
};
