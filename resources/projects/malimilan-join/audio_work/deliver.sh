# encodes the silent render once, then puts each mix under it
cd "$(dirname "$0")/.."
ffmpeg -y -v error -i audio_work/v4_silent.mp4 -an -vf "scale=1080:1920:flags=lanczos:in_range=pc:out_range=tv,format=yuv420p" -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -profile:v high -level:v 4.1 -preset slow -crf 20 -maxrate 6M -bufsize 12M -r 24 -g 48 audio_work/v4_video.mp4
put() { ffmpeg -y -v error -i audio_work/v4_video.mp4 -i "audio_work/$1.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 62 -movflags +faststart "out/$2.mp4"; }
put mix_main "Mali Milan - aise juden (final)"
put mix_voice_music "Mali Milan - aise juden (voice + music)"
put mix_voice "Mali Milan - aise juden (voice only)"
for k in alt1 alt2; do ffmpeg -y -v error -i audio_work/mix_$k.wav -c:a libmp3lame -b:a 192k "out/music option $k (audio preview).mp3"; done
