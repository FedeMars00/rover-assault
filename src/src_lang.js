//@@DATA
/* ================= LINGUA INGLESE: dati =================
   Stessa struttura degli oggetti italiani: applyLang() sostituisce i campi (e rimette gli originali tornando all'italiano).
   Nomi propri dei pianeti invariati. Le battute di Zarko sono adattate, non tradotte parola per parola. */
const LGEN={
 PLANETS:[{sub:'Rust Desert'},{sub:'Ice Plains'},{sub:'Toxic Jungle'},{sub:'Lava Fields'},{sub:'Sea of Essence'}],
 WEAPONS:{
  blaster:{name:'Blaster',desc:'Single straight shot, the toughest of the lot'},
  ventaglio:{name:'Spread',desc:'Devastating up close, a tickle from afar'},
  perforante:{name:'Piercer',desc:'Pierces the whole line: every enemy it goes through makes it stronger'},
  drone:{name:'Drone',desc:'Flying sidekick: takes off by itself as soon as you leave and fires with you (two drones at Lv.10)'},
  ricerca:{name:'Seeker',desc:'Locks whoever passes in front of you, then fires a missile at each'},
  fulmine:{name:'Lightning',desc:'A bolt that runs down the whole lane and jumps from enemy to enemy'},
  aculei:{name:'Needler',desc:'Spines stay stuck: whoever dies flings them at the neighbours'},
  fiamma:{name:'Flamethrower',desc:'Short jet: the fire leaps from one enemy to the next'},
  gatling:{name:'Gatling',desc:'Heats up while you hold your lane, cools when you move'},
  sonico:{name:'Sonic Wave',desc:'Wipes out enemy shots, and every shot it eats makes it stronger'},
  },
 ARMORS:{
  telaio:{name:'Stock Rover'},
  rottame:{name:'Scrapper',tag:'War scrap, welded by hand',
   lore:'It comes from the rover that fell on Robigo. Before it lost itself, it looked like this: hand-welded plates, a coil to draw in essence, a tank larger than it needed. It drew, it filled up, and it wanted more. What it became crawls under the dunes. This is the part it tore off to make room.',
   pas:'Electromagnet: the coil on the back rips more essence out of enemies (+20%)'},
  brina:{name:'Boreal',tag:'Observatory lenses cut from eternal ice',
   lore:'It comes from the rover that fell on Manes. The prism on its nose gathers the aurora’s light until it is dense enough to stop anything. At first, once in a while was enough. Then it never turned it off again. When light became all it could see, the hull fell away by itself, like a shell.',
   pas:'Guard Lens: an aurora prism charges up in 7 s and completely cancels the next hit (shots, explosions, rams)'},
  corteccia:{name:'Symbiont',tag:'A plant that decided to protect you',
   lore:'It comes from the rover that fell on Persona. Every wound it took healed into something else: first moss, then bark, then roots. It feeds on anything poisonous and gives back what is left over. You can still see the metal underneath. This is the point where it could have stopped changing.',
   pas:'Regrowth: go 6 seconds without being hit and the bark grows back, repairing you; negative statuses last 60% less, and every new status you suffer is devoured and heals you for 3% of your maximum health'},
  brace:{name:'Sundial',tag:'Sails of dead solar cells, and one last light still on',
   lore:'It comes from the rover that fell on Favilla. It had two sails to gather light and a lamp to keep it. Then it pushed on to where there was hardly any light left, and learned to make do: one pact at a time, one dead cell at a time. It didn’t take a wrong turn. It just stopped watching where it was going. The lamp stayed on until the end.',
   pas:'Last Light: every enemy you kill lights a cell (up to 10, +3% damage each); when you get hit all the light bursts out in a scorching wave that burns nearby enemies, and the cells go dark'},
  velo:{name:'Vigil',tag:'Stone from the watching star. Its eyes are still open',
   lore:'It doesn’t come from a fallen rover: no one ever made it to Augura. These are splinters of Numen that sank into the ocean and rose again: warm stone, eyes that never close, a small star on its back. When the hit that should finish you arrives, the star decides it isn’t time yet. Out of mercy or curiosity, nobody knows.',
   pas:'Not Yet: once every two stages, a hit that would kill you leaves you at 1 HP; for 2.5 s nothing can touch you, and a cross of light bursts around you, striking nearby enemies'}
 },
 GADGETS:{chiave:{name:'Pulse Key',desc:'Opens the gates to the detours'}},
 EVOTXT:{blaster:{5:'Twin barrel: shots alternate left and right',10:'Critical hits: 15% chance of double damage'},fulmine:{5:'The bolt jumps between five enemies',10:'Seven jumps, and enemies get stunned'},ventaglio:{5:'Seven barrels: nine pellets per shot'},aculei:{5:'Two spines at a time'},ricerca:{5:'Four locks at a time',10:'Six locks at a time'},
  fiamma:{5:'Longer jet',10:'Even longer jet'},sonico:{5:'Wider wave',10:'Even wider wave'}},
 WVAR:[[{n:'Rust Dunes'},{n:'Red Canyon'},{n:'Scrap Graveyard'},{n:'Sandstorm'},{n:'Buried Foundry'},{n:'Wreck Bridge'}],[{n:'Frost Plains'},{n:'Blizzard'},{n:'Glacier'},{n:'Icicle Forest'},{n:'Thin Lake'},{n:'Aurora Cave'}],[{n:'Undergrowth'},{n:'Deep Jungle'},{n:'Acid Swamp'},{n:'Deep Forest'},{n:'Giant Roots'},{n:'Glowing Marsh'}],[{n:'Basalt Fields'},{n:'Lava Rivers'},{n:'Volcanic Vents'},{n:'Black Colonnade'},{n:'Crater’s Edge'},{n:'Ash Forest'}],[{n:'Lilac Shore'},{n:'Field of Fountains'},{n:'Shattered Sky'},{n:'Floating Archipelago'},{n:'Upturned Sea'},{n:'Star Rain'}]],
 SPEC:{
  ferrocola:{name:'Buzzer',info:{short:'A sheet-metal wasp with a drill for a stinger.',lore:'A pump motor, two cans and a drill: the iron-eating bacteria stitched them together and the swarm did the rest. It guards the nest, and the nest is the whole mine.',tip:'When it rears up and shows its stinger, it’s about to dash: switch lanes right then.'}},
  limaglia:{name:'Filings Fly',info:{short:'A fly with half saw blades for wings.',lore:'They hatch by the dozen from the filings of the rovers that stopped here. Alone they scratch; as a swarm they slice a chassis in one breath.',tip:'They zigzag in groups: area weapons stop them all at once.'}},
  trivellone:{name:'Crusher Beetle',info:{short:'A car-sized rhino beetle with a cannon for a horn.',lore:'It used to be the quarry’s crusher. The bacteria gave it six legs and an appetite: it chews rock, metal and anyone in its way. The old boiler still burns under its hoods.',tip:'Slow but sturdy: when it lifts its wing cases it’s about to fire, so switch lanes.'}},
  sentinella:{name:'Lookout Mantis',info:{short:'A pipe mantis with saw-toothed scythes and twin barrels under its snout.',lore:'The guard tower of Halvar’s depots learned to lie in wait. It sways like scrap in the wind until something warm passes in front of its lamps.',tip:'If it flings open its painted wings, it’s aiming: wait for the shot, then slip into its lane.'}},
  zavorra:{name:'Furnace Moth',info:{short:'A sheet-metal moth brooding embers in its belly.',lore:'The light of the old furnace draws it in: it lands, fills up on molten ore and takes off again. The eggs it drops don’t hatch, they explode.',tip:'When it lifts its wings and shows its belly, it’s about to drop: watch the shadow on the ground and move.'}},
  brinalide:{name:'Stone Strix',info:{short:'A shattered stone owl held together by violet light.',lore:'It kept watch from the cornice of a temple the ice swallowed. The rover’s heat woke the light in its cracks, and the light remembered how to fly. The head still walks its rounds, one full turn at a time.',tip:'When it folds its wings it dives straight down the lane: move at that moment.'}},
  nevischio:{name:'Dead Sun',info:{short:'A small stone sun that sleeps as it rolls through the air.',lore:'They were hung on doors so the sun would come back. It didn’t. The discs stayed there waiting for millennia, and now they open their eyes at the first warm thing that passes.',tip:'They open their eyes when they are close: area weapons stop them before the whole group arrives.'}},
  zannagelo:{name:'Threshold Lion',info:{short:'A stone lion with a mane of ice, down from its pedestal.',lore:'Two stood before every gate: one for those who came in, one for those who should not leave. The gates are gone. It still walks with a piece of pedestal stuck to its paw.',tip:'When the mane opens like a crown it is about to roar its lance: change lanes.'}},
  guglia:{name:'Seated Queen',info:{short:'A stone queen on her throne, half her face rebuilt by the ice.',lore:'Nobody remembers her name, not even her. The ice rebuilt the missing side of her face, more gently than the sculptor did. She still raises her hand to grant an audience: that is the gesture that kills.',tip:'The hand rises and the sigil spins: the shot splits in three, so don’t stay in the middle.'}},
  aurelia:{name:'Faceless Victory',info:{short:'A winged statue with no head: an aurora burns in its place.',lore:'It celebrated a victory, though nobody can say over whom. The head rolled away when that people ended. The aurora slipped into the broken neck and has been flying ever since, looking for a face to wear.',tip:'When the wings touch overhead it drops the curtain: it covers two lanes, the third is clear.'}},
  smeraldina:{name:'Samara',info:{short:'A spear-carrying spirit hanging from a spinning seed.',lore:'This is how the youngest in the tribe learn to fly: pick a winged seed, hold on and stop thinking. Landing is the next lesson. Nobody has ever made it to the next lesson.',tip:'When it lowers its spear and the rotor speeds up, it is about to charge: clear the lane.'}},
  moscerini:{name:'Screaming Masklet',info:{short:'A bodiless mask that flies by flapping its ears, and screams.',lore:'Broken masks are never thrown away: they are left in the forest to calm down. They don’t. They fly in groups trading gossip, and today the gossip is you.',tip:'They all talk at once and fly at once: one wide shot is enough for the group.'}},
  testuggine:{name:'Big Mask',info:{short:'A huge mask with two feet underneath and a drum behind.',lore:'It’s the feast mask: it used to take three to carry it, until one of them noticed it was scarier alone. It comes at you dancing. The drum keeps the beat, the mouth does the aiming.',tip:'It dances slowly and takes a lot of hits: when it raises its maracas and opens wide, change lanes.'}},
  spinarola:{name:'Quarrelling Totem',info:{short:'Three stacked wooden heads that don’t get along.',lore:'The bottom one holds everything up and says so often. The middle one sticks its tongue out. The top one has the blowpipe, so it’s always right. They only stop arguing when they find someone to hate together.',tip:'If all three heads turn toward you, the blowpipe is about to spit a fan of spines.'}},
  vescicola:{name:'Gourd Balloon',info:{short:'A gas-filled gourd with a basket below and an enthusiastic thrower.',lore:'The gourd swells on its own with swamp gas. The thrower swells with pride: he’s the only one in the tribe with a vehicle. He doesn’t know how to get down, but the aim from up there is excellent.',tip:'When he lifts the little gourd over his head he’s about to throw it: leave the circle, the puddle burns.'}},
  tizzone:{name:'Grinling',info:{short:'A little devil, all head and teeth, laughing to itself.',lore:'It’s born when ash settles on a bad idea. It never stops laughing because it got the joke. Nobody has ever asked which one, and it is keen to explain it up close.',tip:'When it stops laughing and opens wide, it’s about to lunge: change lanes.'}},
  faville:{name:'Burning Skull',info:{short:'A small horned skull with a mane of fire.',lore:'Demons lose their heads easily, and the heads never notice. They keep flying, chattering their teeth and giving orders to a body that is no longer there.',tip:'They zigzag in groups: rapid-fire or area weapons work best.'}},
  basaltoide:{name:'Jailer',info:{short:'A bull-horned demon with a cage in its chest.',lore:'It guards the lights nobody wants, its own included: that’s the one burning behind the bars. There is a small cyan one next to it. It lost the key centuries ago and has suspected every passerby since.',tip:'When it whirls the ball over its head it’s about to let go: it rolls straight down your lane.'}},
  fumarola:{name:'The Buried One',info:{short:'A demon buried up to its neck, hands clawing at the road.',lore:'They buried it alive because it talked too much. It kept going. The ground around it cracked from embarrassment, and now it spits embers at anyone who won’t stop to listen.',tip:'It throws its head back before it spits: see where the red circle lands and move.'}},
  cenerario:{name:'Ash Sexton',info:{short:'A hooded demon swinging a censer.',lore:'It blesses roads in reverse. The incense is made from whatever is left of those who didn’t move, so its services are always very well attended.',tip:'The wider the censer swings, the closer the throw: the cloud blinds you, so stay out of the circle.'}},
  scheggia:{name:'Peeper',info:{short:'A winged eye that spies on everyone from behind its lids.',lore:'Numen blinked too hard and it flew off. It has been peeping at every passerby since, claiming it’s only looking for the way home.',tip:'When its lids fly open it’s about to dart: one clean hit is enough to shut them.'}},
  lucciole:{name:'Monocle',info:{short:'A snobbish little eye in a gold ring, chain included.',lore:'It travels in groups because on its own it wouldn’t know whom to criticize. It watches you, sighs, adjusts its chain and dives in: elegance above all.',tip:'They move in wide waves: wait for them to come back to the center.'}},
  monolite:{name:'Watchful Chariot',info:{short:'A chariot on eye-covered wheels, wings folded.',lore:'It carried Numen’s light from one end of the sky to the other. The eyes on its wheels see the road, the sky, the road, the sky. It has been carsick for four thousand years.',tip:'It’s tall and lasts a long time: start shooting early, and get away from the sphere it throws.'}},
  prisma:{name:'Restless Astrolabe',info:{short:'An eye hanging inside three rings, held up by two hands.',lore:'It measures where the stars are, and lately one of them has been moving. It stopped sleeping so as not to lose sight of it. Nobody knows whose hands those are. Nobody has been brave enough to dig.',tip:'When the rings line up like a target it’s about to fire: the shot bounces off the edge.'}},
  ombra:{name:'Shy Seraph',info:{short:'It has six wings: two for flying and four for hiding.',lore:'It’s gorgeous and can’t stand it. It covers its face so nobody will look, and when it has to look back it cries with embarrassment. Sadly, its tears open cracks in reality.',tip:'It opens the wings over its face before it drops: the tear lands on the circle, so go around it.'}},
 },
 BXI:{
  mantide:{name:'Blade Dancer',short:'A spirit with two machetes that dances from lane to lane.',lore:'Its dance has only two steps: one toward you, and one to where you were about to go. The tribe applauds from a safe distance.',tip:'It crouches before it leaps: the circle on the ground shows where it lands.'},
  sporangio:{name:'Spore Nanny',short:'An old three-eyed mask carrying the little ones in a basket.',lore:'Two eyes watch the road, the third watches the children. If she falls, the little ones run in every direction: that is, toward you.',tip:'Bring her down far away: the three little ones she frees will come looking for you.'},
  sporina:{name:'Little One',short:'A newborn seed with a mask that’s far too big.',lore:'It has no name yet, and no reason to hate you. It runs to the warmest thing it can find and hugs it. Very, very hard.',tip:'Quick shots close together are enough.'},
  carnivora:{name:'Carnivorous Mask',short:'A plant that wears a painted face and opens it down the middle.',lore:'It worked out that nobody walks up to a plant with teeth, but everybody walks up to a face. It drops from the canopy, takes root and waits, smiling.',tip:'When the face splits in two it spits three jets: slip through the gaps.'},
  magmite:{name:'Gravedigger',short:'A demon that swims under the road: only the blade on its back shows.',lore:'It digs made-to-measure graves before it has even met the client. A true professional: it watches you pass, takes your measurements and surfaces where you’ll end up.',tip:'You can’t hit it while it’s under: follow the blade and shoot when it surfaces.'},
  golem:{name:'Chained Colossus',short:'A gigantic demon held still by four iron plates.',lore:'The plates aren’t armor: they were there to keep it quiet. Every shot that knocks one off is a favor you’re doing it, and it says thank you with both hands.',tip:'At half health the plates blow off: from then on your shots hit twice as hard.'},
  fenice:{name:'Ember Harpy',short:'A winged demon with burning feathers that dives at you.',lore:'It used to sing, beautifully they say. Then its throat caught fire and its repertoire shrank to a single note, which always ends against somebody.',tip:'When it stops and screams it has picked your lane: leave it at once.'},
  spettro:{name:'Wink',short:'An eye as tall as a door: it winks and it’s gone.',lore:'It only wants to make friends, but every time it winks at you the world closes along with its lid and it ends up somewhere else. It always waves goodbye first.',tip:'You can’t hit it while it’s shut: wait for it to open again in another lane.'},
  obelisco:{name:'Puppeteer',short:'It holds the strings of nearby enemies and protects them.',lore:'It sews Augura’s creatures to the sky, so the star can look through them. The strings hold, and so do the creatures. None of them ever asked to be sewn.',tip:'Destroy it first: without strings the others become vulnerable again.'},
  occhio:{name:'The Sleepless',short:'A giant eye that stares at a lane until it catches fire.',lore:'It hasn’t closed since the first rover set out: someone had to keep count. The bags show. It has lost every staring contest: its opponents burned up before the end.',tip:'The lit lane is the target: get out of it right away.'},
  boss0:{short:'A rover that fell to hunger. The more it eats, the longer it gets.',lore:'It gathered essence just as it had been taught. Nobody had taught it to stop. When its tank was full it moved on to scrap, then to the mine tunnels, then to the machines that chased it. It crushes, it swallows, it grows one piece longer and starts over, always from the same point. Now it swims under the dunes and doesn’t remember ever having treads. Deep in its throat a cyan light is still blinking.',tip:'When it dives, follow the sand hump: it erupts where it ends, so switch lanes before it gets there. When it inhales, fight the pull and dodge the scrap. While it’s underground you can’t hit it.'},
  boss1:{short:'A rover blinded by too much light, walled inside its own glass.',lore:'It entered every shrine and never turned down a celestial gift. The light repaired it, cleaned it, made it perfect. The essence it could no longer hold hardened on it in slabs of glass, one over another, thicker and thicker. From the outside it is splendid. From the inside there is only white. When the slabs open, its lamp still searches for the road, slicing through everything it lights up.',tip:'When it opens, watch the marked lanes and move: the beams only strike there. When it spins, look for the gaps between the gem spirals. While closed it summons help: that’s your moment to hit it.'},
  boss2:{short:'A rover that evolved until it lost its shape. It spreads.',lore:'With every fight it changed one part, and the new part was always a little more alive than the old one. First it lost its treads, then its nose, then its outline. Now it isn’t a plant and it isn’t an animal: it is matter that grows, ripens, drips and infects whatever it touches. Some nights, where the ooze gets thin, you can make out a dark shape that looks like a tread. In the swamp nobody can say where it ends and everything else begins.',tip:'When it melts, watch the marked lanes: it floods them all the way and leaves a sticky layer. The contagion starts where you are, bursts and chases you: keep moving the same way. When it swells, it is about to hurl pieces of itself.'},
  boss3:{short:'It was a rover, once. It didn’t take the wrong road: it let itself be carried.',lore:'On Favilla it accepted one pact, then another. None was a mistake and none was the right choice: each time the dark moved it a little, and it let the dark do it. When the road ended it didn’t notice, because it was no longer touching it. The rest it lost one piece at a time, and the dark took the place of the pieces. It still keeps its solar cells open, even though no sun reaches that place: now they catch the black wind. It isn’t looking for anyone and it isn’t running from anyone. It just goes.',tip:'When its dish lights up, it’s taking aim: switch lanes as soon as the two red lines stop moving. The scream waves leave a single lane free. When its mantle opens, pools of darkness form on the ground. If it folds its wings and sinks, watch the cracks in the ground.'},
  boss4:{short:'The star that keeps the galaxy in balance. She has been watching you since you landed.',lore:'Numen does not rule essence and never wanted it: it keeps essence in balance because that is its instinct, the way a heart beats. Essence is born on the planets, flows down to the ocean, returns to it and starts over. It is what drew the rovers here, without meaning to, the way a light draws moths. All the others fell along the road. The last one keeps getting closer, and the star feels something much like curiosity. It sings a lullaby that everyone swears they’ve heard before.',tip:'Red rings mark where the filaments will fall: move before they light up. The lullaby notes all sway together: follow the gap. When the spear legs rise on either side of you, get out of the ring before they snap shut. The constellation’s red lines always leave one way through.'},
 },
 PLORE:[
  'The Halvar company used to mine essence here, until one day there was nobody left in the mine. The machines stayed. Iron-eating bacteria, swollen with essence, stitched them back together: engines, plates and headlights became insects defending a nest. It is the first planet every rover saw. For some it was also the last. At night, low on the horizon, there is a star that isn’t on any map.',
  'The people who lived here carved guardians in stone and asked them to wait for the sun to return. Then they vanished, and the essence stayed locked in the ice, repeating the last order it was given. Now the rover’s engine is the first warm thing in millennia, and the statues have mistaken it for the dawn. From here, the star looks a little closer.',
  'A jungle raised on essence that never sleeps. A tribe of spirits lives here that nobody has ever seen face to face: all you see is their masks, carved in living wood and painted with poisonous sap. Drums carry the news from tree to tree, and when one mask sees you, the whole forest sees you. The oldest masks have one more eye, painted at the top. They say someone is watching them too.',
  'A furnace planet where essence doesn’t flow: it burns. When the volcano erupts, the ash doesn’t settle: it rises, grows horns and looks for someone to take it out on. Every demon is the echo of an ancient fire. Put one out, and the ash remembers its shape and starts again. By now you can see the star even in daylight, through the smoke. It never blinks.',
  'The last planet, the closest to the star. All the essence in the galaxy flows down here, into an ocean with no floor. Where the currents cross, the ocean lets go: a column of light rises, opens into a four-pointed star and goes out. The creatures are Numen’s glances: eyes, wings and rings sent for a closer look. So far, all they have done is watch.'],
 STX:{gelo:{n:'SLOWED'},torpore:{n:'SLOWED'},visco:{n:'SLOWED'},fuoco:{n:'BURNING'},veleno:{n:'BURNING'},spine:{n:'BURNING'},emp:{n:'JAMMED'},gelarma:{n:'JAMMED'},buio:{n:'BLINDED'},cenere:{n:'BLINDED'},abbaglio:{n:'BLINDED'}},
 ES:{
  bullone:{n:'Induction Core',d:'Plasma compressed by magnetic rings: hits hard and shoves the rover out of its lane.'},
  tracciante:{n:'Ion Pulse',d:'The radar locks onto a lane, then fires three ion pulses. The EMP jams your gun.'},
  colata:{n:'Forge Sun',d:'An arcing sphere of plasma leaves a burning lava pool on impact.'},
  zanna:{n:'Cryoplasma Lance',d:'A swift blade of frozen light freezes the treads and impairs steering.'},
  fiocco:{n:'Fractal Sigil',d:'A frost sigil splits into three shards: freezes the gun and slows its fire.'},
  scheggia:{n:'Cryoplasma Fragment'},
  aurora:{n:'Aurora Curtain',d:'A curtain of light two lanes wide that sways toward you: whoever drives through it is dazzled.'},
  seme:{n:'Pulsing Spore',d:'A bouncing bioenergy spore releases poison on impact.'},
  aculeo:{n:'Biolight Darts',d:'Five biolight darts in a tight fan leave energy barbs that keep stinging.'},
  bolla:{n:'Bioenergy Vesicle',d:'An arcing vesicle of acid energy leaves a pool that burns whoever crosses it.'},
  linfa:{n:'Sap Pulses',d:'Three bioenergetic sap pulses in a fan stick to the treads and impair steering.'},
  masso:{n:'Magma Vortex',d:'A vortex of searing plasma advances along the ground and knocks the rover away.'},
  lapillo:{n:'Solar Droplet',d:'A droplet of incandescent plasma falls onto the lane and burns anyone beneath it.'},
  cenere:{n:'Ash Eclipse',d:'An arcing vortex of burning ash: its cloud blinds and scorches.'},
  meteora:{n:'Magma Supernova',d:'The golem hurls an unstable solar core: impact creates a shockwave almost three lanes wide and fire on the ground.'},
  gravita:{n:'Gravitational Singularity',d:'A slow void sphere that follows the rover and pulls it in: if it touches you, darkness falls.'},
  rifrazione:{n:'Prismatic Pulse',d:'A refracted light pulse bounces off the track edge and returns from an unexpected angle.'},
  ombra:{n:'Void Knot',d:'A knot of dark energy dropped from above opens a void fissure that holds your treads.'},
  lamento:{n:'Spectral Wail',d:'A soul that weaves toward you and fades in and out: whoever it touches goes numb.'},
  pungiglione:{n:'Stinger',d:'Volleys of poisoned stingers.'},
  grandine:{n:'Hail',d:'Volleys of hailstones as big as fists.'},
  sporamadre:{n:'Mother Spore',d:'Volleys of acid spores that burn.'},
  fuocodrago:{n:'Dead Lamp',d:'Volleys of black lamps that explode: whoever gets hit loses grip and drifts a little.'},
  frammento:{n:'Void Fragment',d:'Volleys of void shards that chase the rover and put out your sight.'},
  nota:{n:'Lullaby Note',d:'Arcs of pale little stars swaying slowly in unison, with a gap that drifts. Touch one and you go numb.'},
  lacrima:{n:'Tear of Light',d:'Pale tears falling from the great eye: get hit and everything blurs for a moment.'},
  grido:{n:'Scream Echo',d:'Deriva’s scream takes shape: rows of pale little flames with two holes for eyes. Each wave leaves just one lane free. Touch one and your controls answer late.'},
  baccello:{n:'Thorn Pod',d:'Thorn-covered pods spat out by the mass: they stick in your hull and keep hurting.'},
  inchiostro:{n:'Living Scrap',d:'Dilago splits and hurls pieces of itself: where they land they leave a puddle that burns.'},
  ferraglia:{n:'Red-hot Scrap',d:'Chunks of sheet metal and bolts chewed up by the drill and spat out still glowing: they hit hard and shove you sideways.'},
  gemma:{n:'Frost Gem',d:'Candore spins and sows ice gems in spirals in every direction: they drift down slowly, but there are lots of them. A hit freezes your treads.'},
  abisso:{n:'Abyss Orb',d:'Dark-red orbs that throb between red and black, hurled by an ascended boss: they black out your sight for a moment.'},
 },
 BOSS:[{name:'Fameterna',sub:'Fallen to hunger'},{name:'Candore',sub:'Fallen to light'},{name:'Dilago',sub:'Fallen to change'},{name:'Deriva',sub:'Gone adrift'},{name:'Numen',sub:'The Watching Star'}],
 BSMOD:{blindato:{adj:'Armored',txt:'core shields'},vorticoso:{adj:'Whirling',txt:'spiral volleys'},evocatore:{adj:'Summoner',txt:'elite reinforcements'},tempestoso:{adj:'Stormy',txt:'double rain'},martellante:{adj:'Hammering',txt:'wave shots'},impetuoso:{adj:'Reckless',txt:'side charges'},rabbioso:{adj:'Rabid',txt:'early rage'}},
 ZBD:{over:{name:'Overclock',desc:'Your weapon fires 30% faster until the next stop'},scudo:{name:'Emergency Shield',desc:'Start out with a shield that soaks up hits'}},
};
/* Battute di Zarko in inglese: stessa forma di ZK (stessi elenchi, stesse posizioni, stessi segnaposto). */
LGEN.ZK={
 first:['Welcome aboard the Astringuito! I’m Zarko, I come from another universe. Tap whatever makes you curious.','A tip: prices are up for haggling here. Just watch my face while you do it.'],
 hgHint:['Too pricey? Tap me, not the tag: we haggle.'],
 hgOk:['Fine, fine. A little less.','I’ll come down. Only because I like you.','So be it. Don’t spread it around.','You’re robbing me politely. I accept.','Another little trim? All right.'],
 hgWarn:['Hm. My crest is starting to itch.','Careful. My scales have a long memory.','A bit more and I’m paying you in bottles.'],
 hgLast:['See this smoke? It’s not the cocktail.','Last warning, tread-head. The very last.','I’m counting to three. I’m at two and a half.'],
 hgBust:['ENOUGH! Everything at full price! Even the air!','No more discounts! None! NOW!'],
 hgLuck:['Just take it! Double discount, as long as you stop!','You win. Don’t tell my grandma. Now hush.'],
 hgNo:['I’m done haggling with you. Until the next stop.','No. And my tail says no too.'],
 hgMax:['Any lower and it’s a gift. I don’t do gifts.','That’s rock bottom. Below it there’s only the counter.'],
 boxIt:['Ah, so that’s where it went!','Well, well. I didn’t even know I had it.'],
 boxEs:['Those... were mine. Oh well. A deal’s a deal.','Essence? Who wraps essence? Ah. Me.'],
 boxNo:['Empty! Lovely box, though.','Air from another universe. Very rare.'],

 
 plFirst:['Robigo, the old Halvar mine. The machines are still working: they just work against you now.',
  'Manes! Everything that hits you here freezes something: your treads, your gun, your mood.',
  'Persona: every plant wants to bite you or melt you. Watch the acid: it burns, and keeps burning.',
  'Favilla is a scorcher. Watch the red circles on the ground: something red-hot will land there, and soon.',
  'Augura. Here the void steals your sight and your energy. I’ll stay behind the counter, thanks.'],
 hello:[
  ['Robigo! Rust everywhere, but my prices shine.','Red dust in your gears? I’ve got just what you need.','I don’t sell weapons anymore: for those, look for the armory.',
   'Halvar’s machines never retire. But you can still get ahead.','Robigo sand gets in everywhere. Not into my prices, though: those are sealed.',
   'I’ve got a soft spot for Robigo: rust is very in this season.','A rover in one piece on Robigo? Rare as one of my discounts.','The drills down there never sleep. Neither do I, when there’s selling to do.'],
  ['Brrr! On Manes the goods keep beautifully. So do the customers.','Frozen scales, hot prices. Take a look!','Ice slows everything down, except my business.',
   'Keep your engine running: out here the cold bites harder than the beasts.','Ice makes everything slide. Especially your essence, toward me.',
   'I left the drinks outside the fridge. On Manes thirty seconds is plenty.','You’ve got frost on your headlights. It suits you, but you’d see better without it.','I’m a reptile: below zero I get slow. At giving change, I mean.'],
  ['Mind the spores, tread-head. The only thing in the air here is business.','Persona: everything here bites, except my discounts.','Carnivorous plants hate merchants. I hate clearance sales.',
   'Don’t pet anything: everything here has teeth. Even the flowers. Especially the flowers.','This morning I had to prune the counter three times.',
   'Persona’s air is good for the lungs. Less so for the treads.','If you hear rustling, it isn’t the wind. Anyway: what do you need?','I sprayed weed killer on the deck. The plants took it very personally.'],
  ['Hot, isn’t it? The counter is fireproof. Your treads, I’m not so sure.','On Favilla everything melts, except my reputation.','Lava outside, deals inside. Come in, come in!',
   'I fried an egg on the counter. Want a taste? It’s cheap.','Here lava flows like essence in my still: hot, slow and all mine.',
   'My cocktail boils all by itself. Perks of the location.','On Favilla every drop of sweat costs you dearly. My prices cost a bit less.','My goggles fog up in the heat. I fly from memory. More or less.'],
  ['In the void, nobody can hear you haggle. Just as well.','Augura gives my tail the shivers. Buy fast!','Out here even the shadows owe me a favor.',
   'Keep your voice down: on Augura even the silence is listening.','I switched on every light I own. Augura’s dark hates them, I love them.',
   'Something winked at me from the void. I hope it was a customer.','On Augura the books always balance. Even when they shouldn’t.','The shadows here are hungry. I have goods. Coincidence.']],
 zone:{'Fonderia sepolta':'The buried foundry still pours metal. For whom, nobody knows. I don’t ask.','Ponte dei relitti':'Under the wrecks, mind your head. I lost a sign that way.','Lago sottile':'Thin ice. I weigh little. You, less little.','Grotta dell’aurora':'An aurora inside a cave. Don’t ask me how. Admission is free, for now.','Radici giganti':'Those roots were here before the road. And they’ll be here after.','Palude luminosa':'Everything glows in the marsh. Even what wants to eat you.','Orlo del cratere':'We’re on the crater’s edge. Great view, terrible insurance.','Foresta di cenere':'It was a forest. Now it’s a memory with roots.','Mare capovolto':'The sea is upstairs. If it rains, it’s a problem.','Pioggia di stelle':'Make a wish. I always wish for customers.','Dune di ruggine':'The rust dunes sing in the wind. Off-key, but they sing.','Canyon rosso':'In the red canyon the echo repeats my prices. Twice. Handy, right?',
  'Cimitero di rottami':'The scrap graveyard: half my stock comes from here. The other half will end up here.','Tempesta di sabbia':'In this storm you can’t see two lanes ahead. Keep your eyes on the red circles.',
  'Distese di brina':'The frost plains look peaceful. Look.','Bufera':'Blizzard! I tied the counter to the deck. And myself to the counter.',
  'Ghiacciaio':'The glacier is creaking. Not a good sign, but it sets the mood.','Bosco di ghiaccioli':'In the icicle forest every branch is a spear. Drive straight.',
  'Sottobosco':'In the undergrowth the spores stick to everything. Even to my jokes.','Giungla profonda':'Deep jungle: vines, ferns and things watching you from the dark. If it glows, don’t touch it.',
  'Palude acida':'Acid swamp: even sheet metal melts here. Don’t linger in the puddles!','Foresta fitta':'Deep forest: things come at you from the sides. Keep your lanes clear.',
  'Campi di basalto':'Basalt fields: boulders here roll all by themselves. Sometimes toward you.','Fiumi di lava':'Lava rivers, gorgeous view. Don’t lean out for the photo.',
  'Bocche vulcaniche':'The volcanic vents spit lapilli. Wherever you see a red circle, don’t stay.','Colonnato nero':'The black colonnade: ancient stone, fresh fire. I sell both.',
  'Riva lilla':'A whole ocean of essence. I tried bottling it: it went back on its own.','Campo delle fontane':'See those columns of light? That’s the ocean letting off steam. I do it too, with less style.',
  'Cielo spezzato':'Hear the sky crackle? Those threads of fire have been falling for days. I folded the beach umbrella, just in case.','Arcipelago sospeso':'Floating archipelago: islands drifting in nothing. Like my profit margins.'},
 boss:[['Fameterna in pieces! I’ll resell that drill bit as a corkscrew. A big one.','You beat Fameterna? I felt the dunes shake from here and spilled my cocktail.','No more worm under the sand. Robigo’s dunes thank you. So do I: tons of top-quality scrap.'],
  ['Candore shattered right in front of you! I’ve got chills, and not from the cold.','You brought down Candore? Pick up the shards: I’ll use them as ice in the cocktails.','Candore has closed for good. Manes will sleep easier tonight. I won’t: too excited.'],
  ['Dilago has dried up. You haven’t: there’s something pink on your treads.','You beat Dilago? Just tell me you didn’t bring a piece of it aboard. Look carefully.','Persona can breathe again. I disinfected the counter anyway. Twice.'],
  ['Deriva has finally come to a stop. I’d say ‘rest in peace’, but it already tried that once.','You beat Deriva? Those wings... they used to be solar panels, you know. Want a drink? I need one.','The black wind has died down. Favilla sounds almost quiet now. Almost: I still hear a heartbeat. Must be mine.'],
  ['Numen has fallen. Again. This time I think it stays down. I think.','That lullaby... my grandma sang it exactly the same way. And my grandma was from another universe. How does it know it?','You made a star stop singing. Not sure whether to buy you a drink or apologize on behalf of the universe.']],
 
 
 
 lowhp:['You’re full of holes. A hull repair would save your hide.','Sparks and smoke... Patch yourself up before you go, tread-head.',
  'I can see your wiring. One repair and you’ll be presentable again.','With that much health, even a gnat scares you. Go on, repair.'],
 crit:['You’re about to fall apart! Repairs first, shopping later. Trust me.','That red light is blinking for you. Hull repair, now.'],
 status:{gelo:'There’s still ice in your treads: you’ll be steering late for a while.',torpore:'You’re still numb. You’ll be slow out of the turns, careful.',visco:'You’ve got sap on your treads. Gross. It comes off on its own, relax.',
  fuoco:'You’re still smoking! Put yourself out before you touch the merchandise.',veleno:'The poison is still in your system. It won’t last long, but it’ll hurt.',spine:'You’ve got spines stuck in your hull. Will you pull them out, or shall I charge for them?',
  
  emp:'The EMP jammed your gun. It wears off soon, but for now you fire slowly.',gelarma:'Your gun is frozen. It fires slowly until it thaws.',
  buio:'Still got darkness in your eyes? Blink your headlights, it’ll pass.',cenere:'You’re covered in ash. Shall I lend you a rag? No, I sell those too.',abbaglio:'You’re still dazzled. Look closely: it’s me, Zarko. The handsome one.'},
 rich:['So much essence! Even your treads are glowing.','With all that light on you, you could buy half the shop. Start with the better half.','{essenze} essence? I’ll roll out the red carpet. Sold separately.'],
 broke:['You’ve gone dark, tread-head: not a drop of essence. Looking is free, at least for today.','With {essenze} essence I won’t even sell you the empty glass. But feel free to look.'],
 vet:['{giro} of the way and you’re still in one piece. I’m starting to believe in you.','At {giro} my customers are usually scrap. Not you. Interesting.','{giro}! You’re a regular now. So are the enemies, it seems.'],
 noArmor:['Still driving the stock rover? You’ve got others in the hangar, let them out!','That rover is reliable. Like a tin can on treads.'],
 homeArmor:['{armatura}! That rover was born on this planet. You’ve got taste.','With {armatura} you’re a local here. Me, I’m just passing through.'],
 maxW:['Your {arma} is maxed out. From here on it’s all about aim.','{arma} at Lv.10: a work of art. Shame I wasn’t the one who sold it.'],
 onlyBlaster:['Still on the blaster? I love you, but do visit the armory.','The blaster is a classic. So was the slingshot.'],
 imp:['Hear that hum? At the end of the road {boss} puts on the halo. A red one. Never a good sign.','The finale is close: the boss comes back meaner, bigger, with a ring throbbing over its head. Get ready.'],
 impRoute:['Beat {boss} and the route to the next planet opens up. But patch up first: scrap doesn’t buy anything.'],
 last:['{boss} is waiting at the end of this road. Just the one, just the once. Spend it here, you won’t need it later.','You’ve already beaten the guardian and the beast. That leaves {boss}. Who has never got up early for anyone.'],
 impWin:['You did it. The halo went out and the sky got its colour back. Almost.','Ascended boss down! I felt the shockwave from here: three glasses hit the floor.'],
 fin:['You put it out. Or lit it up: depends where you’re standing. The planets are already glowing again. Slowly.','You could have left, you know? I even had a ride to sell you. A good one. You didn’t so much as look at it.'],
 impNew:['New route open! I’ll follow you with the kiosk, as always: wherever you go, business follows.'],
 noKey:['Seen the green gates? With the {pianeta} key you open them and find detours full of precious enemies.'],
 pitch:{box:['Even I don’t know what’s inside. That’s the fun.','Shake it and it rattles. Almost always.'],
  ventaglio:['The Spread covers every lane. Perfect against swarms.','Five shots in a fan: no swarm gets away.'],
  perforante:['The Piercer punches through entire columns of enemies.','Line them up and the Piercer does the rest. It’s its hobby.'],
  ricerca:['Just drive past them: the Seeker takes notes and sends the bill to everyone.','The Seeker locks whoever crosses your lane. You drive, it holds the grudge.'],
  fulmine:['One bolt, many targets. Lightning doesn’t play favorites.','Lightning jumps from one enemy to the next. Swarms don’t stand a chance.'],
  aculei:['The Needler fires so fast you won’t even see the trigger.','A hail of needles: perfect for the impatient. Like you.'],
  fiamma:['Light one, the others catch on by themselves. The Flamethrower loves a crowd.','Burns guaranteed. On Manes it doubles as central heating.'],
  gatling:['Hold it down: the Gatling heats up and won’t stop.','The Gatling starts slow and ends in a storm. Mind your ammo.'],
  sonico:['The Sonic Wave sweeps away enemies and projectiles. Loud, huh?','The more they shoot at you, the louder it gets. Bad manners, repaid.'],
  
  
  heal:['New bolts and smooth plating: I’ll put you back together.','Half your health in one go. Faster than a pit stop.'],
  item:['Found this in a wreck. It works. I think.','One of a kind. They say it gets along with other oddities.','Don’t ask me how it works. Ask me how much it costs.'],
  
  
  gadget:['The key opens the gates to the detours, where enemies are worth triple.','More essence and more danger beyond the gate. One key, one planet.'],
  scudo:['A spare shield. For when things go south.','Start out already protected. The first hits bounce off, you smile.'],
  
  
  },
 
 
 buy:{weapon:['Great choice! Treat it well and it’ll grow with you.','Mounted and ready to fire. No refunds!','Looks good on you. Use it a lot: the more it fires, the more it grows.','New gun, new enemies to surprise.'],
  
  
  
  
  item:['Not quite sure what it is. But it suits you.','Yours until the run ends. After that, we’ll see.','Great nose. I found it in a wreck that was whistling.'],
  heal:['There you go: fresh off the assembly line.','Back on your feet. On your treads, to be precise.','Smooth plating and tight bolts. Try not to ruin them right away.'],
  
  gadget:['With that key, no gate will stop you.','Key in your pocket: when you see the green gate, drive in.'],
  boost:['Supply loaded. It kicks in as soon as you head out.','Ready for the road. You’ll notice.']},
 
 lastCoins:['You’ve got {essenze} essence left. Brave. Or reckless.','You spent almost everything. I like you, tread-head.'],
 poor:['No essence, no goods. Rules are rules.','You’re running dry on essence, tread-head.','You’re {manca} essence short. The enemies out there are full of it.',
  'You’re {manca} essence short. I don’t do credit: my last customer on credit is in the scrap graveyard.','I’m a merchant, not a charity. You’re {manca} essence short.'],
 best:{heal:['If I were you I’d start with the repair. You look rough.','Bolts first, oddities later: I’d go with the repair.'],
  weapon:['Still on the blaster? That gun on the counter is waiting for you.','Friendly advice: take the gun. Bosses don’t laugh at blasters. Well, they do.'],
  combo:['One piece here gets along with what you already have. Look closely.','See the one marked combo? With your gear it’ll throw sparks.'],
  fam:['You’re one piece away from transforming. And guess who has it.','One more from that family and your rover changes its face. Literally.'],
  shield:['There’s a boss before the next stop. I’d take a supply.','Something big up ahead. Leave prepared.']},
 reroll:['Let’s see what’s at the bottom of the hold...','Fresh goods, just unloaded!','Found more stuff under the counter.','Off with this, on with that. It’s my counter.'],
 rerollMany:['Again? The hold isn’t bottomless. Neither is your essence.','Looking for something specific, huh? I can see it in your eyes. Your headlights.','At this rate you’ll empty my ship. Keep going.'],
 
 
 tip:[
  ['The Mantis marks you with a red laser first: when you see it on your lane, change lanes.','The Crusher Beetle’s shots shove you sideways: watch where you end up.',
   'Where the Furnace Moth’s embers land, a lava pool stays behind. Move before it reaches you.','Filings Flies come in swarms: a weapon that covers several lanes works miracles.'],
  ['The Lion’s lance freezes your treads: you steer late, so take the turns early.','The Queen’s sigil splits into three shards halfway. Don’t stay in the middle.',
   'The aurora curtain covers two lanes: the third one is always clear. Find it fast.','A frozen gun fires slower for a while. If you can, dodge instead of shooting.'],
  ['The Big Mask’s seed bounces in. Watch the red circle, not the seed.','The Totem’s spines stay stuck and sting for a while. Better to dodge them all.',
   'The Gourd Balloon’s puddle burns, and keeps burning. Don’t drive over it.','The Carnivorous Mask’s sap glues your treads: move early, and just a little.'],
  ['The Jailer’s boulder rolls down the lane and knocks you out. Switch lanes before it gets there.','The Buried One’s lapillus lands where you were: the red circle tells you where.',
   'The Sexton’s cloud takes away your sight. Get out of the circle, don’t wait.','The Colossus’s meteor sends a wave almost three lanes wide. Go to the far edge.'],
  ['The Chariot’s sphere pulls you in. Get away early: the closer it is, the harder it pulls.','The Astrolabe’s pulse bounces off the edge and comes back to your lane. Don’t trust the angle.',
   'The Seraph’s tear drains your energy and leaves you fragile. Drive around it.','Wink shuts, vanishes and turns up elsewhere: follow the red circle, it never lies.']],
 tipGen:['The red circles on the ground show where the shot will land. They’re your best friends. After me.','See an arch on the road? Drive under it: armories, shrines, what’s left of the fallen. Don’t feel like it? Go around.',
  'The side drawer pauses the game: your weapons and items are in there.','Weapons grow as you shoot: more hits, more levels.',
  'At Lv.5 and Lv.10 every weapon evolves. It’s worth sticking with it.','Some items throw sparks together. When you read COMBO, think it over.',
  'Enemies destroyed by your items still level up your weapon.','The emergency shield can only be restocked here. Think about it before the boss.',
  'Every enemy you destroy leaves you its essence. If it crashes into you, it doesn’t.','Hard stretches yield more: +50% essence. Worth it if you’re in good shape.',
  'Don’t like a price? Tap me and haggle. If I’m smoking, stop. Maybe.','If something weird hits you, look bottom left: it says what it did to you.'],
 chat:['My nephew wanted to be a merchant. Now he’s a pilot. I sold him the ship, of course.','The goggles? I’ve worn them ever since I parked in an asteroid belt. It was harder than me.',
  'Know why I wear a floral shirt? Oil stains don’t show.','Once I sold a black hole to a black hole. Never got paid.',
  'The secret of my success? Smile, nod, and never give credit.','This palm comes from a planet that no longer exists. Plants survive everything. Even customers.',
  'I’ve got a competitor on Augura. Sells the same stuff at twice the price. But he’s a shadow: nobody ever sees him.','I’ve been polishing this glass for three years. Someday I’ll pour something into it.',
  'My motto: those who spend, smile. Those who save... save. That’s fine too.','Did you know my scales change color when I close a deal? Look closely. See? No? Buy something.',
  'This ship has four engines, one still and one merchant. In order of importance: the still.','I never sleep. Sleep costs hours, and hours cost essence.','I’m not from around here. And by ‘here’ I mean this universe.',
  'My ship, the Astringuito, senses where someone needs to buy something. Then it goes. I just climb aboard.',
  'Stars that watch, rovers going dark... Sad story. Not mine, though: I sell.',
  'Ducks, little umbrellas, cacti: if you’re wondering what they have to do with this galaxy, nothing. I bring them.',
  'I served ten before you. Good customers. They always bought too much, or always the same thing.',
  'How come you understand me? Everyone does, everywhere. When there’s a sale to make, the words turn up.',
  'What do I do with the essence? It’s worth a fortune over there. Over where? Ah.',
  'Everyone has their instinct. You keep going, it keeps watching, I write the receipt.'],
 bye:['Happy hunting, tread-head!','Come back alive: dead customers don’t pay.','See you at the next pit stop!','Go make some noise. I’ll count the essence.','Fire up the engines. And think of me whenever an enemy falls.'],
 byeLow:['Heading out that banged up? Brave. I’d have bought the repair.','Off you go, but your health is low. Don’t say I didn’t warn you.'],
 
 byeBoost:['Supplies loaded: you head out with an edge.','With what you bought, the next stretch will be a walk in the park. Almost.'],
 poke:['Hey, don’t touch the merchandise! Oh, it’s you.','A discount? No. But thanks for asking.','The tail? It grows back, thanks.','You’re tickling my scales!',
  'Yes? Need something? The counter is that way.','I’m polishing a glass. The customer can wait. Kidding: the customer is always right. Almost.'],
 pokeMore:['Touch me again and I’ll charge for contact.','Okay, I get it: I’m charming. Now buy something.','Done yet? These goggles are worth more than your whole hull.'],
 pokeMax:['Enough! You knocked my goggles crooked. Your next repair costs the same. But I’m offended.'],
 pokeSulk:['I’m not talking to you. Shop in silence.','Hmph. My goggles are still crooked, you know.','The gecko is closed due to offense. Reopens when you buy something.','Again? I bite. Commercially speaking.'],
 
 
};
//@@CODE
/* ================= LINGUA: applicazione =================
   lsw: per ogni campo con versione inglese salva l'originale (proprieta' nascosta __it) e mette quello della lingua scelta.
   Gli oggetti annidati si visitano, gli elenchi si sostituiscono interi. */
