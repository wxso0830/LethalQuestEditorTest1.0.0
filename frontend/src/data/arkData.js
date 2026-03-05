// ARK: Survival Evolved / Ascended - Game Data
// Bu dosya dino, item ve kaynak verilerini içerir

// Dino görselleri için wiki URL pattern
const DINO_IMAGE_BASE = 'https://static.wikia.nocookie.net/arksurvivalevolved_gamepedia/images';
const ITEM_IMAGE_BASE = 'https://static.wikia.nocookie.net/arksurvivalevolved_gamepedia/images';

// Popüler dinozorlar ve görselleri
export const DINOS = [
  // Tier 1 - Kolay
  { name: 'Dodo', blueprintId: 'Dodo_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Dodo/Dodo_Character_BP.Dodo_Character_BP'", category: 'easy', image: '/dinos/dodo.png' },
  { name: 'Raptor', blueprintId: 'Raptor_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Raptor/Raptor_Character_BP.Raptor_Character_BP'", category: 'easy', image: '/dinos/raptor.png' },
  { name: 'Bionic Raptor', blueprintId: 'BionicRaptor_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Raptor/BionicRaptor_Character_BP.BionicRaptor_Character_BP'", category: 'tek', image: '/dinos/tek_raptor.png' },
  { name: 'Trike', blueprintId: 'Trike_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Trike/Trike_Character_BP.Trike_Character_BP'", category: 'easy', image: '/dinos/trike.png' },
  { name: 'Parasaur', blueprintId: 'Para_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Para/Para_Character_BP.Para_Character_BP'", category: 'easy', image: '/dinos/para.png' },
  { name: 'Bionic Parasaur', blueprintId: 'BionicPara_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Para/BionicPara_Character_BP.BionicPara_Character_BP'", category: 'tek', image: '/dinos/tek_para.png' },
  { name: 'Stegosaurus', blueprintId: 'Stego_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Stego/Stego_Character_BP.Stego_Character_BP'", category: 'easy', image: '/dinos/stego.png' },
  { name: 'Bionic Stego', blueprintId: 'BionicStego_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Stego/BionicStego_Character_BP.BionicStego_Character_BP'", category: 'tek', image: '/dinos/tek_stego.png' },
  { name: 'Dilophosaur', blueprintId: 'Dilo_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Dilo/Dilo_Character_BP.Dilo_Character_BP'", category: 'easy', image: '/dinos/dilo.png' },
  { name: 'Compy', blueprintId: 'Compy_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Compy/Compy_Character_BP.Compy_Character_BP'", category: 'easy', image: '/dinos/compy.png' },
  { name: 'Iguanodon', blueprintId: 'Iguanodon_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Iguanodon/Iguanodon_Character_BP.Iguanodon_Character_BP'", category: 'easy', image: '/dinos/iguanodon.png' },
  { name: 'Gallimimus', blueprintId: 'Galli_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Gallimimus/Galli_Character_BP.Galli_Character_BP'", category: 'easy', image: '/dinos/galli.png' },
  { name: 'Pachy', blueprintId: 'Pachy_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Pachy/Pachy_Character_BP.Pachy_Character_BP'", category: 'easy', image: '/dinos/pachy.png' },
  { name: 'Turtle', blueprintId: 'Turtle_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Turtle/Turtle_Character_BP.Turtle_Character_BP'", category: 'easy', image: '/dinos/turtle.png' },
  { name: 'Phiomia', blueprintId: 'Phiomia_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Phiomia/Phiomia_Character_BP.Phiomia_Character_BP'", category: 'easy', image: '/dinos/phiomia.png' },
  { name: 'Moschops', blueprintId: 'Moschops_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Moschops/Moschops_Character_BP.Moschops_Character_BP'", category: 'easy', image: '/dinos/moschops.png' },
  { name: 'Lystrosaurus', blueprintId: 'Lystro_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Lystrosaurus/Lystro_Character_BP.Lystro_Character_BP'", category: 'easy', image: '/dinos/lystro.png' },
  { name: 'Mesopithecus', blueprintId: 'Monkey_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Monkey/Monkey_Character_BP.Monkey_Character_BP'", category: 'easy', image: '/dinos/monkey.png' },
  { name: 'Oviraptor', blueprintId: 'Oviraptor_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Oviraptor/Oviraptor_Character_BP.Oviraptor_Character_BP'", category: 'easy', image: '/dinos/oviraptor.png' },
  { name: 'Otter', blueprintId: 'Otter_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Otter/Otter_Character_BP.Otter_Character_BP'", category: 'easy', image: '/dinos/otter.png' },
  { name: 'Dimorphodon', blueprintId: 'Dimorph_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Dimorphodon/Dimorph_Character_BP.Dimorph_Character_BP'", category: 'easy', image: '/dinos/dimorph.png' },
  { name: 'Hyaenodon', blueprintId: 'Hyaenodon_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Hyaenodon/Hyaenodon_Character_BP.Hyaenodon_Character_BP'", category: 'easy', image: '/dinos/hyaenodon.png' },
  { name: 'Pegomastax', blueprintId: 'Pegomastax_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Pegomastax/Pegomastax_Character_BP.Pegomastax_Character_BP'", category: 'easy', image: '/dinos/pego.png' },
  { name: 'Ichthyornis', blueprintId: 'Ichthyornis_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Ichthyornis/Ichthyornis_Character_BP.Ichthyornis_Character_BP'", category: 'easy', image: '/dinos/ichthyornis.png' },
  { name: 'Jerboa', blueprintId: 'Jerboa_Character_BP', blueprint: "Blueprint'/Game/ScorchedEarth/Dinos/Jerboa/Jerboa_Character_BP.Jerboa_Character_BP'", category: 'scorched', image: '/dinos/jerboa.png' },

  // Tier 2 - Orta
  { name: 'Pteranodon', blueprintId: 'Ptero_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Ptero/Ptero_Character_BP.Ptero_Character_BP'", category: 'medium', image: '/dinos/ptero.png' },
  { name: 'Argentavis', blueprintId: 'Argent_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Argentavis/Argent_Character_BP.Argent_Character_BP'", category: 'medium', image: '/dinos/argent.png' },
  { name: 'Ankylosaurus', blueprintId: 'Ankylo_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Ankylo/Ankylo_Character_BP.Ankylo_Character_BP'", category: 'medium', image: '/dinos/ankylo.png' },
  { name: 'Doedicurus', blueprintId: 'Doed_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Doedicurus/Doed_Character_BP.Doed_Character_BP'", category: 'medium', image: '/dinos/doed.png' },
  { name: 'Beaver', blueprintId: 'Beaver_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Beaver/Beaver_Character_BP.Beaver_Character_BP'", category: 'medium', image: '/dinos/beaver.png' },
  { name: 'Direwolf', blueprintId: 'Direwolf_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Direwolf/Direwolf_Character_BP.Direwolf_Character_BP'", category: 'medium', image: '/dinos/direwolf.png' },
  { name: 'Sabertooth', blueprintId: 'Saber_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Saber/Saber_Character_BP.Saber_Character_BP'", category: 'medium', image: '/dinos/saber.png' },
  { name: 'Baryonyx', blueprintId: 'Baryonyx_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Baryonyx/Baryonyx_Character_BP.Baryonyx_Character_BP'", category: 'medium', image: '/dinos/baryonyx.png' },
  { name: 'Terror Bird', blueprintId: 'TerrorBird_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/TerrorBird/TerrorBird_Character_BP.TerrorBird_Character_BP'", category: 'medium', image: '/dinos/terrorbird.png' },
  { name: 'Kaprosuchus', blueprintId: 'Kaprosuchus_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Kaprosuchus/Kaprosuchus_Character_BP.Kaprosuchus_Character_BP'", category: 'medium', image: '/dinos/kapro.png' },
  { name: 'Sarco', blueprintId: 'Sarco_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Sarco/Sarco_Character_BP.Sarco_Character_BP'", category: 'medium', image: '/dinos/sarco.png' },
  { name: 'Toad (Beelzebufo)', blueprintId: 'Toad_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Toad/Toad_Character_BP.Toad_Character_BP'", category: 'medium', image: '/dinos/toad.png' },
  { name: 'Dimetrodon', blueprintId: 'Dimetro_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Dimetrodon/Dimetro_Character_BP.Dimetro_Character_BP'", category: 'medium', image: '/dinos/dimetro.png' },
  { name: 'Equus', blueprintId: 'Equus_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Equus/Equus_Character_BP.Equus_Character_BP'", category: 'medium', image: '/dinos/equus.png' },
  { name: 'Hesperornis', blueprintId: 'Hesperornis_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Hesperornis/Hesperornis_Character_BP.Hesperornis_Character_BP'", category: 'medium', image: '/dinos/hesperornis.png' },
  { name: 'Pelagornis', blueprintId: 'Pela_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Pelagornis/Pela_Character_BP.Pela_Character_BP'", category: 'medium', image: '/dinos/pela.png' },
  { name: 'Diplocaulus', blueprintId: 'Diplocaulus_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Diplocaulus/Diplocaulus_Character_BP.Diplocaulus_Character_BP'", category: 'medium', image: '/dinos/diplocaulus.png' },
  { name: 'Megalosaurus (Stag)', blueprintId: 'Stag_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Stag/Stag_Character_BP.Stag_Character_BP'", category: 'medium', image: '/dinos/stag.png' },
  { name: 'Dolphin (Ichthyosaurus)', blueprintId: 'Dolphin_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Dolphin/Dolphin_Character_BP.Dolphin_Character_BP'", category: 'water', image: '/dinos/dolphin.png' },
  { name: 'Spindles', blueprintId: 'Spindles_Character_BP', blueprint: "Blueprint'/Game/Extinction/Dinos/Spindles/Spindles_Character_BP.Spindles_Character_BP'", category: 'extinction', image: '/dinos/spindles.png' },
  { name: 'Desmodus', blueprintId: 'Desmodus_Character_BP', blueprint: "Blueprint'/Game/Fjordur/Dinos/Desmodus/Desmodus_Character_BP.Desmodus_Character_BP'", category: 'fjordur', image: '/dinos/desmodus.png' },
  { name: 'Angel Fox', blueprintId: 'AngelFox_Character_BP', blueprint: "Blueprint'/Game/LostColony/Dinos/AngelFox/AngelFox_Character_BP.AngelFox_Character_BP'", category: 'lostcolony', image: '/dinos/angelfox.png' },
  { name: 'Shoulder Dragon', blueprintId: 'ShoulderDragon_Character_BP', blueprint: "Blueprint'/Game/ASA/Dinos/ShoulderDragon/ShoulderDragon_Character_BP.ShoulderDragon_Character_BP'", category: 'asa', image: '/dinos/shoulderdragon.png' },

  // Tier 3 - Zor
  { name: 'T-Rex', blueprintId: 'Rex_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Rex/Rex_Character_BP.Rex_Character_BP'", category: 'hard', image: '/dinos/rex.png' },
  { name: 'Tek Rex', blueprintId: 'BionicRex_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Rex/BionicRex_Character_BP.BionicRex_Character_BP'", category: 'tek', image: '/dinos/tek_rex.png' },
  { name: 'Giganotosaurus', blueprintId: 'Gigant_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Giganotosaurus/Gigant_Character_BP.Gigant_Character_BP'", category: 'hard', image: '/dinos/giga.png' },
  { name: 'Tek Giga', blueprintId: 'BionicGigant_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Giganotosaurus/BionicGigant_Character_BP.BionicGigant_Character_BP'", category: 'tek', image: '/dinos/tek_giga.png' },
  { name: 'Spinosaurus', blueprintId: 'Spino_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Spino/Spino_Character_BP.Spino_Character_BP'", category: 'hard', image: '/dinos/spino.png' },
  { name: 'Allosaurus', blueprintId: 'Allo_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Allosaurus/Allo_Character_BP.Allo_Character_BP'", category: 'hard', image: '/dinos/allo.png' },
  { name: 'Yutyrannus', blueprintId: 'Yutyrannus_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Yutyrannus/Yutyrannus_Character_BP.Yutyrannus_Character_BP'", category: 'hard', image: '/dinos/yuty.png' },
  { name: 'Quetzal', blueprintId: 'Quetz_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Quetzalcoatlus/Quetz_Character_BP.Quetz_Character_BP'", category: 'hard', image: '/dinos/quetz.png' },
  { name: 'Tek Quetzal', blueprintId: 'BionicQuetz_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Quetzalcoatlus/BionicQuetz_Character_BP.BionicQuetz_Character_BP'", category: 'tek', image: '/dinos/tek_quetz.png' },
  { name: 'Griffin', blueprintId: 'Griffin_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Griffin/Griffin_Character_BP.Griffin_Character_BP'", category: 'hard', image: '/dinos/griffin.png' },
  { name: 'Snow Owl', blueprintId: 'Owl_Character_BP', blueprint: "Blueprint'/Game/Extinction/Dinos/Owl/Owl_Character_BP.Owl_Character_BP'", category: 'extinction', image: '/dinos/owl.png' },
  { name: 'Megatherium', blueprintId: 'Megatherium_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Megatherium/Megatherium_Character_BP.Megatherium_Character_BP'", category: 'hard', image: '/dinos/mega.png' },
  { name: 'Mammoth', blueprintId: 'Mammoth_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Mammoth/Mammoth_Character_BP.Mammoth_Character_BP'", category: 'hard', image: '/dinos/mammoth.png' },
  { name: 'Direbear', blueprintId: 'Direbear_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Direbear/Direbear_Character_BP.Direbear_Character_BP'", category: 'hard', image: '/dinos/direbear.png' },
  { name: 'Procoptodon', blueprintId: 'Procoptodon_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Procoptodon/Procoptodon_Character_BP.Procoptodon_Character_BP'", category: 'hard', image: '/dinos/procoptodon.png' },
  { name: 'Gasbags', blueprintId: 'GasBags_Character_BP', blueprint: "Blueprint'/Game/Extinction/Dinos/GasBag/GasBags_Character_BP.GasBags_Character_BP'", category: 'extinction', image: '/dinos/gasbags.png' },
  { name: 'Carcharodontosaurus', blueprintId: 'Carcha_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Carcharodontosaurus/Carcha_Character_BP.Carcha_Character_BP'", category: 'hard', image: '/dinos/carcha.png' },
  { name: 'Ice Jumper (Managarmr)', blueprintId: 'IceJumper_Character_BP', blueprint: "Blueprint'/Game/Extinction/Dinos/IceJumper/IceJumper_Character_BP.IceJumper_Character_BP'", category: 'extinction', image: '/dinos/mana.png' },
  { name: 'Fire Lion (Dinopithecus)', blueprintId: 'FireLion_Character_BP', blueprint: "Blueprint'/Game/ASA/Dinos/FireLion/FireLion_Character_BP.FireLion_Character_BP'", category: 'asa', image: '/dinos/firelion.png' },
  { name: 'Snow Dragon', blueprintId: 'SnowDragon_Character_BP', blueprint: "Blueprint'/Game/LostColony/Dinos/SnowDragon/SnowDragon_Character_BP.SnowDragon_Character_BP'", category: 'lostcolony', image: '/dinos/snowdragon.png' },
  { name: 'Snow Monster', blueprintId: 'SnowMonster_Character_BP', blueprint: "Blueprint'/Game/LostColony/Dinos/SnowMonster/SnowMonster_Character_BP.SnowMonster_Character_BP'", category: 'lostcolony', image: '/dinos/snowmonster.png' },

  // Su dinozorları
  { name: 'Plesiosaur', blueprintId: 'Plesiosaur_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Plesiosaur/Plesiosaur_Character_BP.Plesiosaur_Character_BP'", category: 'water', image: '/dinos/plesi.png' },
  { name: 'Mosasaurus', blueprintId: 'Mosa_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Mosasaurus/Mosa_Character_BP.Mosa_Character_BP'", category: 'water', image: '/dinos/mosa.png' },
  { name: 'Megalodon', blueprintId: 'Megalodon_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Megalodon/Megalodon_Character_BP.Megalodon_Character_BP'", category: 'water', image: '/dinos/megalodon.png' },
  { name: 'Tusoteuthis', blueprintId: 'Tusoteuthis_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Tusoteuthis/Tusoteuthis_Character_BP.Tusoteuthis_Character_BP'", category: 'water', image: '/dinos/tuso.png' },
  { name: 'Dunkleosteus', blueprintId: 'Dunkle_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Dunkleosteus/Dunkle_Character_BP.Dunkle_Character_BP'", category: 'water', image: '/dinos/dunkle.png' },
  { name: 'Basilosaurus', blueprintId: 'Basilosaurus_Character_BP', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Basilosaurus/Basilosaurus_Character_BP.Basilosaurus_Character_BP'", category: 'water', image: '/dinos/basilo.png' },

  // Aberration
  { name: 'Mole Rat (Roll Rat)', blueprintId: 'MoleRat_Character_BP', blueprint: "Blueprint'/Game/Aberration/Dinos/MoleRat/MoleRat_Character_BP.MoleRat_Character_BP'", category: 'aberration', image: '/dinos/rollrat.png' },

  // Boss Dinozorları
  { name: 'Spider Boss (Broodmother)', blueprintId: 'SpiderL_Character_BP', blueprint: 'SpiderL_Character_BP', category: 'boss', image: '/dinos/broodmother.png' },
  { name: 'Gorilla Boss (Megapithecus)', blueprintId: 'Gorilla_Character_BP', blueprint: 'Gorilla_Character_BP', category: 'boss', image: '/dinos/megapithecus.png' },
  { name: 'Dragon Boss', blueprintId: 'Dragon_Character_BP_Boss', blueprint: 'Dragon_Character_BP_Boss', category: 'boss', image: '/dinos/dragon.png' },
  { name: 'Overseer', blueprintId: 'EndBoss_Character', blueprint: 'EndBoss_Character', category: 'boss', image: '/dinos/overseer.png' },
  { name: 'Manticore', blueprintId: 'Manticore_Character_BP', blueprint: 'Manticore_Character_BP', category: 'boss', image: '/dinos/manticore.png' },
  { name: 'Rockwell', blueprintId: 'Rockwell_Character_BP', blueprint: 'Rockwell_Character_BP', category: 'boss', image: '/dinos/rockwell.png' },
  { name: 'Master Controller', blueprintId: 'VRMainBoss_Character', blueprint: 'VRMainBoss_Character', category: 'boss', image: '/dinos/master_controller.png' },
  { name: 'Crystal Wyvern Queen', blueprintId: 'CrystalWyvern_Character_BP', blueprint: 'CrystalWyvern_Character_BP', category: 'boss', image: '/dinos/crystal_queen.png' },
  { name: 'Dinopithecus King', blueprintId: 'BossDinopithecus_Character_BP', blueprint: 'BossDinopithecus_Character_BP', category: 'boss', image: '/dinos/dinopithecus_king.png' },
  { name: 'Fenrir', blueprintId: 'Fenrir_Character_BP_Boss', blueprint: 'Fenrir_Character_BP_Boss', category: 'boss', image: '/dinos/fenrir.png' },
];

// Itemlar
export const ITEMS = [
  // Kaynaklar
  { name: 'Metal Ingot', blueprintId: 'PrimalItemResource_MetalIngot', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_MetalIngot.PrimalItemResource_MetalIngot'", category: 'resource', image: '/items/metal_ingot.png' },
  { name: 'Electronics', blueprintId: 'PrimalItemResource_Electronics', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Electronics.PrimalItemResource_Electronics'", category: 'resource', image: '/items/electronics.png' },
  { name: 'Polymer', blueprintId: 'PrimalItemResource_Polymer', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Polymer.PrimalItemResource_Polymer'", category: 'resource', image: '/items/polymer.png' },
  { name: 'Organic Polymer', blueprintId: 'PrimalItemResource_Polymer_Organic', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Polymer_Organic.PrimalItemResource_Polymer_Organic'", category: 'resource', image: '/items/organic_polymer.png' },
  { name: 'Cementing Paste', blueprintId: 'PrimalItemResource_ChitinPaste', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_ChitinPaste.PrimalItemResource_ChitinPaste'", category: 'resource', image: '/items/cementing_paste.png' },
  { name: 'Gunpowder', blueprintId: 'PrimalItemResource_Gunpowder', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Gunpowder.PrimalItemResource_Gunpowder'", category: 'resource', image: '/items/gunpowder.png' },
  { name: 'Crystal', blueprintId: 'PrimalItemResource_Crystal', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Crystal.PrimalItemResource_Crystal'", category: 'resource', image: '/items/crystal.png' },
  { name: 'Obsidian', blueprintId: 'PrimalItemResource_Obsidian', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Obsidian.PrimalItemResource_Obsidian'", category: 'resource', image: '/items/obsidian.png' },
  { name: 'Silica Pearls', blueprintId: 'PrimalItemResource_Silicon', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Silicon.PrimalItemResource_Silicon'", category: 'resource', image: '/items/silica_pearls.png' },
  { name: 'Black Pearl', blueprintId: 'PrimalItemResource_BlackPearl', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_BlackPearl.PrimalItemResource_BlackPearl'", category: 'resource', image: '/items/black_pearl.png' },
  { name: 'Element', blueprintId: 'PrimalItemResource_Element', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Element.PrimalItemResource_Element'", category: 'resource', image: '/items/element.png' },
  { name: 'Element Shard', blueprintId: 'PrimalItemResource_ElementShard', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_ElementShard.PrimalItemResource_ElementShard'", category: 'resource', image: '/items/element_shard.png' },
  { name: 'Gasoline', blueprintId: 'PrimalItemResource_Gasoline', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Gasoline.PrimalItemResource_Gasoline'", category: 'resource', image: '/items/gasoline.png' },
  { name: 'Sparkpowder', blueprintId: 'PrimalItemResource_Sparkpowder', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Sparkpowder.PrimalItemResource_Sparkpowder'", category: 'resource', image: '/items/sparkpowder.png' },
  { name: 'Charcoal', blueprintId: 'PrimalItemResource_Charcoal', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Charcoal.PrimalItemResource_Charcoal'", category: 'resource', image: '/items/charcoal.png' },
  { name: 'Wood', blueprintId: 'PrimalItemResource_Wood', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Wood.PrimalItemResource_Wood'", category: 'resource', image: '/items/wood.png' },
  { name: 'Thatch', blueprintId: 'PrimalItemResource_Thatch', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Thatch.PrimalItemResource_Thatch'", category: 'resource', image: '/items/thatch.png' },
  { name: 'Stone', blueprintId: 'PrimalItemResource_Stone', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Stone.PrimalItemResource_Stone'", category: 'resource', image: '/items/stone.png' },
  { name: 'Fiber', blueprintId: 'PrimalItemResource_Fibers', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Fibers.PrimalItemResource_Fibers'", category: 'resource', image: '/items/fiber.png' },
  { name: 'Metal', blueprintId: 'PrimalItemResource_Metal', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Metal.PrimalItemResource_Metal'", category: 'resource', image: '/items/metal.png' },
  { name: 'Flint', blueprintId: 'PrimalItemResource_Flint', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Flint.PrimalItemResource_Flint'", category: 'resource', image: '/items/flint.png' },
  { name: 'Hide', blueprintId: 'PrimalItemResource_Hide', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Hide.PrimalItemResource_Hide'", category: 'resource', image: '/items/hide.png' },
  { name: 'Pelt', blueprintId: 'PrimalItemResource_Pelt', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Pelt.PrimalItemResource_Pelt'", category: 'resource', image: '/items/pelt.png' },
  { name: 'Chitin', blueprintId: 'PrimalItemResource_Chitin', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Chitin.PrimalItemResource_Chitin'", category: 'resource', image: '/items/chitin.png' },
  { name: 'Keratin', blueprintId: 'PrimalItemResource_Keratin', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Keratin.PrimalItemResource_Keratin'", category: 'resource', image: '/items/keratin.png' },
  { name: 'Squid Oil', blueprintId: 'PrimalItemResource_SquidOil', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Tusoteuthis/PrimalItemResource_SquidOil.PrimalItemResource_SquidOil'", category: 'resource', image: '/items/squid_oil.png' },
  { name: 'Rare Mushroom', blueprintId: 'PrimalItemResource_RareMushroom', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_RareMushroom.PrimalItemResource_RareMushroom'", category: 'resource', image: '/items/rare_mushroom.png' },
  { name: 'Raw Salt', blueprintId: 'PrimalItemResource_RawSalt', blueprint: "Blueprint'/Game/ScorchedEarth/CoreBlueprints/Resources/PrimalItemResource_RawSalt.PrimalItemResource_RawSalt'", category: 'resource', image: '/items/raw_salt.png' },
  { name: 'Sap', blueprintId: 'PrimalItemResource_Sap', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Sap.PrimalItemResource_Sap'", category: 'resource', image: '/items/sap.png' },
  { name: 'Achatina Paste', blueprintId: 'PrimalItemResource_SnailPaste', blueprint: "Blueprint'/Game/PrimalEarth/Dinos/Achatina/PrimalItemResource_SnailPaste.PrimalItemResource_SnailPaste'", category: 'resource', image: '/items/achatina_paste.png' },
  { name: 'Absorbent Substrate', blueprintId: 'PrimalItemResource_SubstrateAbsorbent', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_SubstrateAbsorbent.PrimalItemResource_SubstrateAbsorbent'", category: 'resource', image: '/items/absorbent.png' },

  // Silahlar
  { name: 'Pike', blueprintId: 'PrimalItem_WeaponPike', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponPike.PrimalItem_WeaponPike'", category: 'weapon', image: '/items/pike.png' },
  { name: 'Bow', blueprintId: 'PrimalItem_WeaponBow', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponBow.PrimalItem_WeaponBow'", category: 'weapon', image: '/items/bow.png' },
  { name: 'Crossbow', blueprintId: 'PrimalItem_WeaponCrossbow', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponCrossbow.PrimalItem_WeaponCrossbow'", category: 'weapon', image: '/items/crossbow.png' },
  { name: 'Compound Bow', blueprintId: 'PrimalItem_WeaponCompoundBow', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponCompoundBow.PrimalItem_WeaponCompoundBow'", category: 'weapon', image: '/items/compound_bow.png' },
  { name: 'Simple Pistol', blueprintId: 'PrimalItem_WeaponGun', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponGun.PrimalItem_WeaponGun'", category: 'weapon', image: '/items/simple_pistol.png' },
  { name: 'Fabricated Pistol', blueprintId: 'PrimalItem_WeaponMachinedPistol', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponMachinedPistol.PrimalItem_WeaponMachinedPistol'", category: 'weapon', image: '/items/fabricated_pistol.png' },
  { name: 'Longneck Rifle', blueprintId: 'PrimalItem_WeaponOneShotRifle', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponOneShotRifle.PrimalItem_WeaponOneShotRifle'", category: 'weapon', image: '/items/longneck.png' },
  { name: 'Assault Rifle', blueprintId: 'PrimalItem_WeaponRifle', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponRifle.PrimalItem_WeaponRifle'", category: 'weapon', image: '/items/assault_rifle.png' },
  { name: 'Fabricated Sniper', blueprintId: 'PrimalItem_WeaponMachinedSniper', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponMachinedSniper.PrimalItem_WeaponMachinedSniper'", category: 'weapon', image: '/items/fab_sniper.png' },
  { name: 'Pump Shotgun', blueprintId: 'PrimalItem_WeaponMachinedShotgun', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponMachinedShotgun.PrimalItem_WeaponMachinedShotgun'", category: 'weapon', image: '/items/pump_shotgun.png' },
  { name: 'Rocket Launcher', blueprintId: 'PrimalItem_WeaponRocketLauncher', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponRocketLauncher.PrimalItem_WeaponRocketLauncher'", category: 'weapon', image: '/items/rocket_launcher.png' },
  { name: 'Metal Hatchet', blueprintId: 'PrimalItem_WeaponMetalHatchet', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponMetalHatchet.PrimalItem_WeaponMetalHatchet'", category: 'weapon', image: '/items/metal_hatchet.png' },
  { name: 'Metal Pick', blueprintId: 'PrimalItem_WeaponMetalPick', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponMetalPick.PrimalItem_WeaponMetalPick'", category: 'weapon', image: '/items/metal_pick.png' },
  { name: 'GPS', blueprintId: 'PrimalItem_WeaponGPS', blueprint: "Blueprint'/Game/PrimalEarth/Test/PrimalItem_WeaponGPS.PrimalItem_WeaponGPS'", category: 'tool', image: '/items/gps.png' },
  { name: 'Spyglass', blueprintId: 'PrimalItem_WeaponSpyglass', blueprint: "Blueprint'/Game/PrimalEarth/Test/PrimalItem_WeaponSpyglass.PrimalItem_WeaponSpyglass'", category: 'tool', image: '/items/spyglass.png' },

  // Tek Silahlar
  { name: 'Tek Rifle', blueprintId: 'PrimalItem_TekRifle', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_TekRifle.PrimalItem_TekRifle'", category: 'tek', image: '/items/tek_rifle.png' },
  { name: 'Tek Sword', blueprintId: 'PrimalItem_WeaponTekSword', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponTekSword.PrimalItem_WeaponTekSword'", category: 'tek', image: '/items/tek_sword.png' },
  { name: 'Tek Sniper', blueprintId: 'PrimalItem_TekSniper', blueprint: "Blueprint'/Game/Aberration/WeaponTekSniper/PrimalItem_TekSniper.PrimalItem_TekSniper'", category: 'tek', image: '/items/tek_sniper.png' },
  { name: 'Tek Grenade Launcher', blueprintId: 'PrimalItem_WeaponTekGrenadeLauncher', blueprint: "Blueprint'/Game/Genesis/Weapons/TekGrenadeLauncher/PrimalItem_WeaponTekGrenadeLauncher.PrimalItem_WeaponTekGrenadeLauncher'", category: 'tek', image: '/items/tek_grenade_launcher.png' },
  { name: 'Tek Grenade', blueprintId: 'PrimalItem_TekGrenade', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_TekGrenade.PrimalItem_TekGrenade'", category: 'tek', image: '/items/tek_grenade.png' },
  { name: 'Tek Shield', blueprintId: 'PrimalItemArmor_ShieldTek', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Shields/PrimalItemArmor_ShieldTek.PrimalItemArmor_ShieldTek'", category: 'tek', image: '/items/tek_shield.png' },

  // Mühimmat
  { name: 'Tranq Arrow', blueprintId: 'PrimalItemAmmo_ArrowTranq', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItemAmmo_ArrowTranq.PrimalItemAmmo_ArrowTranq'", category: 'ammo', image: '/items/tranq_arrow.png' },
  { name: 'Tranq Dart', blueprintId: 'PrimalItemAmmo_TranqDart', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItemAmmo_TranqDart.PrimalItemAmmo_TranqDart'", category: 'ammo', image: '/items/tranq_dart.png' },
  { name: 'Simple Rifle Ammo', blueprintId: 'PrimalItemAmmo_SimpleRifleBullet', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItemAmmo_SimpleRifleBullet.PrimalItemAmmo_SimpleRifleBullet'", category: 'ammo', image: '/items/simple_rifle_ammo.png' },
  { name: 'Advanced Rifle Ammo', blueprintId: 'PrimalItemAmmo_AdvancedRifleBullet', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItemAmmo_AdvancedRifleBullet.PrimalItemAmmo_AdvancedRifleBullet'", category: 'ammo', image: '/items/advanced_rifle_ammo.png' },
  { name: 'Shotgun Ammo', blueprintId: 'PrimalItemAmmo_SimpleShotgunBullet', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItemAmmo_SimpleShotgunBullet.PrimalItemAmmo_SimpleShotgunBullet'", category: 'ammo', image: '/items/shotgun_ammo.png' },
  { name: 'C4 Charge', blueprintId: 'PrimalItemC4Ammo', blueprint: "Blueprint'/Game/PrimalEarth/Test/PrimalItemC4Ammo.PrimalItemC4Ammo'", category: 'ammo', image: '/items/c4.png' },

  // Zırhlar - Chitin
  { name: 'Chitin Helmet', blueprintId: 'PrimalItemArmor_ChitinHelmet', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Chitin/PrimalItemArmor_ChitinHelmet.PrimalItemArmor_ChitinHelmet'", category: 'armor', image: '/items/chitin_helmet.png' },
  { name: 'Chitin Chestpiece', blueprintId: 'PrimalItemArmor_ChitinShirt', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Chitin/PrimalItemArmor_ChitinShirt.PrimalItemArmor_ChitinShirt'", category: 'armor', image: '/items/chitin_chest.png' },
  { name: 'Chitin Leggings', blueprintId: 'PrimalItemArmor_ChitinPants', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Chitin/PrimalItemArmor_ChitinPants.PrimalItemArmor_ChitinPants'", category: 'armor', image: '/items/chitin_pants.png' },
  { name: 'Chitin Boots', blueprintId: 'PrimalItemArmor_ChitinBoots', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Chitin/PrimalItemArmor_ChitinBoots.PrimalItemArmor_ChitinBoots'", category: 'armor', image: '/items/chitin_boots.png' },

  // Zırhlar - Metal
  { name: 'Flak Helmet', blueprintId: 'PrimalItemArmor_MetalHelmet', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Metal/PrimalItemArmor_MetalHelmet.PrimalItemArmor_MetalHelmet'", category: 'armor', image: '/items/flak_helmet.png' },
  { name: 'Flak Chestpiece', blueprintId: 'PrimalItemArmor_MetalShirt', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Metal/PrimalItemArmor_MetalShirt.PrimalItemArmor_MetalShirt'", category: 'armor', image: '/items/flak_chest.png' },
  { name: 'Flak Leggings', blueprintId: 'PrimalItemArmor_MetalPants', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Metal/PrimalItemArmor_MetalPants.PrimalItemArmor_MetalPants'", category: 'armor', image: '/items/flak_pants.png' },
  { name: 'Flak Boots', blueprintId: 'PrimalItemArmor_MetalBoots', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Metal/PrimalItemArmor_MetalBoots.PrimalItemArmor_MetalBoots'", category: 'armor', image: '/items/flak_boots.png' },

  // Zırhlar - Riot
  { name: 'Riot Helmet', blueprintId: 'PrimalItemArmor_RiotHelmet', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Riot/PrimalItemArmor_RiotHelmet.PrimalItemArmor_RiotHelmet'", category: 'armor', image: '/items/riot_helmet.png' },
  { name: 'Riot Chestpiece', blueprintId: 'PrimalItemArmor_RiotShirt', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Riot/PrimalItemArmor_RiotShirt.PrimalItemArmor_RiotShirt'", category: 'armor', image: '/items/riot_chest.png' },
  { name: 'Riot Leggings', blueprintId: 'PrimalItemArmor_RiotPants', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Riot/PrimalItemArmor_RiotPants.PrimalItemArmor_RiotPants'", category: 'armor', image: '/items/riot_pants.png' },
  { name: 'Riot Boots', blueprintId: 'PrimalItemArmor_RiotBoots', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Riot/PrimalItemArmor_RiotBoots.PrimalItemArmor_RiotBoots'", category: 'armor', image: '/items/riot_boots.png' },

  // Tek Zırh
  { name: 'Tek Helmet', blueprintId: 'PrimalItemArmor_TekHelmet', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/TEK/PrimalItemArmor_TekHelmet.PrimalItemArmor_TekHelmet'", category: 'tek', image: '/items/tek_helmet.png' },
  { name: 'Tek Chestpiece', blueprintId: 'PrimalItemArmor_TekShirt', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/TEK/PrimalItemArmor_TekShirt.PrimalItemArmor_TekShirt'", category: 'tek', image: '/items/tek_chest.png' },
  { name: 'Tek Leggings', blueprintId: 'PrimalItemArmor_TekPants', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/TEK/PrimalItemArmor_TekPants.PrimalItemArmor_TekPants'", category: 'tek', image: '/items/tek_pants.png' },
  { name: 'Tek Boots', blueprintId: 'PrimalItemArmor_TekBoots', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/TEK/PrimalItemArmor_TekBoots.PrimalItemArmor_TekBoots'", category: 'tek', image: '/items/tek_boots.png' },

  // Hazard Suit
  { name: 'Hazard Suit Helmet', blueprintId: 'PrimalItemArmor_HazardSuitHelmet', blueprint: "Blueprint'/Game/Aberration/CoreBlueprints/Items/Armor/HazardSuit/PrimalItemArmor_HazardSuitHelmet.PrimalItemArmor_HazardSuitHelmet'", category: 'armor', image: '/items/hazard_helmet.png' },
  { name: 'Hazard Suit Shirt', blueprintId: 'PrimalItemArmor_HazardSuitShirt', blueprint: "Blueprint'/Game/Aberration/CoreBlueprints/Items/Armor/HazardSuit/PrimalItemArmor_HazardSuitShirt.PrimalItemArmor_HazardSuitShirt'", category: 'armor', image: '/items/hazard_chest.png' },
  { name: 'Hazard Suit Gloves', blueprintId: 'PrimalItemArmor_HazardSuitGloves', blueprint: "Blueprint'/Game/Aberration/CoreBlueprints/Items/Armor/HazardSuit/PrimalItemArmor_HazardSuitGloves.PrimalItemArmor_HazardSuitGloves'", category: 'armor', image: '/items/hazard_gloves.png' },
  { name: 'Hazard Suit Pants', blueprintId: 'PrimalItemArmor_HazardSuitPants', blueprint: "Blueprint'/Game/Aberration/CoreBlueprints/Items/Armor/HazardSuit/PrimalItemArmor_HazardSuitPants.PrimalItemArmor_HazardSuitPants'", category: 'armor', image: '/items/hazard_pants.png' },
  { name: 'Hazard Suit Boots', blueprintId: 'PrimalItemArmor_HazardSuitBoots', blueprint: "Blueprint'/Game/Aberration/CoreBlueprints/Items/Armor/HazardSuit/PrimalItemArmor_HazardSuitBoots.PrimalItemArmor_HazardSuitBoots'", category: 'armor', image: '/items/hazard_boots.png' },

  // Ghillie
  { name: 'Ghillie Mask', blueprintId: 'PrimalItemArmor_GhillieHelmet', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Ghillie/PrimalItemArmor_GhillieHelmet.PrimalItemArmor_GhillieHelmet'", category: 'armor', image: '/items/ghillie_mask.png' },
  { name: 'Ghillie Chestpiece', blueprintId: 'PrimalItemArmor_GhillieShirt', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Ghillie/PrimalItemArmor_GhillieShirt.PrimalItemArmor_GhillieShirt'", category: 'armor', image: '/items/ghillie_chest.png' },
  { name: 'Ghillie Gauntlets', blueprintId: 'PrimalItemArmor_GhillieGloves', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Ghillie/PrimalItemArmor_GhillieGloves.PrimalItemArmor_GhillieGloves'", category: 'armor', image: '/items/ghillie_gloves.png' },
  { name: 'Ghillie Leggings', blueprintId: 'PrimalItemArmor_GhilliePants', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Ghillie/PrimalItemArmor_GhilliePants.PrimalItemArmor_GhilliePants'", category: 'armor', image: '/items/ghillie_pants.png' },
  { name: 'Ghillie Boots', blueprintId: 'PrimalItemArmor_GhillieBoots', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Ghillie/PrimalItemArmor_GhillieBoots.PrimalItemArmor_GhillieBoots'", category: 'armor', image: '/items/ghillie_boots.png' },

  // Scuba
  { name: 'Scuba Mask', blueprintId: 'PrimalItemArmor_ScubaHelmet_Goggles', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/SCUBA/PrimalItemArmor_ScubaHelmet_Goggles.PrimalItemArmor_ScubaHelmet_Goggles'", category: 'armor', image: '/items/scuba_mask.png' },
  { name: 'Scuba Tank', blueprintId: 'PrimalItemArmor_ScubaShirt_SuitWithTank', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/SCUBA/PrimalItemArmor_ScubaShirt_SuitWithTank.PrimalItemArmor_ScubaShirt_SuitWithTank'", category: 'armor', image: '/items/scuba_tank.png' },
  { name: 'Scuba Flippers', blueprintId: 'PrimalItemArmor_ScubaBoots_Flippers', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/SCUBA/PrimalItemArmor_ScubaBoots_Flippers.PrimalItemArmor_ScubaBoots_Flippers'", category: 'armor', image: '/items/scuba_flippers.png' },
  { name: 'Gas Mask', blueprintId: 'PrimalItemArmor_GasMask', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/SCUBA/PrimalItemArmor_GasMask.PrimalItemArmor_GasMask'", category: 'armor', image: '/items/gas_mask.png' },

  // Yapılar
  { name: 'Cryopod', blueprintId: 'PrimalItem_WeaponEmptyCryopod', blueprint: "Blueprint'/Game/Extinction/CoreBlueprints/Weapons/PrimalItem_WeaponEmptyCryopod.PrimalItem_WeaponEmptyCryopod'", category: 'structure', image: '/items/cryopod.png' },
  { name: 'Cryofridge', blueprintId: 'PrimalItemStructure_CryoFridge', blueprint: "Blueprint'/Game/Extinction/CoreBlueprints/Items/PrimalItemStructure_CryoFridge.PrimalItemStructure_CryoFridge'", category: 'structure', image: '/items/cryofridge.png' },
  { name: 'Heavy Turret', blueprintId: 'PrimalItemStructure_HeavyTurret', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_HeavyTurret.PrimalItemStructure_HeavyTurret'", category: 'structure', image: '/items/heavy_turret.png' },
  { name: 'Tek Turret', blueprintId: 'PrimalItemStructure_TurretTek', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_TurretTek.PrimalItemStructure_TurretTek'", category: 'tek', image: '/items/tek_turret.png' },
  { name: 'Industrial Forge', blueprintId: 'PrimalItemStructure_IndustrialForge', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_IndustrialForge.PrimalItemStructure_IndustrialForge'", category: 'structure', image: '/items/industrial_forge.png' },
  { name: 'Industrial Cooker', blueprintId: 'PrimalItemStructure_IndustrialCookingPot', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_IndustrialCookingPot.PrimalItemStructure_IndustrialCookingPot'", category: 'structure', image: '/items/industrial_cooker.png' },
  { name: 'Industrial Grinder', blueprintId: 'PrimalItemStructure_Grinder', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_Grinder.PrimalItemStructure_Grinder'", category: 'structure', image: '/items/grinder.png' },
  { name: 'Vault', blueprintId: 'PrimalItemStructure_StorageBox_Huge', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_StorageBox_Huge.PrimalItemStructure_StorageBox_Huge'", category: 'structure', image: '/items/vault.png' },
  { name: 'Tek Generator', blueprintId: 'PrimalItemStructure_TekGenerator', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_TekGenerator.PrimalItemStructure_TekGenerator'", category: 'tek', image: '/items/tek_generator.png' },
  { name: 'Tek Replicator', blueprintId: 'PrimalItemStructure_TekReplicator', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_TekReplicator.PrimalItemStructure_TekReplicator'", category: 'tek', image: '/items/tek_replicator.png' },
  { name: 'Tek Transmitter', blueprintId: 'PrimalItemStructure_TekTransmitter', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_TekTransmitter.PrimalItemStructure_TekTransmitter'", category: 'tek', image: '/items/tek_transmitter.png' },
  { name: 'Tek Trough', blueprintId: 'PrimalItemStructure_TekTrough', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_TekTrough.PrimalItemStructure_TekTrough'", category: 'tek', image: '/items/tek_trough.png' },

  // Tüketilebilirler
  { name: 'Cooked Prime Meat', blueprintId: 'PrimalItemConsumable_CookedPrimeMeat', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Consumables/PrimalItemConsumable_CookedPrimeMeat.PrimalItemConsumable_CookedPrimeMeat'", category: 'consumable', image: '/items/cooked_prime.png' },
  { name: 'Stimulant', blueprintId: 'PrimalItemConsumable_Stimulant', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Consumables/PrimalItemConsumable_Stimulant.PrimalItemConsumable_Stimulant'", category: 'consumable', image: '/items/stimulant.png' },
  { name: 'Enduro Stew', blueprintId: 'PrimalItemConsumable_Soup_EnduroStew', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Consumables/PrimalItemConsumable_Soup_EnduroStew.PrimalItemConsumable_Soup_EnduroStew'", category: 'consumable', image: '/items/enduro_stew.png' },
  { name: 'Medical Brew', blueprintId: 'PrimalItemConsumable_HealSoup', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Consumables/PrimalItemConsumable_HealSoup.PrimalItemConsumable_HealSoup'", category: 'consumable', image: '/items/medical_brew.png' },
  { name: 'Antidote', blueprintId: 'PrimalItemConsumable_CureLow', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Consumables/BaseBPs/PrimalItemConsumable_CureLow.PrimalItemConsumable_CureLow'", category: 'consumable', image: '/items/antidote.png' },
  { name: 'Mindwipe Tonic', blueprintId: 'PrimalItemConsumableRespecSoup', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Consumables/BaseBPs/PrimalItemConsumableRespecSoup.PrimalItemConsumableRespecSoup'", category: 'consumable', image: '/items/mindwipe.png' },
  { name: 'Extraordinary Kibble', blueprintId: 'PrimalItemConsumable_Kibble_Base_Special', blueprint: "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Consumables/PrimalItemConsumable_Kibble_Base_Special.PrimalItemConsumable_Kibble_Base_Special'", category: 'consumable', image: '/items/extraordinary_kibble.png' },
];

// Kategoriler
export const CATEGORIES = {
  dino: [
    { id: 'all', name: 'Tümü' },
    { id: 'easy', name: 'Kolay' },
    { id: 'medium', name: 'Orta' },
    { id: 'hard', name: 'Zor' },
    { id: 'water', name: 'Su' },
    { id: 'tek', name: 'Tek' },
    { id: 'boss', name: 'Boss' },
    { id: 'scorched', name: 'Scorched Earth' },
    { id: 'aberration', name: 'Aberration' },
    { id: 'extinction', name: 'Extinction' },
    { id: 'fjordur', name: 'Fjordur' },
    { id: 'lostcolony', name: 'Lost Colony' },
    { id: 'asa', name: 'ASA' },
  ],
  item: [
    { id: 'all', name: 'Tümü' },
    { id: 'resource', name: 'Kaynaklar' },
    { id: 'weapon', name: 'Silahlar' },
    { id: 'tool', name: 'Aletler' },
    { id: 'armor', name: 'Zırhlar' },
    { id: 'tek', name: 'Tek' },
    { id: 'ammo', name: 'Mühimmat' },
    { id: 'structure', name: 'Yapılar' },
    { id: 'consumable', name: 'Tüketilebilir' },
  ],
};

// Blueprint'ten isim çıkarma
export const extractNameFromBlueprint = (blueprint) => {
  if (!blueprint) return 'Unknown';
  
  // RandomDinoRewards:Tier1 gibi referansları kontrol et
  if (blueprint.includes(':')) {
    return blueprint;
  }
  
  // Blueprint path'ten isim çıkar
  const match = blueprint.match(/\/([^/]+)\.([^']+)'/);
  if (match) {
    let name = match[1];
    // _Character_BP, PrimalItem vs. temizle
    name = name.replace(/_Character_BP$/, '');
    name = name.replace(/^PrimalItem_/, '');
    name = name.replace(/^PrimalItemResource_/, '');
    name = name.replace(/^PrimalItemArmor_/, '');
    name = name.replace(/^PrimalItemStructure_/, '');
    name = name.replace(/^PrimalItemConsumable_/, '');
    name = name.replace(/^PrimalItemAmmo_/, '');
    name = name.replace(/_/g, ' ');
    return name;
  }
  
  return blueprint.substring(0, 30) + '...';
};

// Blueprint'ten görsel bul
export const getImageForBlueprint = (blueprint) => {
  if (!blueprint) return null;
  
  // Önce dinolarda ara
  const dino = DINOS.find(d => blueprint.includes(d.blueprintId));
  if (dino) return dino.image;
  
  // Sonra itemlarda ara
  const item = ITEMS.find(i => blueprint.includes(i.blueprintId));
  if (item) return item.image;
  
  return null;
};

// Arama fonksiyonu
export const searchBlueprints = (query, type = 'all') => {
  const searchTerm = query.toLowerCase();
  let results = [];
  
  if (type === 'all' || type === 'dino') {
    results = results.concat(
      DINOS.filter(d => 
        d.name.toLowerCase().includes(searchTerm) ||
        d.blueprint.toLowerCase().includes(searchTerm)
      )
    );
  }
  
  if (type === 'all' || type === 'item') {
    results = results.concat(
      ITEMS.filter(i => 
        i.name.toLowerCase().includes(searchTerm) ||
        i.blueprint.toLowerCase().includes(searchTerm)
      )
    );
  }
  
  return results;
};

// Stat isimleri
export const STAT_NAMES = {
  WildDinoKills: 'Vahşi Dino Öldürme',
  TamedDinos: 'Evcilleştirilen Dinolar',
  TotalDeaths: 'Toplam Ölüm',
  MinutesPlayed: 'Oynanan Dakika',
  PlayerKills: 'Oyuncu Öldürme',
  QuestsCompleted: 'Tamamlanan Görevler',
  DailyQuestsCompleted: 'Günlük Görevler',
  WeeklyQuestsCompleted: 'Haftalık Görevler',
  TotalQuestsCompleted: 'Toplam Görevler',
  RareDinoKills: 'Nadir Dino Öldürme',
  RareTamedDinos: 'Nadir Evcilleştirme',
  SuperRareDinoKills: 'Süper Nadir Öldürme',
  TribeScore: 'Kabile Puanı',
  BossKills: 'Boss Öldürme',
  ResourceGathering: 'Kaynak Toplama',
  DinoTaming: 'Dino Evcilleştirme',
  Crafted: 'Üretim',
};

// Reward tipleri
export const REWARD_TYPES = [
  { id: 'item', name: 'Item', description: 'Oyuncuya item ver' },
  { id: 'dino', name: 'Dino', description: 'Oyuncuya dino ver' },
  { id: 'points', name: 'Points', description: 'Puan ver' },
  { id: 'experience', name: 'Experience', description: 'Deneyim puanı ver' },
  { id: 'command', name: 'Command', description: 'Komut çalıştır' },
];

// Harita isimleri
export const MAP_NAMES = [
  'TheIsland_WP',
  'Ragnarok',
  'Valguero_WP',
  'Aberration_WP',
  'TheCenter',
  'ScorchedEarth_WP',
  'Extinction',
  'LostColony_WP',
  'Genesis_WP',
  'Genesis2_WP',
  'Fjordur',
  'CrystalIsles_WP',
];

export default {
  DINOS,
  ITEMS,
  CATEGORIES,
  STAT_NAMES,
  REWARD_TYPES,
  MAP_NAMES,
  extractNameFromBlueprint,
  getImageForBlueprint,
  searchBlueprints,
};
