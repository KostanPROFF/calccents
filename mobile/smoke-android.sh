#!/usr/bin/env bash
# Installs the debug APK in an emulator, opens a calculator and goes back.
# Fails if the calculators are not on the screen. Written for the GitHub
# runner, which has the Android SDK and hardware virtualisation.
set -euo pipefail

mkdir -p shots
SDK="${ANDROID_HOME:?}"
TOOLS="$SDK/cmdline-tools/latest/bin"
IMAGE='system-images;android-36;google_apis;x86_64'
# avdmanager and the emulator look in different places on the GitHub runner.
export ANDROID_AVD_HOME="$HOME/.android/avd"
mkdir -p "$ANDROID_AVD_HOME"
export PATH="$SDK/platform-tools:$SDK/emulator:$PATH"

echo 'KERNEL=="kvm", GROUP="kvm", MODE="0666", OPTIONS+="static_node=kvm"' | sudo tee /etc/udev/rules.d/99-kvm.rules >/dev/null
sudo udevadm control --reload-rules
sudo udevadm trigger --name-match=kvm

(yes || true) | "$TOOLS/sdkmanager" --install "$IMAGE" emulator platform-tools >/dev/null
echo no | "$TOOLS/avdmanager" create avd -n smoke -k "$IMAGE" -d pixel_7 --force
emulator -avd smoke -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect >shots/emulator.log 2>&1 &
sleep 5
kill -0 $! || { cat shots/emulator.log >&2; exit 1; }

timeout 300 adb wait-for-device shell 'while [ "$(getprop sys.boot_completed)" != 1 ]; do sleep 2; done'
adb install -r mobile/android/app/build/outputs/apk/debug/app-debug.apk

# The text on the screen, as the accessibility tree reports it.
screen() { adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1 && adb shell cat /sdcard/ui.xml; }
wait_for() {
  for _ in $(seq 1 30); do
    if screen | grep -qF "$1"; then return 0; fi
    sleep 2
  done
  adb exec-out screencap -p >shots/failed.png
  adb logcat -d | tail -300 >shots/logcat.txt
  echo "Not on the screen: $1" >&2
  return 1
}
# Taps the middle of the element with this text.
tap() {
  local box
  box=$(screen | tr '>' '\n' | grep -F "$1" | grep -oE 'bounds="\[[0-9]+,[0-9]+\]\[[0-9]+,[0-9]+\]"' | tail -1 | grep -oE '[0-9]+' | tr '\n' ' ')
  read -r x1 y1 x2 y2 <<<"$box"
  adb shell input tap $(((x1 + x2) / 2)) $(((y1 + y2) / 2))
}

adb shell am start -W -n com.calccents.app/.MainActivity
wait_for 'Free financial calculators'
adb exec-out screencap -p >shots/1-calculators.png

tap 'Mortgage Payment Calculator'
wait_for 'Home price'
adb exec-out screencap -p >shots/2-mortgage.png

adb shell input keyevent KEYCODE_BACK
wait_for 'Free financial calculators'
tap 'Guides'
sleep 4
adb exec-out screencap -p >shots/3-guides.png
adb emu kill || true
