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
