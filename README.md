# Hive Viz Demo

An interactive Three.js galaxy with 21 layouts, animated connection shaders and an audio-reactive light show. Its fictional ocean survey contains 300 notes and 1,236 links.

[Open the live demo](https://jmann1111.github.io/hive-viz-demo/)

![The Lotus layout with the Plasma light effect](docs/lotus-plasma.png)

Choose **Code → Download ZIP**, unzip it, and double-click **Hive Viz Demo.html** in Chrome, Edge or another browser with WebGL 2. The page contains the renderer and all 300 fictional notes from the Pelagic Observatory. It runs offline.

Drag to orbit and scroll to zoom. Open the small triangle at the bottom right. Choose **Layouts → Lotus**, then **Lightshow → Plasma** to see how the same graph changes shape and color. Drop a local audio file onto the music note for the audio-reactive effect. Double-click a note in the sidebar to read it.

## Explore the source

- **src/core/graph-scene.js** builds the node sprites, animated connection lines and star field. The GLSL shaders define how light moves through the graph.
- **src/main.js** contains the layout functions, animated transitions, camera controls, light presets and Web Audio analyser. Start at LIGHTSHOW_PRESETS or LAYOUT_PRESETS to trace a button to its effect.
- **src/core/tesseract.js** builds the adjacency index and computes the galaxy layout with d3-force-3d.
- **src/data/graph.json** holds the fictional notes and their links. Each node has a unique ID, a folder and a relative path. Each edge names its source and target IDs. Every visible note needs at least one edge.
- **scripts/generate-graph.mjs** creates the complete example from invented stations, instruments and observations. Edit this to experiment with the number of nodes or how they connect.

## Run from source

With Node.js 22 or newer installed, open a terminal in the unzipped folder and run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Edit a shader or layout function and the browser reloads. Run `npm run generate` to regenerate the sample after editing its generator. Run `npm run build` to rebuild the double-clickable HTML page.

The included third-party library licenses are in THIRD-PARTY-NOTICES.txt.
