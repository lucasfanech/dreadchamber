#!/bin/bash
# Builds the Android launcher icons and splash screens from the store renders.
# Run after render.mjs (needs out/icon-512.png). Usage: bash store/render/android-icons.sh
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
res="$here/../../android/app/src/main/res"
out="$here/../out"
tmp="$(mktemp -d)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
snap() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=1 \
  --default-background-color=00000000 --virtual-time-budget=4000 --window-size="$2" --screenshot="$3" "file://$here/$1" >/dev/null 2>&1; }
snap 'icon.html?fg=1' 512,512 "$tmp/fg.png"
snap 'icon.html?bg=1' 512,512 "$tmp/bg.png"
for d in mdpi:1 hdpi:1.5 xhdpi:2 xxhdpi:3 xxxhdpi:4; do
  n=${d%%:*}; k=${d##*:}
  L=$(python3 -c "print(round(48*$k))"); A=$(python3 -c "print(round(108*$k))"); F=$(python3 -c "print(round(108*$k*0.78))")
  ffmpeg -v error -y -i "$tmp/bg.png" -vf "scale=$A:$A:flags=lanczos" "$res/mipmap-$n/ic_launcher_background.png"
  ffmpeg -v error -y -i "$tmp/fg.png" -vf "scale=$F:$F:flags=lanczos,pad=$A:$A:(ow-iw)/2:(oh-ih)/2:color=0x00000000,format=rgba" "$res/mipmap-$n/ic_launcher_foreground.png"
  # legacy icons: square with rounded corners, and round
  ffmpeg -v error -y -i "$out/icon-512.png" -vf "scale=$L:$L:flags=lanczos,format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='if(lte(pow(max(0,abs(X-W/2)-W*0.34),2)+pow(max(0,abs(Y-H/2)-H*0.34),2),pow(W*0.16,2)),255,0)'" "$res/mipmap-$n/ic_launcher.png"
  ffmpeg -v error -y -i "$out/icon-512.png" -vf "scale=$L:$L:flags=lanczos,format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='if(lte(pow(X-W/2,2)+pow(Y-H/2,2),pow(W/2,2)),255,0)'" "$res/mipmap-$n/ic_launcher_round.png"
done
# splash screens, same size as the ones Capacitor generated
for f in "$res"/drawable*/splash.png; do
  wh=$(ffprobe -v error -show_entries stream=width,height -of csv=p=0:s=, "$f")
  snap splash.html "$wh" "$tmp/s.png"
  cp "$tmp/s.png" "$f"
done
rm -rf "$tmp"
echo done
