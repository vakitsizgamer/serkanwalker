# kareler + ses → videolar/ (Shorts: kapak yok). Kullanım: bash birlestir.sh <kazanç dB>
O=../../../videolar/Tahtadaki_Canavar.mp4
ffmpeg -v error -y -framerate 60 -i fr/%05d.jpg -i mix.wav -filter_complex "[0:v]scale=out_range=tv:out_color_matrix=bt709,format=yuv420p,setsar=1[v];[1:a]volume=${1:-4.7}dB,alimiter=limit=0.84:level=0,aresample=48000[s]" -map "[v]" -map "[s]" -c:v libx264 -preset fast -crf 19 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart $O
