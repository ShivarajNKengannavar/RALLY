# RALLY — Every point matters

First playable browser prototype, built with Three.js, Node, Socket.IO and a server-authoritative fixed-step simulation. Procedural arena and synthesized sound; not photorealistic or production ready.

## Run
Node 22+: `npm install`, `npm start`, then open http://localhost:3000. For phones, deploy the Node server with HTTPS and WebSocket support (GitHub Pages alone cannot run it), or use a trusted HTTPS tunnel to port 3000. Scan the per-player QR from the match screen. Private matches support two phones, with remote screens joining using the room code. Do not share controller URLs publicly. Desktop player 1 can aim with mouse and hit with click/space. Phone touch slider and swing button work without motion sensors. Motion controls are assisted orientation and acceleration, not physical position tracking. Keep a secure grip and use small wrist movements.

## Current limitations
Procedural crowd, paddle and court, approximate arcade physics, synthetic impacts and crowd ambience; no licensed recordings or realistic human character models. Browser sound requires a user gesture. Remote players currently share one camera angle. Reconnect requires recreating a match if the connection is lost. No accounts or matchmaking. Not yet tested on actual mobile devices.
