#!/bin/zsh
# Render + loudness-normalise M&M Vox-doc Shorts (mmsv). Usage: scripts/mmsv_render.sh b2-dexter b4-mill ...
cd /Volumes/DarwinSSD/MMVideo; O=out/productions/mm-mmsv; mkdir -p $O
for id in "$@"; do
  npx remotion render src/voxplus/MMSVIndex.ts mmsv-$id $O/${id}_raw.mp4 --log=error --crf=18 || { echo "FAIL $id"; continue; }
  ffmpeg -loglevel error -y -i $O/${id}_raw.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k $O/${id}.mp4 && rm $O/${id}_raw.mp4
  echo "OK $id $(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/${id}.mp4)"
done
