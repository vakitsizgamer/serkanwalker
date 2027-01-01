#!/bin/bash
# dikey fragman: frd/0..3.mp4 + fragman.wav -> teslim/Noel_Babanin_Ciraklari_Fragman.mp4 (-14 LUFS, tepe -1.5)
set -e;cd "$(dirname "$0")";mkdir -p teslim;for i in 0 1 2 3;do echo "file '$PWD/frd/$i.mp4'";done>frd/l.txt
ffmpeg -y -v error -f concat -safe 0 -i frd/l.txt -c copy frd/v.mp4
O=$(ffmpeg -hide_banner -i fragman.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1|sed -n '/{/,/}/p');v(){ echo "$O"|grep "\"$1\""|grep -o '[-0-9.]*' |tail -1; }
ffmpeg -y -v error -i frd/v.mp4 -i fragman.wav -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true" -ar 48000 -c:a aac -b:a 256k -movflags +faststart teslim/Noel_Babanin_Ciraklari_Fragman.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration -of csv=p=0 teslim/Noel_Babanin_Ciraklari_Fragman.mp4;ls -la teslim/Noel_Babanin_Ciraklari_Fragman.mp4
ffmpeg -hide_banner -i teslim/Noel_Babanin_Ciraklari_Fragman.mp4 -af ebur128=peak=true -f null - 2>&1|grep -E "^ +(I|Peak|LRA):"
