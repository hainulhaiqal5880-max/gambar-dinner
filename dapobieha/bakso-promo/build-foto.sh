#!/usr/bin/env bash
# Builds the promo from the two real product photos (footage/foto-a.jpg, foto-b.jpg).
# KATA=SAMBAL ./build-foto.sh changes scene 2 to "TENGOK SAMBAL DIA...". Needs ffmpeg, node+playwright, python3 with opencv.
set -euo pipefail
cd "$(dirname "$0")"
K=${KATA:-KUAH}; OUT=dapobieha-bakso-30s-${K,,}.mp4
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT; mkdir "$TMP/ov"
python3 foto.py "$TMP/base.mp4" & a=$!
KATA=$K node overlay.js "$TMP/ov" & b=$!
wait $a; wait $b
ffmpeg -v error -y -i "$TMP/base.mp4" -framerate 30 -i "$TMP/ov/%04d.png" -i audio/music.mp3 -filter_complex \
 "[0][1]overlay=format=auto,format=yuv420p[v];[2]atrim=0:30,apad=whole_dur=30,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,afade=t=out:st=29.6:d=0.4[a]" \
 -map '[v]' -map '[a]' -t 30 -c:v libx264 -crf 19 -preset veryfast -profile:v high -c:a aac -b:a 192k -movflags +faststart "$OUT"
ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate:format=duration,size -of compact "$OUT"
