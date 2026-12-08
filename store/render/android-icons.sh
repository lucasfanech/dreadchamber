#!/bin/bash
# Builds the Android launcher icons and splash screens from the store renders.
# Source: store/src/logo.jpg (1024 square). Also writes out/icon-512.png. Usage: bash store/render/android-icons.sh
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
res="$here/../../android/app/src/main/res"
out="$here/../out"
tmp="$(mktemp -d)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
snap() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=1 \
  --default-background-color=00000000 --virtual-time-budget=4000 --window-size="$2" --screenshot="$3" "file://$here/$1" >/dev/null 2>&1; }
logo="$here/../src/logo.jpg"
# store icon: the logo as is
ffmpeg -v error -y -i "$logo" -vf "scale=512:512:flags=lanczos" "$out/icon-512.png"
for d in mdpi:1 hdpi:1.5 xhdpi:2 xxhdpi:3 xxxhdpi:4; do
  n=${d%%:*}; k=${d##*:}
  L=$(python3 -c "print(round(48*$k))"); A=$(python3 -c "print(round(108*$k))"); F=$(python3 -c "print(round(108*$k*0.64))"); R=$(python3 -c "print(round(108*$k*0.64*0.12))")
  # adaptive background: the logo, enlarged and blurred; foreground: the whole logo in the safe zone, rounded corners
  ffmpeg -v error -y -i "$logo" -vf "scale=$A*1.6:$A*1.6,crop=$A:$A,boxblur=$((A/20+1)):2,eq=brightness=-0.15" "$res/mipmap-$n/ic_launcher_background.png"
  ffmpeg -v error -y -i "$logo" -vf "scale=$F:$F:flags=lanczos,format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='if(lte(pow(max(0,abs(X-W/2)-(W/2-$R)),2)+pow(max(0,abs(Y-H/2)-(H/2-$R)),2),pow($R,2)),255,0)',pad=$A:$A:(ow-iw)/2:(oh-ih)/2:color=0x00000000" "$res/mipmap-$n/ic_launcher_foreground.png"
  # legacy icons: rounded square and round
  ffmpeg -v error -y -i "$logo" -vf "scale=$L:$L:flags=lanczos,format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='if(lte(pow(max(0,abs(X-W/2)-W*0.34),2)+pow(max(0,abs(Y-H/2)-H*0.34),2),pow(W*0.16,2)),255,0)'" "$res/mipmap-$n/ic_launcher.png"
  ffmpeg -v error -y -i "$logo" -vf "scale=$L:$L:flags=lanczos,format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='if(lte(pow(X-W/2,2)+pow(Y-H/2,2),pow(W/2,2)),255,0)'" "$res/mipmap-$n/ic_launcher_round.png"
done
# splash screens, same size as the ones Capacitor generated
for f in "$res"/drawable*/splash.png; do
  wh=$(ffprobe -v error -show_entries stream=width,height -of csv=p=0:s=, "$f")
  snap splash.html "$wh" "$tmp/s.png"
  cp "$tmp/s.png" "$f"
done
rm -rf "$tmp"
echo done
