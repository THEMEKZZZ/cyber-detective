# Cyber Detective v3: asset credits and licences

All imported 3D models are CC0 (public domain): free for commercial use, no attribution required. Authors are credited anyway.

| File | Original asset | Author | Source (original page) | Licence | Used in |
|---|---|---|---|---|---|
| models/sofa_wood_leather.glb | Sheen Wood Leather Sofa | Wayfair / Khronos sample | github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/SheenWoodLeatherSofa | CC0 1.0 | Living room sofa |
| models/vase_flowers.glb | Glass Vase Flowers (ceramic vase only) | Khronos sample assets | github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/GlassVaseFlowers | CC0 1.0 | Hallway console |
| models/armchair-lounge.glb | Modern Arm Chair 01 | Vibrant Nordic (Poly Haven) | polyhaven.com/a/modern_arm_chair_01 | CC0 1.0 | Living room |
| models/ottoman.glb | Ottoman 01 | Caspian Fortune (Poly Haven) | polyhaven.com/a/ottoman_01 | CC0 1.0 | Living room |
| models/sideboard.glb | Modern Wooden Cabinet | Patrik Pangerl (Poly Haven) | polyhaven.com/a/modern_wooden_cabinet | CC0 1.0 | TV cabinet (tinted walnut) |
| models/dining-chair-leather.glb | Dining Chair 02 | James Ray Cock (Poly Haven) | polyhaven.com/a/dining_chair_02 | CC0 1.0 | Kitchen x4, bedroom vanity, back bedroom |
| models/side-table.glb | Side Table 01 | James Ray Cock (Poly Haven) | polyhaven.com/a/side_table_01 | CC0 1.0 | Nightstands, hallway console |
| models/chest-tall.glb | Drawer Cabinet | Ulan Cabanilla (Poly Haven) | polyhaven.com/a/drawer_cabinet | CC0 1.0 | Computer room |
| models/shelving-wide.glb | Steel Frame Shelves 03 | Ulan Cabanilla (Poly Haven) | polyhaven.com/a/steel_frame_shelves_03 | CC0 1.0 | Storage room |
| models/plant-large.glb | Potted Plant 01 | Rico Cilliers (Poly Haven) | polyhaven.com/a/potted_plant_01 | CC0 1.0 | Living room, upstairs landing |
| models/plant-small.glb | Potted Plant 02 | Rico Cilliers (Poly Haven) | polyhaven.com/a/potted_plant_02 | CC0 1.0 | Computer room |

The Poly Haven models were obtained as web-optimised GLBs (meshopt + WebP, 512 px) from github.com/MostasimLeons/threejs-room-designer, whose README lists each Poly Haven source and the CC0 licence. Khronos models were downloaded from the glTF-Sample-Assets repo and their textures were downsized to 256–512 px (tools/glb-shrink.js).

Libraries: three.js r128 (MIT), GLTFLoader r128 (MIT), meshoptimizer decoder (MIT, Arseny Kapoulkine). All other furniture, textures, audio and UI are procedural and original to this project.

## v4 additions
- Fonts: Chakra Petch and Sarabun (Google Fonts, SIL Open Font License 1.1), loaded from fonts.googleapis.com; offline builds fall back to the system Thai fonts (Leelawadee UI / Tahoma on Windows, Loma on Linux).
- Audio: every sound (ambience, footsteps, stairs, microwave, fridge, sparks, siren, police, breathing, intruder steps) is synthesized at runtime with the Web Audio API. No audio files, no third-party sound assets.
- Intruder character, suburb (neighbour houses, cars, fences, street lights, power pole), louvered wardrobe, fridge/microwave/pizza, wire panel, CRT menu, case-file evidence images: original procedural content made for this project.
- Microphone: processed locally via an AnalyserNode only while hidden in the wardrobe; never recorded, stored or transmitted; stopped when leaving the wardrobe.

## Photo textures (V6 environment pass)

All from Poly Haven, CC0 1.0 (public domain). Diffuse maps downloaded at 1K via api.polyhaven.com and downscaled to 512 px.