function lsw(o,en,on){if(!o||!en)return;for(const k in en){const v=en[k],c=o[k];
 if(v&&typeof v==='object'&&!Array.isArray(v)&&c&&typeof c==='object'&&!Array.isArray(c)){lsw(c,v,on);continue}
 if(Array.isArray(v)&&Array.isArray(c)&&v.length&&typeof v[0]==='object'&&!Array.isArray(v[0])&&c.length===v.length){lsw(c,v,on);continue}
 if(!o.__it)Object.defineProperty(o,'__it',{value:{},enumerable:false});if(!(k in o.__it))o.__it[k]=c;o[k]=on?v:o.__it[k]}}
/* spagnolo: stessa struttura di LGEN con ogni testo passato da tr(); le battute di Zarko hanno il loro blocco (src/es_zarko.js) */
let LGES=null;function lgMap(v){return typeof v==='string'?tr(v):Array.isArray(v)?v.map(lgMap):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,lgMap(x)])):v}
function lgSrc(){if(!ESD)return LGEN;if(!LGES){LGES={};for(const k in LGEN)LGES[k]=k==='ZK'?ESD.zk:lgMap(LGEN[k])}return LGES}
function applyLang(){ESD=SV.lang==='es'&&window.RA_ES||null;const on=EN,G=lgSrc();document.documentElement.lang=!on?'it':ESD?'es':'en';
 lsw(PLANETS,G.PLANETS,on);lsw(WEAPONS,G.WEAPONS,on);lsw(ARMORS,G.ARMORS,on);lsw(GADGETS,G.GADGETS,on);lsw(EVOTXT,G.EVOTXT,on);
 G.WVAR.forEach((z,i)=>lsw(WVAR[i],z,on));lsw(SPEC,G.SPEC,on);lsw(BXI,G.BXI,on);lsw(PLORE,G.PLORE,on);
 lsw(STX,G.STX,on);lsw(ES,G.ES,on);lsw(BOSS,G.BOSS,on);lsw(BSMOD,G.BSMOD,on);lsw(ZBD,G.ZBD,on);lsw(ZK,G.ZK,on);
 /* HTML statico: data-en (testo), data-enh (con markup), data-en-aria (etichetta accessibile) */
 for(const el of document.querySelectorAll('[data-en]')){if(el.dataset.it==null)el.dataset.it=el.textContent;el.textContent=on?tr(el.dataset.en):el.dataset.it}
 for(const el of document.querySelectorAll('[data-enh]')){if(el.dataset.ith==null)el.dataset.ith=el.innerHTML;el.innerHTML=on?tr(el.dataset.enh):el.dataset.ith}
 for(const el of document.querySelectorAll('[data-en-aria]')){if(el.dataset.itAria==null)el.dataset.itAria=el.getAttribute('aria-label')||'';el.setAttribute('aria-label',on?tr(el.dataset.enAria):el.dataset.itAria)}}
