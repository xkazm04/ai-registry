# Render notes

## True peak above -1 dBTP (exit 3)

The encode after mastering can overshoot by a few tenths. The film is on disk, so limit its audio
at four times the sample rate and copy the picture:

```bash
ffmpeg -i film.mp4 -c:v copy -af "aresample=192000,alimiter=limit=0.8:level=false,aresample=48000" \
  -c:a aac -b:a 192k -movflags +faststart film-limited.mp4
ffmpeg -hide_banner -nostats -i film-limited.mp4 -vn -af loudnorm=I=-14:TP=-1:print_format=json -f null -
```

The second command prints `input_i` and `input_tp`: both must be inside the gate (-14 +/- 1 LUFS,
at most -1 dBTP). Keep the first file until they are, and say in the report that the final file
was limited outside the kit.

## Loudness near the edge

When the log says the master was peak-limited, raising the music's `gainDb` moves the result
very little. Lower the loudest voice clip or the fx instead of turning the bed up.

## Windows on ARM64

Remotion publishes no headless browser and no compositor for this platform. Set
`REMOTION_BROWSER_EXECUTABLE` to a local Chromium headless shell. Install the x64 compositor in a
separate folder and point `REMOTION_COMPOSITOR_DIR` at it; it runs under emulation:

```bash
npm i --no-save --force --cpu=x64 --os=win32 @remotion/compositor-win32-x64-msvc@<version of remotion in package.json>
```
