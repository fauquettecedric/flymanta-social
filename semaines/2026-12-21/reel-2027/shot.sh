#!/bin/bash
# shot.sh <out> <src> <start> <dur> <label.png> [pan px/s]
set -e
out=$1; src=$2; ss=$3; d=$4; lab=$5; pan=${6:-25}
case "$src" in
 *.jpg) inp=(-loop 1 -framerate 30 -t $d -i "$src");;
 *) inp=(-ss $ss -t $d -i "$src");;
esac
vf="scale=w='if(gt(a,1080/1920),-2,1188)':h='if(gt(a,1080/1920),2112,-2)',fps=30,crop=1080:1920:x='(iw-1080)/2+(t-${d}/2)*${pan}':y='(ih-1920)/2',setsar=1"
ffmpeg -v error -y "${inp[@]}" -loop 1 -framerate 30 -t $d -i "$lab" -filter_complex "[0:v]$vf[b];[1:v]format=rgba,fade=in:st=0:d=0.25:alpha=1[o];[b][o]overlay=0:0:format=auto,format=yuv420p" -an -t $d -c:v libx264 -crf 19 -preset veryfast -pix_fmt yuv420p -r 30 $out.tmp.mp4
mv $out.tmp.mp4 $out
