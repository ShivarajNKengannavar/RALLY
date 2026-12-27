# Asset credits and status

- Athlete models: Male Athlete 01 and Male Athlete 03 from CodeLove (https://models.codelove.in/models/sports-male-01/ and https://models.codelove.in/models/sports-male-03/), stated MIT license, embedded in GLB. Loaded from the provider at runtime; local asset filenames are optional. Browser availability and skeleton compatibility must be verified. These are low-poly textured rigged models, not scans or motion-capture athletes.
- Crowd ambience: Vogyik, Freesound #868982 (CC0), processed by Open Clutch XI.
- Crowd cheer: FoolBoyMedia, Freesound #397434 (CC0), processed by Open Clutch XI. Source inventory: https://github.com/chrisguindon/open-clutch-xi/blob/main/docs/governance/third-party-assets.md. Audio loaded from that project's public assets; network playback is not verified.
- Stroke animation remains authored joint motion, not captured human motion. If models fail to load, the prior geometric figures remain as fallback. Court bump textures and arena architecture are generated in code. Video soundtrack is still synthesized.
- Do not label this build photorealistic. Visual acceptance requires rendered inspection, verified assets, motion-captured or professionally authored stroke clips, calibrated contact and real recorded paddle/ball/footstep sounds.

## Asset-backed gameplay pass
- Gym 01 HDRI and Plywood diffuse map: Poly Haven, CC0, https://polyhaven.com/a/gym_01 and https://polyhaven.com/a/plywood. Used for image-based lighting and fallback wood finish.
- Table Tennis Paddle GLB: Mint, CC0, https://mint.gg/free-3d-models/table-tennis-paddle. Textured generated model, not a photoscan. Rescaled to match equipment dimensions. The asset build attempts download and verifies GLB header; procedural fallback remains if unavailable.
- Distant crowd panel: crop of 2019 NCAA Men's Basketball Finals Game 3 crowd.jpg by Howard the Duck, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2019_NCAA_Men%27s_Basketball_Finals_Game_3_crowd.jpg . Cropped/resized derivative crowd.jpg is also CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Static photographic scenery, not independently animated individuals; foreground remains stylized. No endorsement implied.
- Opponent uses a loaded rigged character and an iterative hand-target IK solver. No professional motion-capture clips have been integrated; the PhysicsPingPong research data does not have a clear redistribution grant in its repository README.
