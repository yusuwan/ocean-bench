#!/bin/bash
cd /home/user/scrollcraft/builds/ocean-bench
for i in 0 1 2 3 4 5 6; do
  ffmpeg -v error -y -i out3/leg$i.mp4 -vf "scale=1080:1920:flags=lanczos,fps=24" -c:v libx264 -profile:v high -preset slow -crf 21 -g 4 -keyint_min 4 -sc_threshold 0 -pix_fmt yuv420p -an -movflags +faststart hq/leg$i.mp4
  ffmpeg -v error -y -i hq/leg$i.mp4 -frames:v 1 -c:v libwebp -quality 86 hq/p$i.webp
  echo "leg$i $(du -h hq/leg$i.mp4|cut -f1)"
done
du -ch hq/*.mp4 | tail -1
