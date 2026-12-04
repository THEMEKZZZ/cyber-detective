# Sound effects to generate (ElevenLabs Sound Effects, paid plan)

The owner generates these on elevenlabs.io and uploads them; Claude wires them into the game (`test/sfx/`), sets levels,
adds room reverb / 3D position, and keeps the procedural sound as a fallback if a file is missing.

How to generate
- Paste the English prompt as is. Set the duration shown (or "auto" if blank). Prompt influence: about 0.5.
- **Loop = yes**: turn on the Loop option if your plan shows it (seamless loop).
- Download as MP3 (WAV is fine too). Name the file exactly as in the first column. Put everything in one zip.
- Each footstep / creak entry: generate the prompt 3 times and save as `_1`, `_2`, `_3` (variations stop it sounding robotic).

## Footsteps (each one step only, 3 variations each)
| File | Prompt | Length |
|---|---|---|
| step_wood_1..3 | single footstep on old wooden floorboards indoors, sneaker, quiet room, close mic, one step only | 0.5 s |
| step_tile_1..3 | single footstep on ceramic kitchen tile, sneaker, small room, one step only | 0.5 s |
| step_grass_1..3 | single footstep on wet lawn grass at night, one step only | 0.5 s |
| step_path_1..3 | single footstep on concrete path with light grit, outdoors at night, one step only | 0.5 s |
| step_stairs_1..3 | single heavy footstep on old wooden staircase, hollow thump with slight creak | 0.6 s |
| step_intruder_1..3 | slow careful heavy boot step on wooden floor, someone sneaking, muffled, one step | 0.7 s |

## House
| File | Prompt | Length |
|---|---|---|
| door_open | old wooden interior door slowly opening with a long creaking hinge | 2.0 s |
| door_close | wooden interior door closing, latch clicks shut | 1.0 s |
| front_door_open | front door handle turns, lock clicks, heavy wooden door opens slowly, night | 2.5 s |
| drawer_open | wooden desk drawer sliding open, objects inside roll slightly | 1.0 s |
| drawer_close | wooden desk drawer pushed shut | 0.7 s |
| wardrobe_open | old wardrobe door creaks open slowly, hangers rattle | 2.0 s |
| floor_creak_1..3 | single old floorboard creak in a quiet house at night, distant room | 1.2 s |
| window_tap | two slow knuckle taps on a glass window from outside, quiet night | 1.5 s |
| fridge_open | refrigerator door opens, seal pops, fridge hum louder | 1.2 s |
| fridge_close | refrigerator door closes with soft thud | 0.8 s |
| microwave_run | microwave oven running hum with turntable, ends with three beeps | 6.0 s |
| chew | person eating pizza, one bite and chewing, close mic | 1.5 s |

## Power / panel
| File | Prompt | Length |
|---|---|---|
| power_down | whole house power cut: electrical hum dies, fridge stops, lights click off, silence | 2.5 s |
| power_up | main breaker switched on, electrical hum returns, fridge starts | 2.0 s |
| breaker_lever | heavy main breaker lever thrown, loud metal clunk | 0.8 s |
| spark_1..3 | short electrical arc crackle from a live wire, sharp zap | 0.6 s |
| spark_big | loud electrical short circuit bang with crackling sparks | 1.5 s |

## Tension
| File | Prompt | Length | Loop |
|---|---|---|---|
| heartbeat | human heartbeat, close and muffled, steady 70 bpm, dark | 6 s | yes |
| breath_hold | person holding breath then slowly exhaling, trying to be quiet, frightened | 4 s | |
| breath_panic | frightened shaky breathing, close mic, hiding | 6 s | yes |
| dread_drone | dark horror ambience drone, low dissonant strings, slow swell, no melody | 20 s | yes |
| jumpscare | horror jumpscare sting: sudden loud dissonant orchestral hit with scream-like strings | 2.0 s | |
| sting_soft | quiet unsettling horror sting, single dissonant string swell | 3.0 s | |
| whisper_room | very faint unintelligible whisper in an empty dark room | 3.0 s | |

## Outside
| File | Prompt | Length | Loop |
|---|---|---|---|
| night_ambience | quiet suburban night ambience, crickets, very distant traffic, light wind | 30 s | yes |
| wind_gust | single gust of wind against an old house, window rattles slightly | 4 s | |
| dog_bark_far | distant dog barking twice at night, suburban street | 3 s | |
| car_pass | car passing by on a quiet street at night, from left to right | 5 s | |
| siren_far | police sirens approaching from far away, night | 10 s | |
| spotlight_on | outdoor floodlight switched on, relay click and electrical buzz | 1.5 s | |

## Car / intro
| File | Prompt | Length | Loop |
|---|---|---|---|
| car_interior | inside an old car driving slowly at night, engine hum and road noise | 20 s | yes |
| car_door_open | old car door opens, metal latch | 1.0 s | |
| car_door_close | old car door slams shut | 1.0 s | |
| engine_off | old car engine turns off, keys out | 2.0 s | |

## Phone
| File | Prompt | Length |
|---|---|---|
| msg_receive | short soft smartphone message notification chime, two bright notes, modern UI | 0.8 s |
| msg_send | short smartphone message sent whoosh, UI sound | 0.4 s |
| phone_ring | smartphone ringtone, simple marimba melody, repeats once | 4 s |
