#!/bin/bash
# Builds the signed release AAB (and an APK for a smoke test) into ./release/.
#   bash scripts/release.sh
# Needs: Android SDK, Android Studio's JDK, and keys/keystore.properties next to the repo
# (or DC_KEYSTORE_PROPS pointing at it). Bump versionCode in android/app/build.gradle first.
set -euo pipefail
cd "$(dirname "$0")/.."
export JAVA_HOME="${JAVA_HOME:-/Applications/Android Studio.app/Contents/jbr/Contents/Home}"
export ANDROID_HOME="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
export ADMOB_APP_ID="${ADMOB_APP_ID:-ca-app-pub-3147810181691109~1193352968}"
# the repo sits on an exFAT drive: build on the local disk
export DC_BUILD_DIR="${DC_BUILD_DIR:-$HOME/.cache/dreadchamber-build}"
npm run build
npx cap sync android
find android -name '._*' -delete
(cd android && ./gradlew --no-daemon bundleRelease assembleRelease)
mkdir -p release
cp "$DC_BUILD_DIR/app/outputs/bundle/release/app-release.aab" release/dread-chamber.aab
cp "$DC_BUILD_DIR/app/outputs/apk/release/app-release.apk" release/dread-chamber.apk
"$JAVA_HOME/bin/jarsigner" -verify release/dread-chamber.aab >/dev/null && echo "signed: release/dread-chamber.aab"
