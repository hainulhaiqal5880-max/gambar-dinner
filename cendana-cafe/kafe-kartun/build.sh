#!/usr/bin/env bash
# Bina video kartun 30 s. Perlu ffmpeg, node + playwright (Chromium), python3 + numpy.
set -euo pipefail
cd "$(dirname "$0")"
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
python3 masa.py
node render.js "$TMP/v.mp4"
ffmpeg -v error -y -i "$TMP/v.mp4" -i audio/campuran.wav -c:v copy -c:a aac -b:a 192k -t 30 -movflags +faststart cendana-cafe-kartun-30s.mp4
ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate:format=duration,size -of compact cendana-cafe-kartun-30s.mp4
