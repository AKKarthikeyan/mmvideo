#!/bin/zsh
# Render + loudness-normalise Shorts pack 1203. Usage: scripts/sp1203_render.sh b1-sees m3-pricing ...
cd /Volumes/DarwinSSD/MMVideo; O=out/productions/mm-sp1203; mkdir -p $O
for id in "$@"; do
  npx remotion render src/voxplus/ShortsPackIndex.ts sp-$id $O/${id}_raw.mp4 --log=error --crf=18 || { echo "FAIL $id"; continue; }
  ffmpeg -loglevel error -y -i $O/${id}_raw.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k $O/${id}.mp4 && rm $O/${id}_raw.mp4
  echo "OK $id $(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/${id}.mp4)"
done
