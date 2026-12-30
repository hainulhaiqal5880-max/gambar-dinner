#!/usr/bin/env bash
# Builds the 30 s DAPOBIEHA bakso promo (1080x1920, 30 fps).
# Put real footage in footage/ as scene1..scene5 (.mp4 .mov .jpg .jpeg .png), then run ./build.sh
#   scene1 bowl close-up | scene2 broth pour | scene3 texture | scene4 spoon lift | scene5 full dish
# A missing scene borrows another supplied file, cropped tighter. With no footage at all, a labelled preview is built.
# Options (env): START2=1.5  start scene 2's clip at 1.5 s   SLOW2=0.5  play scene 2 at half speed
set -euo pipefail
cd "$(dirname "$0")"
FPS=30; XF=0.2
CUTS=(0 4 9 16 23 30)
LABELS=("CLOSE-UP MANGKUK BAKSO" "KUAH PANAS DITUANG" "TEKSTUR BAKSO" "SUDU ANGKAT BAKSO" "HIDANGAN PENUH")
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
shopt -s nullglob nocaseglob

files=(); have=()
for i in 1 2 3 4 5; do
  found=
  for f in footage/scene$i.*; do case "${f,,}" in *.mp4|*.mov|*.jpg|*.jpeg|*.png) found=$f; break;; esac; done
  files+=("$found"); [ -n "$found" ] && have+=("$found")
done
# natural grade only: slight contrast and warmth, never a recolour
GRADE="eq=contrast=1.04:saturation=1.06,colorbalance=rm=0.015:bm=-0.015"

scene(){
  local i=$1; k=$((i-1)); f=${files[$k]}; tight=0
  # each scene runs XF longer than its slot so the crossfades do not shift the cuts
  dur=$(python3 -c "print(${CUTS[$i]}-${CUTS[$k]}+($XF if $i<5 else 0))"); n=$(python3 -c "print(round($dur*$FPS))")
  if [ -z "$f" ] && [ ${#have[@]} -gt 0 ]; then
    f=${have[$((k % ${#have[@]}))]}; tight=1; echo "scene$i: tiada fail, guna $f"
  fi
  o="$TMP/s$i.mp4"; enc=(-frames:v "$n" -an -c:v libx264 -crf 14 -preset veryfast -pix_fmt yuv420p "$o")
  if [ -z "$f" ]; then
    ffmpeg -v error -y -f lavfi -i "color=0x4a2c1c:s=1080x1920:r=$FPS:d=$dur" -vf "vignette=PI/4,\
drawtext=font=DejaVu Sans:text='PREVIEW - MASUKKAN KLIP SEBENAR':fontsize=34:fontcolor=white@0.6:x=(w-tw)/2:y=$([ $i = 5 ] && echo 400 || echo 1010),\
drawtext=font=DejaVu Sans:text='${LABELS[$k]}':fontsize=50:fontcolor=white@0.85:x=(w-tw)/2:y=$([ $i = 5 ] && echo 460 || echo 1070)" "${enc[@]}"
    return
  fi
  h=1920; pos="(ih-oh)/2"
  # scene 5: the food fills the area above the order details
  [ $i = 5 ] && h=1000 && pos="(ih-oh)/2"
  z0=1; [ $tight = 1 ] && z0=1.35
  case "${f,,}" in
  *.mp4|*.mov)
    s="START$i"; v="SLOW$i"; sp=${!v:-1}
    len=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")
    python3 -c "import sys; sys.exit(0 if ($len-${!s:-0})/$sp >= $dur else 1)" || echo "AMARAN: $f pendek untuk scene$i (perlu ${dur}s); frame akhir akan dibekukan"
    ffmpeg -v error -y -ss "${!s:-0}" -i "$f" -vf "setpts=(PTS-STARTPTS)/$sp,fps=$FPS,scale=w=ceil(1080*$z0/2)*2:h=ceil($h*$z0/2)*2:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:$h:(iw-ow)/2:$pos,setsar=1,$GRADE,pad=1080:1920:0:0:0x1a0d08,tpad=stop_mode=clone:stop_duration=$dur" "${enc[@]}" ;;
  *)
    # slow push in on odd scenes, pull out on even ones; 2x supersampled so it does not jitter
    z="$z0+0.10*on/$n"; [ $((i%2)) = 0 ] && z="$z0+0.10-0.10*on/$n"
    ffmpeg -v error -y -i "$f" -vf "scale=2160:$((h*2)):force_original_aspect_ratio=increase:flags=lanczos,crop=2160:$((h*2)):(iw-ow)/2:$pos,setsar=1,zoompan=z='$z':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=$n:s=1080x$h:fps=$FPS,$GRADE,pad=1080:1920:0:0:0x1a0d08" "${enc[@]}" ;;
  esac
}

mkdir "$TMP/ov"; pids=()
for i in 1 2 3 4 5; do scene $i & pids+=($!); done
node overlay.js "$TMP/ov" & pids+=($!)
for p in "${pids[@]}"; do wait "$p"; done
if [ ${#have[@]} -gt 0 ]; then OUT=dapobieha-bakso-30s.mp4; else OUT=preview-tanpa-footage.mp4; fi
ffmpeg -v error -y -i "$TMP/s1.mp4" -i "$TMP/s2.mp4" -i "$TMP/s3.mp4" -i "$TMP/s4.mp4" -i "$TMP/s5.mp4" \
  -framerate $FPS -i "$TMP/ov/%04d.png" -i audio/music.mp3 -filter_complex "\
[0][1]xfade=fade:duration=$XF:offset=${CUTS[1]}[a];[a][2]xfade=fade:duration=$XF:offset=${CUTS[2]}[b];\
[b][3]xfade=fade:duration=$XF:offset=${CUTS[3]}[c];[c][4]xfade=fade:duration=$XF:offset=${CUTS[4]}[v];\
[v][5]overlay=format=auto,format=yuv420p[vo];\
[6]atrim=0:30,apad=whole_dur=30,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,afade=t=out:st=29.6:d=0.4[ao]" \
  -map '[vo]' -map '[ao]' -t 30 -c:v libx264 -crf 18 -preset veryfast -profile:v high -c:a aac -b:a 192k -movflags +faststart "$OUT"
ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate:format=duration,size -of compact "$OUT"
