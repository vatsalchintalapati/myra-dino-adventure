import type { Fossil } from '../types/game';

export const FOSSILS: Record<string, Fossil[]> = {
  // === WING 1: MAIN MUSEUM ===
  museum_entrance: [
    {
      id: 'trex_tooth', name: 'T-Rex Tooth', x: -7, z: -3,
      fact: "T-Rex teeth could be up to 30cm long - that's longer than a school ruler! They had 60 teeth shaped like bananas with serrated edges for slicing through meat and bone!",
    },
    {
      id: 'raptor_claw', name: 'Velociraptor Sickle Claw', x: 8, z: -6,
      fact: "Velociraptors had a special curved 'sickle claw' on the second toe of each foot. This 9cm killing claw was held off the ground when walking and used to slash at prey!",
    },
  ],
  fossil_hall: [
    {
      id: 'stego_plate', name: 'Stegosaurus Back Plate', x: -8, z: -8,
      fact: 'Stegosaurus had 17 bony plates on its back arranged in two rows! Scientists think blood flowed through them to control body temperature - like built-in air conditioning!',
    },
    {
      id: 'tricera_horn', name: 'Triceratops Brow Horn', x: 7, z: 6,
      fact: "Triceratops had three horns - two massive brow horns above its eyes (up to 1 metre long!) and a smaller nose horn. Its name means 'three-horned face' in Greek!",
    },
    {
      id: 'diplo_vertebra', name: 'Diplodocus Tail Vertebra', x: 0, z: -3,
      fact: 'Diplodocus had 80 bones just in its tail! Scientists believe it could crack its tail like a whip, creating a sonic boom louder than a cannon to scare predators!',
    },
  ],
  prehistoric_wing: [
    {
      id: 'ptero_wing', name: 'Pteranodon Wing Bone', x: -6, z: -7,
      fact: "Pteranodons weren't actually dinosaurs - they were flying reptiles called pterosaurs! This wing finger bone supported a membrane that gave them a 7-metre wingspan!",
    },
    {
      id: 'ankylo_club', name: 'Ankylosaurus Tail Club', x: 5, z: 4,
      fact: "The Ankylosaurus had a massive bony club at the end of its tail made of fused bones called osteoderms. It could swing hard enough to shatter a T-Rex's leg bones!",
    },
  ],
  secret_lab: [
    {
      id: 'amber_mosquito', name: 'Mosquito in Amber', x: 0, z: -7,
      fact: 'Scientists have found insects like mosquitoes preserved in amber (fossilized tree resin) for over 100 million years! This discovery inspired the film Jurassic Park!',
    },
    {
      id: 'egg_fossil', name: 'Dinosaur Egg Fossil', x: 8, z: -8,
      fact: 'The biggest dinosaur eggs ever found were about the size of a rugby ball - laid by titanosaurs! Baby dinosaurs hatched much smaller than their enormous parents.',
    },
  ],
  gift_shop: [
    {
      id: 'gift_ammonite', name: 'Ammonite Replica', x: -6, z: 5,
      fact: 'Ammonites were sea creatures with beautiful spiral shells. They lived for over 300 million years before going extinct with the dinosaurs. Their closest living relative is the nautilus!',
    },
  ],
  grand_gallery: [
    {
      id: 'gallery_meteorite', name: 'Meteorite Fragment', x: 7, z: -7,
      fact: "A giant meteorite hit Earth 66 million years ago near Mexico, creating a crater 180km wide! The impact caused tsunamis, wildfires, and blocked out the sun - ending the dinosaurs' reign.",
    },
    {
      id: 'gallery_coprolite', name: 'Coprolite (Fossilized Dung)', x: -7, z: 6,
      fact: 'Yes, this is fossilised dinosaur poo called a coprolite! Scientists study them to learn what dinosaurs ate. One T-Rex coprolite found was 40cm long and full of bone fragments!',
    },
  ],

  // === WING 2: AGE OF DINOSAURS ===
  triassic_dawn: [
    {
      id: 'eoraptor_jaw', name: 'Eoraptor Jawbone', x: -5, z: -6,
      fact: 'Eoraptor was one of the earliest dinosaurs, living 230 million years ago! It was only about the size of a dog and could run on two legs. Its name means "dawn plunderer"!',
    },
    {
      id: 'herrerasaurus_claw', name: 'Herrerasaurus Claw', x: 6, z: 5,
      fact: 'Herrerasaurus was one of the first large meat-eating dinosaurs. It lived in Argentina 230 million years ago and was about 6 metres long - as long as a car!',
    },
  ],
  jurassic_jungle: [
    {
      id: 'allosaurus_skull', name: 'Allosaurus Skull Fragment', x: -7, z: 4,
      fact: 'Allosaurus was the top predator of the Jurassic period! Its skull had holes to make it lighter, and it could open its jaws super wide - like a snake - to bite huge chunks of meat!',
    },
    {
      id: 'fern_fossil', name: 'Jurassic Fern Fossil', x: 5, z: -8,
      fact: 'During the Jurassic period, there were no flowers or grass! Instead, giant ferns, cycads and conifers covered the Earth. Some of these plant families still exist today!',
    },
  ],
  cretaceous_coast: [
    {
      id: 'hadrosaur_tooth', name: 'Hadrosaur Tooth Battery', x: -8, z: 3,
      fact: 'Duck-billed dinosaurs (hadrosaurs) had up to 1,400 teeth packed together like a battery! When one tooth wore down, another replaced it. They were like living food processors!',
    },
    {
      id: 'mosasaur_tooth', name: 'Mosasaurus Tooth', x: 6, z: -5,
      fact: 'Mosasaurus was a terrifying 15-metre sea lizard that ruled the oceans in the late Cretaceous! It had a double-hinged jaw like a snake and could swallow prey whole!',
    },
  ],
  raptor_den: [
    {
      id: 'utah_claw', name: 'Utahraptor Killing Claw', x: -6, z: -5,
      fact: 'Utahraptor was the biggest raptor ever discovered - 7 metres long! Its killing claw was 24cm long (bigger than a banana!). It lived 60 million years BEFORE Velociraptor!',
    },
    {
      id: 'raptor_nest', name: 'Raptor Nest with Eggs', x: 7, z: 4,
      fact: 'We know some raptors sat on their nests like birds! A fossil of Oviraptor was found sitting on its eggs with arms spread, protecting them - just like a mother hen!',
    },
  ],
  sauropod_hall: [
    {
      id: 'brachi_femur', name: 'Brachiosaurus Thigh Bone', x: -9, z: 7,
      fact: 'The Brachiosaurus femur (thigh bone) was 2 metres tall - taller than most adult humans! These gentle giants were as tall as a 4-storey building and weighed 80 tonnes!',
    },
    {
      id: 'argentinosaurus_vert', name: 'Argentinosaurus Vertebra', x: 5, z: -6,
      fact: 'Argentinosaurus may have been the heaviest dinosaur ever at 100 tonnes - that is heavier than 14 elephants! A single vertebra (back bone) was over 1.5 metres wide!',
    },
  ],

  // === WING 3: OCEAN & SKY ===
  ancient_ocean: [
    {
      id: 'ichthyosaur_eye', name: 'Ichthyosaur Eye Ring', x: -5, z: -7,
      fact: 'Ichthyosaurs had the largest eyes of any animal ever - up to 26cm across! These bony eye rings helped them see in the dark deep ocean. They looked like dolphins but were reptiles!',
    },
    {
      id: 'plesiosaur_flipper', name: 'Plesiosaur Flipper', x: 7, z: 5,
      fact: 'Plesiosaurs had four huge flippers and used them to "fly" through the water! Some had necks longer than their entire body. They inspired the legend of the Loch Ness Monster!',
    },
  ],
  deep_abyss: [
    {
      id: 'trilobite', name: 'Giant Trilobite', x: -6, z: 4,
      fact: 'Trilobites were some of the first animals with eyes! They lived on the ocean floor for over 270 million years - way before dinosaurs. Some could roll up into a ball like a woodlouse!',
    },
    {
      id: 'nautilus_fossil', name: 'Ancient Nautilus Shell', x: 5, z: -6,
      fact: 'Nautiluses have existed for over 500 million years - they are older than dinosaurs, fish, and even trees! Their spiral shells follow a perfect mathematical pattern called the golden ratio!',
    },
  ],
  coral_caves: [
    {
      id: 'crinoid_fossil', name: 'Crinoid (Sea Lily) Fossil', x: 6, z: -4,
      fact: 'Crinoids look like underwater flowers but they are actually animals related to starfish! Some ancient crinoids had stems 40 metres long - taller than a 10-storey building!',
    },
  ],
  sky_gallery: [
    {
      id: 'quetzalcoatlus_bone', name: 'Quetzalcoatlus Wing Bone', x: -7, z: 5,
      fact: 'Quetzalcoatlus was the largest flying animal EVER with an 11-metre wingspan - as wide as a small airplane! Standing on the ground, it was as tall as a giraffe!',
    },
    {
      id: 'pterodactyl_crest', name: 'Pteranodon Head Crest', x: 5, z: -7,
      fact: "Pteranodon had a huge bony crest on its head that could be over 1 metre long! Scientists think it was used like a rudder for steering in flight, or to attract mates - like a peacock's tail!",
    },
  ],
  bird_origins: [
    {
      id: 'archaeopteryx', name: 'Archaeopteryx Feather', x: -6, z: -5,
      fact: 'Archaeopteryx is one of the most famous fossils ever found! It had feathers like a bird but teeth and claws like a dinosaur. It proves that modern birds evolved from small dinosaurs!',
    },
    {
      id: 'microraptor', name: 'Microraptor Fossil', x: 7, z: 4,
      fact: 'Microraptor had FOUR wings - feathers on both its arms AND legs! This crow-sized dinosaur could glide between trees. Its feathers were iridescent black, like a raven!',
    },
  ],

  // === WING 4: ICE AGE & MAMMALS ===
  ice_age_hall: [
    {
      id: 'megatherium_claw', name: 'Giant Sloth Claw', x: 7, z: -7,
      fact: 'Megatherium was a giant ground sloth the size of an elephant! Its claws were 30cm long. Unlike modern sloths that live in trees, this beast walked on the ground!',
    },
    {
      id: 'glyptodont_shell', name: 'Glyptodon Shell Fragment', x: -6, z: 6,
      fact: 'Glyptodon was like an armadillo the size of a car! Its shell was made of over 1,000 bony plates. Early humans may have used the empty shells as shelters from rain!',
    },
  ],
  mammoth_chamber: [
    {
      id: 'mammoth_tusk', name: 'Woolly Mammoth Tusk', x: -7, z: -5,
      fact: 'Woolly mammoth tusks could grow up to 4.2 metres long and weigh 100kg! They used them to sweep snow away to find grass underneath. Some tusks have been found perfectly preserved in ice!',
    },
    {
      id: 'mammoth_hair', name: 'Preserved Mammoth Hair', x: 6, z: 5,
      fact: "Woolly mammoths had hair up to 1 metre long! Scientists extracted DNA from frozen mammoths and some are trying to bring them back using elephant DNA. It's called de-extinction!",
    },
  ],
  saber_den: [
    {
      id: 'saber_fang', name: 'Saber-Tooth Cat Fang', x: -5, z: 6,
      fact: 'Smilodon (saber-toothed cat) had fangs up to 28cm long! Despite their size, these teeth were quite fragile. Smilodon was not actually a tiger - it belongs to a completely different family!',
    },
  ],
  tar_pits: [
    {
      id: 'dire_wolf_skull', name: 'Dire Wolf Skull', x: 7, z: -6,
      fact: 'Over 4,000 dire wolf skeletons have been found in the La Brea Tar Pits in Los Angeles! Dire wolves were real animals - 25% bigger than modern wolves. They went extinct 13,000 years ago.',
    },
    {
      id: 'tar_insect', name: 'Insect in Tar', x: -6, z: 4,
      fact: 'Tar pits preserved everything from mammoths to tiny insects! The tar (actually asphalt) seeped up from underground and trapped animals that wandered in. Even a single raindrop of tar could trap an insect!',
    },
  ],
  cave_paintings: [
    {
      id: 'cave_bear_skull', name: 'Cave Bear Skull', x: -7, z: -4,
      fact: 'Cave bears were 30% larger than grizzly bears! Early humans painted pictures of them on cave walls. The famous Chauvet Cave in France has paintings that are 36,000 years old!',
    },
    {
      id: 'hand_stencil', name: 'Ancient Hand Stencil (Cast)', x: 6, z: 5,
      fact: "The oldest cave art is hand stencils made by blowing paint around a hand pressed against the wall. Some in Indonesia are 40,000 years old! It's like a prehistoric selfie!",
    },
  ],

  // === WING 5: ANCIENT EARTH ===
  volcanic_forge: [
    {
      id: 'obsidian_blade', name: 'Obsidian Blade', x: -6, z: -5,
      fact: 'Obsidian is volcanic glass formed when lava cools super fast! Ancient humans made razor-sharp tools from it. Obsidian blades can be sharper than modern surgical scalpels!',
    },
    {
      id: 'pumice_stone', name: 'Ancient Pumice', x: 7, z: 4,
      fact: 'Pumice is the only rock that floats on water! It forms when volcanic lava full of gas bubbles cools quickly. After the eruption of Krakatoa in 1883, pumice rafts floated across entire oceans!',
    },
  ],
  amber_vault: [
    {
      id: 'amber_lizard', name: 'Lizard in Amber', x: -5, z: 6,
      fact: 'A 99-million-year-old baby lizard was found perfectly preserved in amber in Myanmar! You can see every tiny scale on its body. Amber preserves things so well that scientists can study ancient DNA!',
    },
    {
      id: 'amber_flower', name: 'Flower in Amber', x: 6, z: -7,
      fact: 'The oldest flower ever found was preserved in amber and is 100 million years old! Flowers first appeared during the time of the dinosaurs and completely changed life on Earth.',
    },
  ],
  crystal_cavern: [
    {
      id: 'selenite_crystal', name: 'Giant Selenite Crystal', x: -7, z: -5,
      fact: "Mexico's Cave of Crystals contains selenite crystals up to 12 metres long - as long as a bus! The cave is so hot (58°C) that humans can only survive inside for 10 minutes!",
    },
    {
      id: 'geode', name: 'Amethyst Geode', x: 6, z: 5,
      fact: 'Geodes look like boring round rocks on the outside but are filled with beautiful crystals inside! They form over millions of years as minerals slowly crystallise inside hollow rock bubbles.',
    },
  ],
  petrified_forest: [
    {
      id: 'petrified_log', name: 'Petrified Wood Cross-Section', x: -6, z: 4,
      fact: 'Petrified wood forms when minerals slowly replace the wood cell by cell, turning it to stone! The process takes millions of years. You can still see the tree rings and bark texture in the stone!',
    },
    {
      id: 'petrified_cone', name: 'Fossilized Pine Cone', x: 7, z: -6,
      fact: 'Pine cones have existed for over 300 million years - they are older than dinosaurs! Fossil pine cones look almost identical to modern ones, making pine trees "living fossils"!',
    },
  ],

  // === WING 6: DISCOVERY & SCIENCE ===
  dig_site: [
    {
      id: 'dig_bone', name: 'Partially Exposed Femur', x: -7, z: -4,
      fact: 'Fossil hunters use tiny brushes, dental picks, and even toothbrushes to carefully uncover fossils! A single dinosaur skeleton can take years to fully excavate from the rock.',
    },
    {
      id: 'dig_tool', name: 'Mary Anning\'s Hammer (Replica)', x: 5, z: 6,
      fact: "Mary Anning was a 12-year-old girl who found the first Ichthyosaur skeleton in 1811! She became one of history's greatest fossil hunters, but because she was a woman, scientists often didn't give her credit.",
    },
  ],
  restoration_lab: [
    {
      id: 'restored_skull', name: 'Restored Parasaurolophus Crest', x: -5, z: -6,
      fact: 'Parasaurolophus had a hollow tube-shaped crest on its head up to 1.8 metres long! Scientists think it worked like a trombone to make deep booming calls that could be heard kilometres away!',
    },
  ],
  timeline_corridor: [
    {
      id: 'stromatolite', name: 'Stromatolite Fossil', x: 6, z: -5,
      fact: 'Stromatolites are fossils of the oldest life on Earth - 3.5 billion years old! They were made by tiny bacteria that produced oxygen and slowly transformed our atmosphere so animals could breathe!',
    },
    {
      id: 'tiktaalik', name: 'Tiktaalik Fossil Cast', x: -6, z: 5,
      fact: 'Tiktaalik was a fish with arms! This 375-million-year-old fossil shows the moment fish started becoming land animals. It could do push-ups with its fins and had a neck - no fish before it had a neck!',
    },
  ],
  darwin_study: [
    {
      id: 'finch_specimens', name: "Darwin's Finch Specimens", x: -7, z: -5,
      fact: 'Darwin noticed that finches on different Galapagos islands had differently shaped beaks depending on what food was available. This helped him figure out that species change over time - the theory of evolution!',
    },
    {
      id: 'barnacle_fossil', name: 'Fossil Barnacle Collection', x: 6, z: 5,
      fact: 'Darwin spent 8 YEARS studying barnacles before writing about evolution! He examined every species of barnacle alive and extinct. His children thought every dad studied barnacles!',
    },
  ],
  museum_vault: [
    {
      id: 'hope_diamond_dino', name: 'Spinosaurus Tooth (Ultra Rare)', x: -5, z: -6,
      fact: "Spinosaurus was bigger than T-Rex and is the only known swimming dinosaur! It had a huge sail on its back and crocodile-like jaws. It's so rare that only a few partial skeletons have ever been found!",
    },
    {
      id: 'oldest_fossil', name: 'Oldest Known Fossil', x: 6, z: 5,
      fact: "The oldest fossils ever found are 3.7 billion years old - that's when life first appeared on Earth! The entire planet is only 4.6 billion years old. Life began surprisingly quickly!",
    },
  ],
};
