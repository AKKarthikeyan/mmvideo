#!/bin/zsh
# Remotion master over the stage video (served on :8797), then mux with the ffmpeg mix. Temp files on the SSD.
cd "$(dirname "$0")"; F=$PWD; ROOT=/Volumes/DarwinSSD/MMVideo-moat60; export TMPDIR=/Volumes/DarwinSSD/tmp_remotion; mkdir -p $TMPDIR
[ -s out/stage.mp4 ] || { echo "no stage.mp4"; exit 1; }
python3 -m http.server 8797 --bind 127.0.0.1 --directory out > out/http.log 2>&1 & SRV=$!
trap "kill $SRV" EXIT
sleep 1
cd $ROOT && npx remotion render productions/mm-e3-moat-check/remotion/index.ts E3 $F/out/e3_video.mp4 \
  --public-dir productions/mm-e3-moat-check/remotion/public --codec h264 --crf 19 --muted --concurrency 6 --timeout=600000 --log=info > $F/out/remotion.log 2>&1 || { echo "REMOTION FAIL"; exit 1; }
/opt/homebrew/bin/ffmpeg -y -v error -i $F/out/e3_video.mp4 -i $F/out/e3_mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart $F/out/e3_final.mp4 && echo "FINAL DONE"