| File | Poly Haven asset | Used for |
|---|---|---|
| tex/asphalt.jpg | asphalt_02 (polyhaven.com/a/asphalt_02) | Street |
| tex/bark.jpg | bark_brown_02 (polyhaven.com/a/bark_brown_02) | Tree trunks and limbs |
| tex/brick.jpg | brick_4 (polyhaven.com/a/brick_4) | Chimneys |
| tex/concrete.jpg | brushed_concrete (polyhaven.com/a/brushed_concrete) | Sidewalks, stoops, concrete |
| tex/lawn.jpg | grass_ground (polyhaven.com/a/grass_ground) | Lawns |
| tex/planks.jpg | brown_planks_05 (polyhaven.com/a/brown_planks_05) | Neighbour house siding (tinted) |
| tex/roof.jpg | grey_roof_01 (polyhaven.com/a/grey_roof_01) | Roof shingles |
| tex/siding.jpg | weathered_plank_siding (polyhaven.com/a/weathered_plank_siding) | Privacy fence boards (rotated) |
| tex/ph/old_wood_floor_{diff,nor,rough}.jpg | old_wood_floor (polyhaven.com/a/old_wood_floor) | Ground-floor wood floor (PBR: colour 1K, normal + roughness 512 px) |
| tex/ph/oak_wood_planks_{diff,nor,rough}.jpg | oak_wood_planks (polyhaven.com/a/oak_wood_planks) | Upstairs floor (PBR) |
| tex/ph/painted_plaster_wall_{diff,nor,rough}.jpg | painted_plaster_wall (polyhaven.com/a/painted_plaster_wall) | Ceilings (PBR) |
| tex/ph/concrete_floor_worn_001_{diff,nor,rough}.jpg | concrete_floor_worn_001 (polyhaven.com/a/concrete_floor_worn_001) | Sidewalks, stoops, concrete (PBR) |
| tex/ph/asphalt_02_{diff,nor,rough}.jpg | asphalt_02 (polyhaven.com/a/asphalt_02) | Street (PBR) |
| tex/ph/leafy_grass_{diff,nor,rough}.jpg | leafy_grass (polyhaven.com/a/leafy_grass) | Lawns (PBR) |
| tex/posts/pdl.jpg | crop of HDRI portland_landing_pad tonemapped preview (polyhaven.com/a/portland_landing_pad) | Case 01 feed photo "in Portland all month" |
| tex/posts/rose.jpg | crop of HDRI sunny_rose_garden (polyhaven.com/a/sunny_rose_garden) | Case 01 feed photo "new roses" |
| tex/posts/coffee.jpg | crop of HDRI comfy_cafe (polyhaven.com/a/comfy_cafe) | Case 01 feed photo "morning coffee" |
| tex/posts/walk.jpg | crop of HDRI urban_street_01 (polyhaven.com/a/urban_street_01) | Case 01 feed photo "no car, I walk" |

## Characters

| File | Asset | Author | Licence | Used for |
|---|---|---|---|---|
| models/kenney/character.js (characterMedium.fbx, base64), models/kenney/humanMaleA.png | Animated Characters Retro 1.1 (supplied by the user) | Kenney (www.kenney.nl) | CC0 1.0 (models/kenney/License.txt) | Player body (cutscenes, photos, CCTV) and the intruder (skin darkened) |

lib/FBXLoader.js, lib/fflate.min.js, lib/NURBSCurve.js, lib/NURBSUtils.js: three.js r128 examples (MIT).

## Models added in V7 (Poly Haven, CC0 1.0)

Downloaded as glTF 1K from api.polyhaven.com (the same assets the user supplied as .blend), textures downscaled to 128–512 px and packed into single GLBs (models/*.js, base64).

| File | Poly Haven asset | Used for |
|---|---|---|
| models/covered-car.js | covered_car | Richard's car under a dust cover in the driveway |
| models/notepads.js | office_notepads | Richard's note stuck on the fridge door |
| models/chandelier.js | Chandelier_01 | Over the dining table |
| models/food-cans.js | long_life_food | Storeroom shelves |
| models/wine-bottles.js | wine_bottles_01 | Kitchen counter |

pine_sapling_small (398k triangles) and tree_small_02 (4.6M triangles) were not used: too heavy for the browser game.

## Sound effects (V25, test build)
All files in `sfx/` (59 mp3) were generated by the owner with ElevenLabs Sound Effects (paid plan), commercial licence held by the owner; approved exception 2026-12-04. Trimmed/normalised by `prep.py` (no other change).

- `sfx/breaker_lever.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/breath_hold.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/breath_panic.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/car_door_close.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/car_door_open.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/car_interior.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/car_pass.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/chew.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/dog_bark_far.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/door_close.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/door_open.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/drawer_close.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/drawer_open.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/dread_drone.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/engine_off.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/floor_creak_1.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/floor_creak_2.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/floor_creak_3.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/fridge_close.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/fridge_open.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/front_door_open.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/heartbeat.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/jumpscare.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/microwave_run.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/msg_receive.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/msg_send.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/night_ambience.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/phone_ring.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/power_down.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/power_up.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/siren_far.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/spark_1.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/spark_2.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/spark_3.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/spark_big.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/spotlight_on.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_grass_1.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_grass_2.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_grass_3.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_intruder_1.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_intruder_2.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_intruder_3.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_path_1.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_path_2.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_path_3.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_stairs_1.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_stairs_2.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_stairs_3.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_tile_1.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_tile_2.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_tile_3.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_wood_1.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_wood_2.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/step_wood_3.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/sting_soft.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/wardrobe_open.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/whisper_room.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/wind_gust.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
- `sfx/window_tap.mp3` — generated by the owner with ElevenLabs Sound Effects (paid plan)
