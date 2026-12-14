#!/usr/bin/env bash
# Builds the "One Eave" style dinner montage from dinner/one-eave/*.png.
# Rhythm follows references/beijing-one-eave: hard cuts that speed up, slow push-in, held title card.
set -euo pipefail
cd "$(dirname "$0")"
IMG=../one-eave
TMP=$(mktemp -d)
FPS=30
FONT=/usr/share/fonts/truetype/freefont/FreeSerif.ttf

# image:seconds — slow opening, then accelerating cuts
SHOTS=(
  satay-2:2.0 rendang-4:2.0 nasi-lemak-1:2.0
  satay-1:1.2 rendang-1:1.2 nasi-lemak-2:1.0
  satay-3:0.7 rendang-2:0.7 satay-4:0.5 rendang-3:0.5
)

i=0
for s in "${SHOTS[@]}"; do
  name=${s%%:*}; dur=${s##*:}
  n=$(python3 -c "print(round($dur*$FPS))")
  i=$((i+1))
  # upscale 3x before zoompan so the push-in is smooth; centre zoom 1.00 -> ~1.06
  ffmpeg -v error -y -loop 1 -i "$IMG/$name.png" -vf \
    "scale=3840:2160:flags=lanczos,zoompan=z='1+0.06*on/$n':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=$n:s=1280x720:fps=$FPS,format=yuv420p" \
    -frames:v "$n" -c:v libx264 -crf 16 -preset medium "$TMP/$(printf %02d $i).mp4"
done

# title card: warm beige gradient, serif title fading in, held 3.5 s
ffmpeg -v error -y -f lavfi -i "color=c=black:s=1280x720:d=3.5:r=$FPS" -vf \
  "geq=r='233-32*Y/H':g='217-49*Y/H':b='195-65*Y/H',vignette=PI/5,drawtext=fontfile=$FONT:text='Makan Malam':fontsize=64:fontcolor=0x3B2A1A:x=(w-tw)/2:y=h*0.40:alpha='min(1,t/0.8)',\
drawtext=fontfile=$FONT:text='D I N N E R':fontsize=20:fontcolor=0x5A4330:x=(w-tw)/2:y=h*0.40+86:alpha='min(1,max(0,(t-0.4)/0.8))',\
fade=t=out:st=3.0:d=0.5,format=yuv420p" \
  -c:v libx264 -crf 16 -preset medium "$TMP/99.mp4"

ls "$TMP"/*.mp4 | sed "s/^/file '/; s/$/'/" > "$TMP/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$TMP/list.txt" -c copy -movflags +faststart dinner-montage.mp4
rm -rf "$TMP"
ffprobe -v error -show_entries format=duration -of csv=p=0 dinner-montage.mp4
