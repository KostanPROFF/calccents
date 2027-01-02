#!/usr/bin/env bash
# Archives the iPhone app and sends it to App Store Connect.
#
# Without the three ASC_* values it stops after the archive, which is how a
# pull request proves that the release build still works. Sending a build does
# not publish anything: it only makes the build selectable in App Store Connect.
#
#   BUILD_NUMBER   has to be higher than that of every earlier upload
#   ASC_KEY_ID     the App Store Connect API key's ID
#   ASC_ISSUER_ID  the issuer ID shown above the list of keys
#   ASC_KEY_P8     the text of the downloaded AuthKey_*.p8 file
set -euo pipefail

cd "$(dirname "$0")/ios/App"
# Not a secret: Apple writes it into every app the team ships.
team_id=86GZXCJ3Q3
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

xcodebuild -version
# Signing waits for the export, where Apple's own certificate is used, so no
# certificate has to be made or kept for the build machine.
xcodebuild archive \
  -project App.xcodeproj -scheme App -configuration Release \
  -destination 'generic/platform=iOS' \
  -archivePath "$work/Calccents.xcarchive" \
  CURRENT_PROJECT_VERSION="${BUILD_NUMBER:-1}" \
  CODE_SIGNING_ALLOWED=NO -quiet

app="$work/Calccents.xcarchive/Products/Applications/App.app"
test -f "$app/public/index.html" || { echo "The pages are missing from the app" >&2; exit 1; }
for key in CFBundleIdentifier CFBundleShortVersionString CFBundleVersion DTSDKName; do
  echo "$key: $(/usr/libexec/PlistBuddy -c "Print :$key" "$app/Info.plist")"
done

if [ -z "${ASC_KEY_ID:-}" ] || [ -z "${ASC_ISSUER_ID:-}" ] || [ -z "${ASC_KEY_P8:-}" ]; then
  if [ "${REQUIRE_UPLOAD:-}" = true ]; then
    echo "Set the secrets ASC_KEY_ID, ASC_ISSUER_ID and ASC_KEY_P8 first" >&2
    exit 1
  fi
  echo "No App Store Connect key: archived, not uploaded"
  exit 0
fi

(umask 077 && printf '%s\n' "$ASC_KEY_P8" > "$work/key.p8")
cat > "$work/options.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>method</key><string>app-store-connect</string>
  <key>destination</key><string>upload</string>
  <key>signingStyle</key><string>automatic</string>
  <key>teamID</key><string>$team_id</string>
  <key>manageAppVersionAndBuildNumber</key><false/>
</dict>
</plist>
PLIST

xcodebuild -exportArchive \
  -archivePath "$work/Calccents.xcarchive" \
  -exportOptionsPlist "$work/options.plist" \
  -exportPath "$work/export" \
  -allowProvisioningUpdates \
  -authenticationKeyPath "$work/key.p8" \
  -authenticationKeyID "$ASC_KEY_ID" \
  -authenticationKeyIssuerID "$ASC_ISSUER_ID"
