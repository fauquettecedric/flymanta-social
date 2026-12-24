#!/bin/bash
# Reel quiz « Devinez où c'est » : build.sh <dossier des rushs Pexels> <dossier des calques> <musique.mp3> <sortie.mp4>
# Rushs attendus : hallstatt.mp4 (1080×1920), chefchaouen.mp4 (1920×1080), cappadoce.mp4 (2560×1440).
# Par lieu : 3 plans flous avec les indices (1,4 s chacun), puis la réponse nette (2 s).
set -e
P=$1; L=$2; MUS=$3; OUT=$4; T=$(mktemp -d)
enc=(-c:v libx264 -crf 19 -preset veryfast -pix_fmt yuv420p -r 30 -an)
# seg <sortie> <source> <début> <durée> <calque> <flou 0|1> <crop x ou "c"> <pan px/s>
seg(){ local o=$1 s=$2 ss=$3 d=$4 lab=$5 bl=$6 cx=$7 pan=$8
  local x; if [ "$cx" = c ]; then x="(iw-1080)/2+(t-${d}/2)*${pan}"; else x="$cx"; fi
  local vf="fps=30,scale=w='if(gt(a,1080/1920),-2,1080)':h='if(gt(a,1080/1920),1920,-2)',crop=1080:1920:x='$x':y='(ih-1920)/2',setsar=1"
  [ "$bl" = 1 ] && vf="$vf,boxblur=28:2,eq=brightness=-0.12:saturation=0.9"
  ffmpeg -v error -y -ss $ss -t $d -i "$s" -loop 1 -framerate 30 -t $d -i "$lab" -filter_complex "[0:v]$vf[b];[1:v]format=rgba,fade=in:st=0:d=0.2:alpha=1[o];[b][o]overlay=0:0:format=auto,format=yuv420p" -t $d "${enc[@]}" "$T/$o.tmp.mp4"
  mv "$T/$o.tmp.mp4" "$T/$o.mp4"; echo "file '$T/$o.mp4'" >> "$T/list.txt"; }
still(){ local o=$1 png=$2 d=$3
  ffmpeg -v error -y -framerate 30 -i "$png" -vf "format=yuv420p,loop=-1:1,trim=duration=$d,fade=in:st=0:d=0.15" "${enc[@]}" "$T/$o.tmp.mp4"
  mv "$T/$o.tmp.mp4" "$T/$o.mp4"; echo "file '$T/$o.mp4'" >> "$T/list.txt"; }
: > "$T/list.txt"
still s0 "$L/hook.png" 1.8
# lieu : <n> <source> <début> <crop> <pan>
lieu(){ local n=$1 s=$2 a=$3 cx=$4 pan=$5
  seg r${n}a "$s" $a 1.4 "$L/r${n}c1.png" 1 $cx $pan
  seg r${n}b "$s" $(echo "$a+1.4"|bc) 1.4 "$L/r${n}c2.png" 1 $cx $pan
  seg r${n}c "$s" $(echo "$a+2.8"|bc) 1.5 "$L/r${n}c3.png" 1 $cx $pan
  seg r${n}d "$s" $(echo "$a+4.3"|bc) 2.0 "$L/r${n}rev.png" 0 $cx $pan; }
lieu 1 "$P/hallstatt.mp4" 2 c 0
lieu 2 "$P/chefchaouen.mp4" 6 c 30
lieu 3 "$P/cappadoce.mp4" 1 760 0
still s9 "$L/end.png" 2.6
ffmpeg -v error -y -f concat -safe 0 -i "$T/list.txt" -c copy "$T/muet.mp4"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$T/muet.mp4")
ffmpeg -v error -y -i "$T/muet.mp4" -i "$MUS" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -af "afade=t=out:st=$(echo "$D-1.5"|bc):d=1.5" -t $D -movflags +faststart "$OUT.tmp.mp4"
mv "$OUT.tmp.mp4" "$OUT"; rm -rf "$T"; echo "$OUT ($D s)"
