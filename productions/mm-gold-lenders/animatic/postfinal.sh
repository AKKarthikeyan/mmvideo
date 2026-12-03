#!/bin/zsh
set -e
cd /Volumes/DarwinSSD/MMVideo
O=out/productions/mm-gold-lenders; FF=/opt/homebrew/bin/ffmpeg; FP=/opt/homebrew/bin/ffprobe
# two-pass (linear) loudnorm: one fixed gain for the whole film, so quiet passages stay quiet
J=$($FF -hide_banner -i $O/final_raw.mp4 -vn -af loudnorm=I=-14:TP=-1.5:LRA=20:print_format=json -f null - 2>&1 | sed -n "/^{/,/^}/p")
v() { echo "$J" | /usr/bin/python3 -c 'import sys,json; print(json.load(sys.stdin)[sys.argv[1]])' "$1"; }
LN="loudnorm=I=-14:TP=-1.5:LRA=20:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true"
echo "$LN"
$FF -y -v error -i $O/final_raw.mp4 -vf scale=in_range=full:out_range=tv,format=yuv420p -c:v libx264 -profile:v high -crf 16 -preset slow -r 24 -color_range tv -af $LN -ar 48000 -c:a aac -b:a 256k -movflags +faststart $O/mm-gold-lenders-final.mp4
$FF -v info -i $O/mm-gold-lenders-final.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
$FP -v 0 -select_streams v:0 -show_entries stream=codec_name,profile,r_frame_rate,width,height,pix_fmt -of csv=p=0 $O/mm-gold-lenders-final.mp4
$FP -v 0 -show_entries format=duration,size -of csv=p=0 $O/mm-gold-lenders-final.mp4
$FF -y -v error -i $O/mm-gold-lenders-final.mp4 -vf scale=1280:-2 -c:v libx264 -b:v 300k -maxrate 400k -bufsize 800k -preset slow -c:a aac -b:a 64k $O/mm-gold-lenders-final_small.mp4
$FF -y -v error -i $O/mm-gold-lenders-final.mp4 -vf "fps=1/2,scale=320:180,tile=12x21" -frames:v 1 $O/mm-gold-lenders-final_sheet.png
ls -la $O/mm-gold-lenders-final_small.mp4 | awk '{print "small", $5}'
# still 0.1 s after every cut
mkdir -p $O/check_final && rm -f $O/check_final/*(N)
/usr/bin/python3 productions/mm-gold-lenders/animatic/rep.py src/voxplus/GoldV5.tsx list | grep -E "^[0-9]+:" | awk '{split($1,a,":"); print a[1]*60+a[2]}' > /tmp/cuts.txt
n=0; for t in $(cat /tmp/cuts.txt); do n=$((n+1)); $FF -y -v error -ss $(( t + 0.1 )) -i $O/mm-gold-lenders-final.mp4 -frames:v 1 -vf scale=480:-2 $O/check_final/cut_$(printf %03d $n).jpg; done
echo "cut stills $n"
grep -nE "SOUND|ANIMATIC|SCRATCH|TODO" src/voxplus/GoldV5.tsx src/voxplus/GoldMedia5.ts || echo "grep clean"
