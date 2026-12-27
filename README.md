# Swing Grid Listener

See and hear how swing shifts offbeat eighth notes within an otherwise steady grid.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/swing-grid-listener/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

The beat starts stay fixed. The second eighth moves later as its predecessor gains time. Playback synthesizes clicks with the Web Audio API after pressing the button.

Choose straight eighths, swung eighths, or both in the same order as the plot. Each selected version plays two bars.

## Verify

Run the following command with Node.js 22 or newer.

    node --test

## Groove studies (browser)

Compare long and short eighth-note durations at different tempos.

Choose **Capture A** below the workspace, adjust the controls, then choose **Capture B**. The two snapshots stay fixed while you experiment. Replace B to try another variation. A new A starts a fresh pair. Clear pair discards both without changing the current view. Captures are local to this page and disappear on reload.

![Two captured browser results](docs/comparison.webp)
