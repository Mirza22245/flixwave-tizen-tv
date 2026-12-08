# Flixwave TV for Samsung Tizen

A small Tizen **Web Application** launcher for Flixwave.

## Current behavior

- Shows a TV-friendly Flixwave TV launch screen.
- Opens the Popular page using top-level navigation (not an iframe).
- Supports OK/Enter and Samsung remote Back key handling.

## Important compatibility notes

This repository contains **source code only**. It is not a built or signed WGT package.

A valid Samsung Tizen installation package must be created with Samsung's supported Tizen Baseline SDK/CLI and signed using a certificate profile accepted by the target TV. Do not rename a ZIP file to `.wgt`; that does not create a valid package.

The target URL is an external website. The app cannot guarantee that the website permits access, that its video player supports the TV browser, or that playback is available. These must be tested on the actual TV. Use only content you are authorized to access.

## Build and install

1. Install the current Samsung Tizen VS Code extension and let it install the Baseline SDK.
2. Create or import a **TV Web Application** project.
3. Copy this repository's files into the project root.
4. Create a Samsung certificate profile using Certificate Manager. Keep private keys and certificate files secret; never commit them to GitHub.
5. Build and sign the Web Application as a `.wgt` using the official SDK tools.
6. Enable Developer Mode on the TV, connect using SDB, and install the signed WGT.
7. Test launch, navigation, remote control behavior, and website playback on the actual TV.

## Manifest

- App package: `FlxwTV1234`
- App ID: `FlxwTV1234.FlixwaveTV`
- Required Tizen version: `2.3` (minimum API declaration; actual device and SDK compatibility still needs validation)
