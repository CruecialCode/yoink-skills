---
name: yoink-motion
description: Recreate timing, movement, interruptions or cuts from recordings, measured positions or an interaction. Use to track real frames, recover a spring or easing curve, rebuild a gesture or shot, or diagnose a match that feels wrong between the endpoints.
license: MIT
---

# Yoink · Motion

Change direction while it is moving. Two copies can land on the same pixel at the same time and feel completely different when you grab them halfway.

## Choose the clock and the moving part

Make the result playable in the destination medium. First watch at normal speed. Mark the event that starts the motion, the first visible response, peak speed, any overshoot, and the moment the viewer can act again. Record input latency separately from travel time. A button can start late and move beautifully.

Track a stable point against a fixed anchor. For a resizing panel record both edges. One moving edge can be growth around a fixed corner. If everything moves, compare near and far features before attributing travel to the subject. For film, sound, camera, type, or a character, start with [the shot and the cut](references/shot.md). A single position curve cannot describe a performance.

Use the native recording and its presentation timestamps. Keep held poses and repeated frames. Reserve a different distance, release speed or edit before fitting. Split direct manipulation, free motion and any collision at the actual event.

## Recover a path

Work from this skill with Node 22+. For a fixed-camera MP4 or MOV use FFmpeg and ffprobe. Trim a copy to one release through rest. Supply a high-contrast detail's x and y in **unrotated source pixels** from the top left. This example follows a bead at (84,112). Use your own point and new output names.

```sh
node scripts/clip.mjs bead.mp4 84 112 > measured.json
node scripts/recover.mjs measured.json
```

The tracker uses the first patch throughout. It follows a mostly horizontal or vertical translation over 9–480 timestamped frames, up to eight seconds. It works at a maximum 640 px long edge and returns source-pixel units. Check the first, fastest, worst and final frames against the object. Repeated patterns can fool a tracker that reports a good fit. The last four frames estimate the resting target. Supply the actual target if known.

Already have measurements? Read [trace formats, fitting and replay](references/trace.md). Use `recover.mjs` for a spring and `fit.mjs` for a fixed-duration curve. Give both hypotheses a chance. A curve with a convincing bounce can still be wrong on the next release.

## Prove the transfer

Try a fresh launch with measured starting speed. Retarget during acceleration. Compare continuing at the current velocity, resetting speed to zero and any observed hard stop. Use [Apple’s spring demonstration](https://developer.apple.com/videos/play/wwdc2023/10158/) to see why an interruption separates these choices.

In [the Yoink experiment](https://cruecialcode.github.io/yoink-skills/#motion), a model learned from 66 rounded SwiftUI positions. At a reversal 93 ms into a new move, keeping velocity missed by at most 0.28 points. Resetting it missed by 75.47. These are sampled platform values. They do not include display latency.

Return the playable result, the timing that matters, and the loudest visible disagreement. Scrub the worst frame. Try a cancellation, a second interruption, a different frame cadence and reduced motion where relevant. Keep the destination accessible even when motion is disabled. Report which comparisons were measured, watched or still inferred.
