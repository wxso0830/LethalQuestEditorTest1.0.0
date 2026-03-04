# Comprehensive Ark Survival Evolved & Ascended Data
# All creatures, items, and structures with blueprint paths

ARK_CREATURES = [
    # CARNIVORES - Land
    {'name': 'Allosaurus', 'entity_id': 'Allo_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Allosaurus/Allo_Character_BP.Allo_Character_BP'", 'category': 'carnivore'},
    {'name': 'Baryonyx', 'entity_id': 'Baryonyx_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Baryonyx/Baryonyx_Character_BP.Baryonyx_Character_BP'", 'category': 'carnivore'},
    {'name': 'Carnotaurus', 'entity_id': 'Carno_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Carno/Carno_Character_BP.Carno_Character_BP'", 'category': 'carnivore'},
    {'name': 'Carcharodontosaurus', 'entity_id': 'Carcha_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Carcharodontosaurus/Carcha_Character_BP.Carcha_Character_BP'", 'category': 'carnivore'},
    {'name': 'Dilophosaur', 'entity_id': 'Dilo_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Dilo/Dilo_Character_BP.Dilo_Character_BP'", 'category': 'carnivore'},
    {'name': 'Giganotosaurus', 'entity_id': 'Gigant_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Giganotosaurus/Gigant_Character_BP.Gigant_Character_BP'", 'category': 'carnivore'},
    {'name': 'Raptor', 'entity_id': 'Raptor_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Raptor/Raptor_Character_BP.Raptor_Character_BP'", 'category': 'carnivore'},
    {'name': 'Rex (Tyrannosaurus)', 'entity_id': 'Rex_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Rex/Rex_Character_BP.Rex_Character_BP'", 'category': 'carnivore'},
    {'name': 'Spinosaurus', 'entity_id': 'Spino_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Spino/Spino_Character_BP.Spino_Character_BP'", 'category': 'carnivore'},
    {'name': 'Yutyrannus', 'entity_id': 'Yutyrannus_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Yutyrannus/Yutyrannus_Character_BP.Yutyrannus_Character_BP'", 'category': 'carnivore'},
    {'name': 'Thylacoleo', 'entity_id': 'Thylacoleo_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Thylacoleo/Thylacoleo_Character_BP.Thylacoleo_Character_BP'", 'category': 'carnivore'},
    {'name': 'Sabertooth', 'entity_id': 'Saber_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Saber/Saber_Character_BP.Saber_Character_BP'", 'category': 'carnivore'},
    {'name': 'Direwolf', 'entity_id': 'Direwolf_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Direwolf/Direwolf_Character_BP.Direwolf_Character_BP'", 'category': 'carnivore'},
    
    # HERBIVORES - Land
    {'name': 'Ankylosaurus', 'entity_id': 'Ankylo_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Ankylo/Ankylo_Character_BP.Ankylo_Character_BP'", 'category': 'herbivore'},
    {'name': 'Brontosaurus', 'entity_id': 'Sauropod_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Sauropod/Sauropod_Character_BP.Sauropod_Character_BP'", 'category': 'herbivore'},
    {'name': 'Doedicurus', 'entity_id': 'Doed_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Doedicurus/Doed_Character_BP.Doed_Character_BP'", 'category': 'herbivore'},
    {'name': 'Iguanodon', 'entity_id': 'Iguanodon_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Iguanodon/Iguanodon_Character_BP.Iguanodon_Character_BP'", 'category': 'herbivore'},
    {'name': 'Mammoth', 'entity_id': 'Mammoth_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Mammoth/Mammoth_Character_BP.Mammoth_Character_BP'", 'category': 'herbivore'},
    {'name': 'Parasaur', 'entity_id': 'Para_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Para/Para_Character_BP.Para_Character_BP'", 'category': 'herbivore'},
    {'name': 'Stegosaurus', 'entity_id': 'Stego_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Stego/Stego_Character_BP.Stego_Character_BP'", 'category': 'herbivore'},
    {'name': 'Triceratops', 'entity_id': 'Trike_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Trike/Trike_Character_BP.Trike_Character_BP'", 'category': 'herbivore'},
    {'name': 'Therizinosaurus', 'entity_id': 'Therizino_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Therizinosaur/Therizino_Character_BP.Therizino_Character_BP'", 'category': 'herbivore'},
    {'name': 'Diplodocus', 'entity_id': 'Diplodocus_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Diplodocus/Diplodocus_Character_BP.Diplodocus_Character_BP'", 'category': 'herbivore'},
    
    # FLYING
    {'name': 'Argentavis', 'entity_id': 'Argent_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Argentavis/Argent_Character_BP.Argent_Character_BP'", 'category': 'flying'},
    {'name': 'Archaeopteryx', 'entity_id': 'Archa_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Archaeopteryx/Archa_Character_BP.Archa_Character_BP'", 'category': 'flying'},
    {'name': 'Dimorphodon', 'entity_id': 'Dimorph_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Dimorphodon/Dimorph_Character_BP.Dimorph_Character_BP'", 'category': 'flying'},
    {'name': 'Griffin', 'entity_id': 'Griffin_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Griffin/Griffin_Character_BP.Griffin_Character_BP'", 'category': 'flying'},
    {'name': 'Pelagornis', 'entity_id': 'Pela_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Pelagornis/Pela_Character_BP.Pela_Character_BP'", 'category': 'flying'},
    {'name': 'Pteranodon', 'entity_id': 'Ptero_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Ptero/Ptero_Character_BP.Ptero_Character_BP'", 'category': 'flying'},
    {'name': 'Quetzalcoatlus', 'entity_id': 'Quetz_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Quetzalcoatlus/Quetz_Character_BP.Quetz_Character_BP'", 'category': 'flying'},
    {'name': 'Tapejara', 'entity_id': 'Tapejara_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Tapejara/Tapejara_Character_BP.Tapejara_Character_BP'", 'category': 'flying'},
    {'name': 'Phoenix', 'entity_id': 'Phoenix_Character_BP_C', 'blueprint_path': "Blueprint'/Game/ScorchedEarth/Dinos/Phoenix/Phoenix_Character_BP.Phoenix_Character_BP'", 'category': 'flying'},
    
    # AQUATIC
    {'name': 'Basilosaurus', 'entity_id': 'Basilosaurus_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Basilosaurus/Basilosaurus_Character_BP.Basilosaurus_Character_BP'", 'category': 'aquatic'},
    {'name': 'Dunkleosteus', 'entity_id': 'Dunkle_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Dunkleosteus/Dunkle_Character_BP.Dunkle_Character_BP'", 'category': 'aquatic'},
    {'name': 'Ichthyosaurus', 'entity_id': 'Dolphin_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Dolphin/Dolphin_Character_BP.Dolphin_Character_BP'", 'category': 'aquatic'},
    {'name': 'Megalodon', 'entity_id': 'Megalodon_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Megalodon/Megalodon_Character_BP.Megalodon_Character_BP'", 'category': 'aquatic'},
    {'name': 'Mosasaurus', 'entity_id': 'Mosa_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Mosasaurus/Mosa_Character_BP.Mosa_Character_BP'", 'category': 'aquatic'},
    {'name': 'Plesiosaur', 'entity_id': 'Plesiosaur_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Plesiosaur/Plesiosaur_Character_BP.Plesiosaur_Character_BP'", 'category': 'aquatic'},
    {'name': 'Tusoteuthis', 'entity_id': 'Tusoteuthis_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Tusoteuthis/Tusoteuthis_Character_BP.Tusoteuthis_Character_BP'", 'category': 'aquatic'},
    
    # BOSS CREATURES
    {'name': 'Broodmother Spider', 'entity_id': 'SpiderL_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Spider-Large/SpiderL_Character_BP.SpiderL_Character_BP'", 'category': 'boss'},
    {'name': 'Megapithecus (Gorilla)', 'entity_id': 'Gorilla_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Gorilla/Gorilla_Character_BP.Gorilla_Character_BP'", 'category': 'boss'},
    {'name': 'Dragon', 'entity_id': 'Dragon_Character_BP_Boss_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Dragon/Dragon_Character_BP_Boss.Dragon_Character_BP_Boss'", 'category': 'boss'},
    {'name': 'Manticore', 'entity_id': 'Manticore_Character_BP_C', 'blueprint_path': "Blueprint'/Game/ScorchedEarth/Dinos/Manticore/Manticore_Character_BP.Manticore_Character_BP'", 'category': 'boss'},
    {'name': 'Rockwell', 'entity_id': 'Rockwell_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Aberration/Boss/Rockwell/Rockwell_Character_BP.Rockwell_Character_BP'", 'category': 'boss'},
    {'name': 'King Titan', 'entity_id': 'EndBoss_Character_C', 'blueprint_path': "Blueprint'/Game/Extinction/Dinos/KingKaiju/KingKaiju_Character_BP.KingKaiju_Character_BP'", 'category': 'boss'},
    
    # ABERRATION
    {'name': 'Bulbdog', 'entity_id': 'LanternPug_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Aberration/Dinos/LanternPug/LanternPug_Character_BP.LanternPug_Character_BP'", 'category': 'aberration'},
    {'name': 'Ravager', 'entity_id': 'Ravager_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Aberration/Dinos/Ravager/Ravager_Character_BP.Ravager_Character_BP'", 'category': 'aberration'},
    {'name': 'Rock Drake', 'entity_id': 'RockDrake_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Aberration/Dinos/RockDrake/RockDrake_Character_BP.RockDrake_Character_BP'", 'category': 'aberration'},
    {'name': 'Reaper King', 'entity_id': 'Xenomorph_Character_BP_Male_C', 'blueprint_path': "Blueprint'/Game/Aberration/Dinos/Nameless/Xenomorph_Character_BP_Male.Xenomorph_Character_BP_Male'", 'category': 'aberration'},
    
    # EXTINCTION
    {'name': 'Gacha', 'entity_id': 'Gacha_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Extinction/Dinos/Gacha/Gacha_Character_BP.Gacha_Character_BP'", 'category': 'extinction'},
    {'name': 'Snow Owl', 'entity_id': 'Owl_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Extinction/Dinos/Owl/Owl_Character_BP.Owl_Character_BP'", 'category': 'extinction'},
    {'name': 'Velonasaur', 'entity_id': 'Spindles_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Extinction/Dinos/Spindles/Spindles_Character_BP.Spindles_Character_BP'", 'category': 'extinction'},
    {'name': 'Managarmr', 'entity_id': 'IceJumper_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Extinction/Dinos/IceJumper/IceJumper_Character_BP.IceJumper_Character_BP'", 'category': 'extinction'},
    
    # GENESIS
    {'name': 'Astrocetus', 'entity_id': 'SpaceWhale_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Genesis/Dinos/SpaceWhale/SpaceWhale_Character_BP.SpaceWhale_Character_BP'", 'category': 'genesis'},
    {'name': 'Bloodstalker', 'entity_id': 'BogSpider_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Genesis/Dinos/BogSpider/BogSpider_Character_BP.BogSpider_Character_BP'", 'category': 'genesis'},
    {'name': 'Magmasaur', 'entity_id': 'Cherufe_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Genesis/Dinos/Cherufe/Cherufe_Character_BP.Cherufe_Character_BP'", 'category': 'genesis'},
    {'name': 'Ferox', 'entity_id': 'Shapeshifter_Small_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Genesis/Dinos/Shapeshifter/Shapeshifter_Small_Character_BP.Shapeshifter_Small_Character_BP'", 'category': 'genesis'},
    
    # CRYSTAL ISLES
    {'name': 'Crystal Wyvern', 'entity_id': 'CrystalWyvern_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Mods/CrystalIsles/Assets/Dinos/CrystalWyvern/CrystalWyvern_Character_BP.CrystalWyvern_Character_BP'", 'category': 'crystal_isles'},
    {'name': 'Tropeognathus', 'entity_id': 'Tropeognathus_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Mods/CrystalIsles/Assets/Dinos/Tropeognathus/Tropeognathus_Character_BP.Tropeognathus_Character_BP'", 'category': 'crystal_isles'},
    
    # FJORDUR
    {'name': 'Desmodus', 'entity_id': 'Desmodus_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Fjordur/Dinos/Desmodus/Desmodus_Character_BP.Desmodus_Character_BP'", 'category': 'fjordur'},
    {'name': 'Fenrir', 'entity_id': 'Fenrir_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Fjordur/Dinos/Fenrir/Fenrir_Character_BP.Fenrir_Character_BP'", 'category': 'fjordur'},
    {'name': 'Andrewsarchus', 'entity_id': 'Andrewsarchus_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Fjordur/Dinos/Andrewsarchus/Andrewsarchus_Character_BP.Andrewsarchus_Character_BP'", 'category': 'fjordur'},
    
    # SMALL CREATURES
    {'name': 'Dodo', 'entity_id': 'Dodo_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Dodo/Dodo_Character_BP.Dodo_Character_BP'", 'category': 'small'},
    {'name': 'Jerboa', 'entity_id': 'Jerboa_Character_BP_C', 'blueprint_path': "Blueprint'/Game/ScorchedEarth/Dinos/Jerboa/Jerboa_Character_BP.Jerboa_Character_BP'", 'category': 'small'},
    {'name': 'Otter', 'entity_id': 'Otter_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Otter/Otter_Character_BP.Otter_Character_BP'", 'category': 'small'},
    {'name': 'Mesopithecus', 'entity_id': 'Monkey_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Monkey/Monkey_Character_BP.Monkey_Character_BP'", 'category': 'small'},
    {'name': 'Oviraptor', 'entity_id': 'Oviraptor_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Oviraptor/Oviraptor_Character_BP.Oviraptor_Character_BP'", 'category': 'small'},
    {'name': 'Pegomastax', 'entity_id': 'Pegomastax_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Pegomastax/Pegomastax_Character_BP.Pegomastax_Character_BP'", 'category': 'small'},
    {'name': 'Shinehorn', 'entity_id': 'LanternGoat_Character_BP_C', 'blueprint_path': "Blueprint'/Game/Aberration/Dinos/LanternGoat/LanternGoat_Character_BP.LanternGoat_Character_BP'", 'category': 'small'},
]

# Add type and source to all creatures
for creature in ARK_CREATURES:
    creature['type'] = 'dino'
    creature['source'] = 'comprehensive_database'
