for i in 0 1 2 3; do node render.js video 1080 $i 4 > r$i.log 2>&1 & done; wait
ls fr | wc -l; cat r*.log
ffmpeg -y -loglevel error -framerate 30 -i fr/%05d.jpg -i mix.wav -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart tonho_vasa.mp4 && ls -la tonho_vasa.mp4
