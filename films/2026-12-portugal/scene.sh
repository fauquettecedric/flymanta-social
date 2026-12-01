#!/bin/bash
# scene.sh <id> <src> <start> <dur> [crop]
set -e
id=$1; src=$2; ss=$3; d=$4
cx=${5:-(iw-1080)/2}
vf="scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920:${cx}:0,fps=30,setsar=1"
ffmpeg -v error -y -ss $ss -t $d -i "$src" -i lab-$id.png -filter_complex "[0:v]$vf[b];[1:v]format=rgba,loop=-1:1,trim=duration=$d,fps=30,fade=in:st=0.25:d=0.45:alpha=1[o];[b][o]overlay=x=0:y='if(lt(t,0.25),40,if(lt(t,0.7),40*(1-(t-0.25)/0.45),0))':format=auto,format=yuv420p" -an -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -r 30 s$id.tmp.mp4
mv s$id.tmp.mp4 s$id.mp4
