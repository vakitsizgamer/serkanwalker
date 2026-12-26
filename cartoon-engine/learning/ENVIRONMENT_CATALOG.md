# Environment catalog

Check this before choosing a set. **Rotation rule:** do not reuse a set from any of the last 3 episodes.
Reuse drawing functions freely, but change palette, layout or time of day so no full composition repeats.

| id | file (prefix) | lane | palette | key props / interaction points | episodes |
|---|---|---|---|---|---|
| kitchen-garden | backgrounds.js | 1600 | warm wood, green | counters, pool, garden | early episodes |
| snow-yard | winter.js | 1470 | white, blue | snow forts, snowballs | snowball-war |
| living-room | heatwave.js | 1600 | orange, teal (style reference) | 3D fan, ice, chest freezer | 12 heat-wave |
| lemonade-street | lemonade.js | 1600 | yellow, pink | stand, juice machine, chicks | lemonade |
| candy-playroom | gum.js, hoops.js | 1600 | pink, purple | gumball machine, hoop, trampoline | gum, 20 hoop-shot |
| farm | farm.js | 1600 | green, red barn | carrot patch, tractor, mud pond | giant-carrot |
| attic-observatory | attic.js | 1600 | night blue, stars | grabber, vortex cannon, cradle | mystery-egg |
| neon-arcade | arcade.js | 1600 | neon violet | claw, vending machine | vending-machine |
| frozen-pond | icepond.js | 1600 | twilight, aurora | ice cracks, hut, mallet | thin-ice |
| christmas-house | xmas.js, cookies.js | 1600 | deep red, green | tree, fireplace, cookie tray | christmas-cookies |
| bowling-2.5D | bowling.js + deep.js | — | lane wood, neon | lane, pins, return hood | 22 bowling-strike |
| amusement-park | coaster.js | 1600 | sky blue, pink, purple | coaster, booth, ferris, stands | 23, 24, 25 (**rested until ep 29**) |
| supermarket | market.js (mk) | 1600 | teal wall, coral band, cream/mint floor | shelves, cart, fruit stand, mop bucket, puddle, boxes (contact.js) | 26 box-tower |
| space-station | space.js (sp) | 1600 | violet wall, orange band, cyan/blue floor, yellow window frame | red button + glass dome, big window (visitor outside), locker, table, mallet, plunger; zero-g props | 27, 28, 29 (trilogy finished) |
| hero-rooftop | heroes.js (hq), needs space.js | 1600 | violet/pink night sky, teal parapet, orange floor, yellow trim | sliceable moon, billboard with hole, water tower (tips, cut legs), squad dome, star lamp, landing pad; characters volt, mochi, bloop; giant behind the parapet | 30 (**parts 2 and 3 of Super Squad may stay here or go down into the city**) |
| hero-base | herobase.js (hb), needs space.js + heroes.js | 1600 | coral-red wall, violet ceiling, teal/blue floor, yellow trim | costume tubes, monitor wall, robot bay, curtain, ceiling hole, cactus, gadgets, giant Pip robot (hbMech), giant hands (hbHand) | 31 |
| mini-city street | herobase.js hbCity | 1600 | violet night, rainbow buildings, purple road, teal pavement | characters at scale 1.85 look city-sized; hopping buildings, cars, bakery, sky rift, cockpit (hbCockpit) | 31 |
| cosmic nursery | nursery.js (nb), needs space.js + heroes.js + herobase.js | 1600 | violet striped wallpaper, pink/mint play mat, rainbow playpen, gold trim | giant baby (nbBaby, 8 expressions), galaxy window, toy shelf, playpen rail, night lamp, seesaw, blocks; bedtime set nbCot + nbQuilt | 32 |
| snowy town square, New Year's night | fireworks.js (fw), needs space.js + xmas.js + winter.js + icepond.js | 1600 | violet-pink night sky, orange clock tower, multicolour houses, blue/indigo plaza | clock tower with moving hands, lantern garlands, cocoa stall, lit tree, giant rocket on a stand, endless sky with clouds and a sleeping moon | 33 |
| toy shop + inside the snow globe | toyshop.js (ts), needs space.js + xmas.js + winter.js | 1600 | teal star wallpaper, pink wainscot, orange/yellow tiles; lilac village sky inside | toy shelves, winter windows, tall rack, ramp, soldiers, rocking horse, teddy; `tsInside` village is pure vector, so it works at any size inside `tsGlobe` | 34 |
| ice cream shop, hill town, sky, frozen summer beach | gelato.js (gt), needs space.js + xmas.js | 1600 (hill: `gtY(x)`) | hot pink wallpaper, teal star tiles, cream/mint floor; orange hill, blue sea; snow on palms | big window with the living sun (`gtSun`: heat, cold, mouth, scarf), soft-serve machine, melting tubs, penguins (`gtPeng`), ice cream wave (`gtWave`), sundae ball (`gtBall`) | 35 |
| night shopping street (turns to morning), Pip's living room with bathroom corner, dentist | outbreak.js (zb), needs space.js + xmas.js | 1600 | violet night, orange moon, bright shops, violet tiles; morning sky blue; room yellow flowers, coral/cream tiles, teal bathroom | every prop takes z 0..1 (zombie) and `clean`: bunny, lamp, mailbox, car, door, sofa, clock, walking house; giant tube and toothbrush, foam | 36 |

## Wish list (not built yet)
Beach, forest camp, desert, mountain cabin, bakery, laboratory, workshop, underwater, haunted house, dinosaur island, robot factory, miniature world, water park, city street at night.

## Variation knobs to add per set (roadmap)
`palette` shift, `timeOfDay` (day / sunset / night), `layoutSeed` (prop order), `weather` (rain, snow, wind).
