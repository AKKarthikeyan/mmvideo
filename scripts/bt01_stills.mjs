import {bundle} from "@remotion/bundler"; import {renderStill, selectComposition} from "@remotion/renderer"; import fs from "fs";
const root = "/Volumes/DarwinSSD/MMVideo"; process.chdir(root);
const serveUrl = await bundle({entryPoint: root + "/src/voxplus/BT01FilmIndex.ts", publicDir: root + "/public"});
const comp = await selectComposition({serveUrl, id: "BT01-film"});
const b = JSON.parse(fs.readFileSync(root + "/public/hand/bt01/beats.json")); let s = 12;
for (const x of b) { const l = Math.ceil((x.sec + 0.55) * 24); const fr = s + Math.floor(l * 0.88); s += l;
  await renderStill({composition: comp, serveUrl, frame: fr, output: `${root}/out/productions/bt01/check/${x.key}.jpg`, imageFormat: "jpeg", scale: 0.5}); }
console.log("done", comp.durationInFrames);