/* cambio di lingua dal menu o dalla pausa: tutto cio' che e' gia' a schermo si riscrive */
function setLang(l){if(l===SV.lang)return;
 if(l==='es'&&!window.RA_ES){esLoad(()=>setLang('es'));return}
 SV.lang=l;EN=l!=='it';save();applyLang();langRedraw();toast($t('Lingua: italiano','Language: English','Idioma: español'),'good')}
/* es.js: scaricato una volta, solo quando serve */
let esBusy=0;function esLoad(f){if(esBusy)return;esBusy=1;const s=document.createElement('script');s.src=window.RA_ESU||'es.js';s.onload=()=>{esBusy=0;window.RA_ES?f():s.onerror()};s.onerror=()=>{esBusy=0;s.remove();renderOpts();toast($t('Spagnolo non disponibile: controlla la connessione','Spanish not available: check your connection'),'warn')};document.head.appendChild(s)}
function langRedraw(){
 TABC.el=null;TABC.id=null;TABC.lv=-1;TABC.c=-1;TABC.x=-1;barDirty=true;
 const r=shopM.userData.r;if(r.signDraw)r.signDraw();
 renderOpts();renderMenu();if(MV.v)mNav(MV.v,true);
 if(AR.boss){ui('bossN').textContent=BOSS[AR.boss.bs.pl].name}
 if(state==='pause'||state==='wait'||state==='count'||state==='play')hud();}
