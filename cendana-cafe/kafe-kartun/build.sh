#!/usr/bin/env bash
# Bina video kartun 30 s. Perlu ffmpeg, node + playwright (Chromium), python3 + numpy.
set -euo pipefail
cd "$(dirname "$0")"
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
VERSI=${1:-servis}; export VERSI   # servis | free | suasana | ros
OUT=cendana-cafe-kartun-30s.mp4; [ "$VERSI" = free ] && OUT=cendana-cafe-nasi-lemak-free-30s.mp4
[ "$VERSI" = suasana ] && OUT=cendana-cafe-suasana-servis-30s.mp4
T=30; [ "$VERSI" = ros ] && { OUT=cendana-cafe-kak-ros-35s.mp4; T=35; }
python3 masa.py "$VERSI"
node render.js "$TMP/v.mp4"
ffmpeg -v error -y -i "$TMP/v.mp4" -i audio/campuran.wav -c:v copy -c:a aac -b:a 192k -t $T -movflags +faststart "$OUT"
ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate:format=duration,size -of compact "$OUT"
