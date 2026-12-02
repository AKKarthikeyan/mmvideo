#!/bin/zsh
# Renders the 3 stage parts one after another (internal disk is small), then joins them.
cd "$(dirname "$0")"; CLI=/Volumes/DarwinSSD/MMVideo/.agents/skills/hyperframes/scripts/plugin-cli.mjs
for i in 1 2 3; do
  [ -s out/stage_p$i.mp4 ] && continue
  cp stage_p$i.html index.html && node $CLI render --output out/stage_p$i.mp4 > out/render_p$i.log 2>&1 || { echo "FAIL p$i"; exit 1; }
done
rm -f index.html
printf "file 'stage_p1.mp4'\nfile 'stage_p2.mp4'\nfile 'stage_p3.mp4'\n" > out/parts.txt
/opt/homebrew/bin/ffmpeg -y -v error -f concat -safe 0 -i out/parts.txt -c copy out/stage.mp4 && echo "STAGE DONE"
