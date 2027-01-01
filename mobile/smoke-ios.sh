#!/usr/bin/env bash
# Builds the app for the iPhone simulator, without signing, opens it and
# takes a screenshot. Needs a Mac with Xcode.
set -euo pipefail

mkdir -p shots
xcodebuild -project mobile/ios/App/App.xcodeproj -scheme App -configuration Debug \
  -sdk iphonesimulator -destination 'generic/platform=iOS Simulator' \
  -derivedDataPath build-ios CODE_SIGNING_ALLOWED=NO -quiet build

DEVICE=$(xcrun simctl list devices available -j |
  node -e 'const d=JSON.parse(require("fs").readFileSync(0));console.log(Object.values(d.devices).flat().filter(x=>/^iPhone/.test(x.name)).at(-1).udid)')
xcrun simctl boot "$DEVICE"
xcrun simctl bootstatus "$DEVICE" -b
xcrun simctl install "$DEVICE" build-ios/Build/Products/Debug-iphonesimulator/App.app
xcrun simctl launch "$DEVICE" com.calccents.app
sleep 15
xcrun simctl io "$DEVICE" screenshot shots/1-calculators.png
# Still running, so it did not crash on the way.
xcrun simctl spawn "$DEVICE" launchctl list | grep -q com.calccents.app
xcrun simctl shutdown "$DEVICE"
