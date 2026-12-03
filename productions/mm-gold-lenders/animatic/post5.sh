#!/bin/zsh
cd /Volumes/DarwinSSD/MMVideo/out/productions/mm-gold-lenders
FF=/opt/homebrew/bin/ffmpeg
$FF -y -v error -i animatic_v5_raw.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k animatic_v5.mp4
$FF -v info -i animatic_v5.mp4 -af ebur128 -f null - 2>&1 | grep -A2 "Integrated loudness" | grep " I:" | tail -1
$FF -y -v error -i animatic_v5.mp4 -vf scale=1280:-2 -c:v libx264 -b:v 300k -maxrate 400k -bufsize 800k -preset slow -c:a aac -b:a 64k animatic_v5_small.mp4
$FF -y -v error -i animatic_v5.mp4 -vf "fps=1/2,scale=320:180,tile=12x21" -frames:v 1 animatic_v5_sheet.png
/opt/homebrew/bin/ffprobe -v 0 -show_entries format=duration -of csv=p=0 animatic_v5.mp4
ls -la animatic_v5.mp4 animatic_v5_small.mp4 animatic_v5_sheet.png | awk '{print $5, $9}'
grep -nE "SOUND|ANIMATIC|SCRATCH|TODO" /Volumes/DarwinSSD/MMVideo/src/voxplus/GoldV5.tsx /Volumes/DarwinSSD/MMVideo/src/voxplus/GoldMedia5.ts || echo "grep clean"
