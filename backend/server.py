from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime
from contextlib import asynccontextmanager
import aiohttp
from bs4 import BeautifulSoup
import asyncio
import json

db_client = None
db = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    global db_client, db
    mongo_url = os.environ.get('MONGO_URL')
    db_name = os.environ.get('DB_NAME', 'ark_plugin_editor')
    db_client = AsyncIOMotorClient(mongo_url)
    db = db_client[db_name]
    yield
    db_client.close()

app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class ConfigModel(BaseModel):
    data: Dict[str, Any]
    name: Optional[str] = "config"
    updated_at: Optional[datetime] = None

class BlueprintItem(BaseModel):
    name: str
    blueprint_path: str
    entity_id: Optional[str] = None
    type: str  # dino, item, structure
    category: Optional[str] = None
    image_url: Optional[str] = None

class SearchQuery(BaseModel):
    query: str
    type: Optional[str] = None
    limit: int = 50

# Wiki Scraper Functions
async def fetch_ark_wiki_creatures():
    """Fetch creatures from multiple sources"""
    creatures = []
    
    # Source 1: ark.wiki.gg
    try:
        url = "https://ark.wiki.gg/wiki/Creature_IDs"
        async with aiohttp.ClientSession() as session:
            async with session.get(url, timeout=aiohttp.ClientTimeout(total=30)) as response:
                if response.status == 200:
                    html = await response.text()
                    soup = BeautifulSoup(html, 'html.parser')
                    tables = soup.find_all('table', class_='wikitable')
                    
                    for table in tables:
                        rows = table.find_all('tr')[1:]
                        for row in rows:
                            cols = row.find_all('td')
                            if len(cols) >= 3:
                                name = cols[0].get_text(strip=True)
                                entity_id = cols[1].get_text(strip=True) if len(cols) > 1 else ""
                                blueprint_path = cols[2].get_text(strip=True) if len(cols) > 2 else ""
                                
                                if blueprint_path and 'Blueprint' in blueprint_path:
                                    creatures.append({
                                        'name': name,
                                        'entity_id': entity_id,
                                        'blueprint_path': blueprint_path,
                                        'type': 'dino',
                                        'category': 'creature',
                                        'source': 'ark.wiki.gg'
                                    })
    except Exception as e:
        print(f"Error fetching from ark.wiki.gg: {e}")
    
    # Source 2: Fallback - Add common creatures
    common_creatures = [
        {'name': 'Rex', 'entity_id': 'Rex_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Rex/Rex_Character_BP.Rex_Character_BP'", 'category': 'carnivore'},
        {'name': 'Spino', 'entity_id': 'Spino_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Spino/Spino_Character_BP.Spino_Character_BP'", 'category': 'carnivore'},
        {'name': 'Giganotosaurus', 'entity_id': 'Gigant_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Giganotosaurus/Gigant_Character_BP.Gigant_Character_BP'", 'category': 'carnivore'},
        {'name': 'Archaeopteryx', 'entity_id': 'Archa_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Archaeopteryx/Archa_Character_BP.Archa_Character_BP'", 'category': 'flying'},
        {'name': 'Spider (Broodmother)', 'entity_id': 'SpiderL_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Spider-Large/SpiderL_Character_BP.SpiderL_Character_BP'", 'category': 'boss'},
        {'name': 'Phoenix', 'entity_id': 'Phoenix_Character_BP_C', 'blueprint_path': "Blueprint'/Game/ScorchedEarth/Dinos/Phoenix/Phoenix_Character_BP.Phoenix_Character_BP'", 'category': 'flying'},
        {'name': 'Argentavis', 'entity_id': 'Argent_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Argentavis/Argent_Character_BP.Argent_Character_BP'", 'category': 'flying'},
        {'name': 'Pteranodon', 'entity_id': 'Ptero_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Ptero/Ptero_Character_BP.Ptero_Character_BP'", 'category': 'flying'},
        {'name': 'Ankylosaurus', 'entity_id': 'Ankylo_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Ankylo/Ankylo_Character_BP.Ankylo_Character_BP'", 'category': 'herbivore'},
        {'name': 'Doedicurus', 'entity_id': 'Doed_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Doedicurus/Doed_Character_BP.Doed_Character_BP'", 'category': 'herbivore'},
        {'name': 'Raptor', 'entity_id': 'Raptor_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Raptor/Raptor_Character_BP.Raptor_Character_BP'", 'category': 'carnivore'},
        {'name': 'Trike', 'entity_id': 'Trike_Character_BP_C', 'blueprint_path': "Blueprint'/Game/PrimalEarth/Dinos/Trike/Trike_Character_BP.Trike_Character_BP'", 'category': 'herbivore'},
    ]
    
    for creature in common_creatures:
        creature['type'] = 'dino'
        creature['source'] = 'builtin'
        if not any(c['blueprint_path'] == creature['blueprint_path'] for c in creatures):
            creatures.append(creature)
    
    return creatures

async def fetch_ark_wiki_items():
    """Fetch items from multiple sources"""
    items = [
        # Resources
        {'name': 'Metal Ingot', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_MetalIngot.PrimalItemResource_MetalIngot'", 'category': 'resource'},
        {'name': 'Stone', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Stone.PrimalItemResource_Stone'", 'category': 'resource'},
        {'name': 'Wood', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Wood.PrimalItemResource_Wood'", 'category': 'resource'},
        {'name': 'Fiber', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Fibers.PrimalItemResource_Fibers'", 'category': 'resource'},
        {'name': 'Flint', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Flint.PrimalItemResource_Flint'", 'category': 'resource'},
        {'name': 'Thatch', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Thatch.PrimalItemResource_Thatch'", 'category': 'resource'},
        {'name': 'Hide', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Hide.PrimalItemResource_Hide'", 'category': 'resource'},
        {'name': 'Chitin', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Chitin.PrimalItemResource_Chitin'", 'category': 'resource'},
        {'name': 'Crystal', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Crystal.PrimalItemResource_Crystal'", 'category': 'resource'},
        {'name': 'Obsidian', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Obsidian.PrimalItemResource_Obsidian'", 'category': 'resource'},
        {'name': 'Polymer', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Polymer.PrimalItemResource_Polymer'", 'category': 'resource'},
        {'name': 'Element', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Element.PrimalItemResource_Element'", 'category': 'resource'},
        
        # Tools & Weapons
        {'name': 'Cryopod', 'blueprint_path': "Blueprint'/Game/Extinction/CoreBlueprints/Weapons/PrimalItem_WeaponEmptyCryopod.PrimalItem_WeaponEmptyCryopod'", 'category': 'tool'},
        {'name': 'Metal Hatchet', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponMetalHatchet.PrimalItem_WeaponMetalHatchet'", 'category': 'tool'},
        {'name': 'Metal Pick', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponMetalPick.PrimalItem_WeaponMetalPick'", 'category': 'tool'},
        {'name': 'Rifle', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponRifle.PrimalItem_WeaponRifle'", 'category': 'weapon'},
        {'name': 'Fabricated Sniper', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponMachinedSniper.PrimalItem_WeaponMachinedSniper'", 'category': 'weapon'},
        
        # Armor
        {'name': 'Tek Helmet', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/TEK/PrimalItemArmor_TekHelmet.PrimalItemArmor_TekHelmet'", 'category': 'armor'},
        {'name': 'Metal Helmet', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Metal/PrimalItemArmor_MetalHelmet.PrimalItemArmor_MetalHelmet'", 'category': 'armor'},
    ]
    
    for item in items:
        item['type'] = 'item'
        item['source'] = 'builtin'
    
    return items

async def fetch_ark_wiki_structures():
    """Fetch structures"""
    structures = [
        {'name': 'Tek Generator', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_TekGenerator.PrimalItemStructure_TekGenerator'", 'category': 'tek'},
        {'name': 'Tek Transmitter', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_TekTransmitter.PrimalItemStructure_TekTransmitter'", 'category': 'tek'},
        {'name': 'Tek Replicator', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_TekReplicator.PrimalItemStructure_TekReplicator'", 'category': 'tek'},
        {'name': 'Heavy Turret', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_HeavyTurret.PrimalItemStructure_HeavyTurret'", 'category': 'defense'},
        {'name': 'Tek Turret', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_TurretTek.PrimalItemStructure_TurretTek'", 'category': 'defense'},
        {'name': 'Industrial Forge', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_IndustrialForge.PrimalItemStructure_IndustrialForge'", 'category': 'crafting'},
        {'name': 'Industrial Cooker', 'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_IndustrialCookingPot.PrimalItemStructure_IndustrialCookingPot'", 'category': 'crafting'},
        {'name': 'Cryofridge', 'blueprint_path': "Blueprint'/Game/Extinction/CoreBlueprints/Items/PrimalItemStructure_CryoFridge.PrimalItemStructure_CryoFridge'", 'category': 'storage'},
    ]
    
    for structure in structures:
        structure['type'] = 'structure'
        structure['source'] = 'builtin'
    
    return structures

# API Endpoints
@app.get("/api/health")
async def health_check():
    return {"status": "ok", "timestamp": datetime.now().isoformat()}

@app.get("/api/config")
async def get_config():
    """Get the current config"""
    try:
        config = await db.configs.find_one({"name": "current"}, {"_id": 0})
        if config:
            return config
        return {"data": {}, "name": "current"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/config")
async def save_config(config: Dict[str, Any] = Body(...)):
    """Save config"""
    try:
        config_data = {
            "name": "current",
            "data": config,
            "updated_at": datetime.now()
        }
        
        await db.configs.update_one(
            {"name": "current"},
            {"$set": config_data},
            upsert=True
        )
        
        return {"success": True, "message": "Config saved successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/wiki/creatures")
async def get_creatures():
    """Get creatures from cache or fetch from wiki"""
    try:
        # Check cache first
        cached = await db.blueprints.find_one({"type": "creatures_cache"}, {"_id": 0})
        
        if cached and cached.get('data'):
            return {"creatures": cached['data'], "cached": True}
        
        # Fetch from wiki
        creatures = await fetch_ark_wiki_creatures()
        
        # Cache the results
        if creatures:
            await db.blueprints.update_one(
                {"type": "creatures_cache"},
                {"$set": {"data": creatures, "updated_at": datetime.now()}},
                upsert=True
            )
        
        return {"creatures": creatures, "cached": False}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/wiki/items")
async def get_items():
    """Get items"""
    try:
        cached = await db.blueprints.find_one({"type": "items_cache"}, {"_id": 0})
        
        if cached and cached.get('data'):
            return {"items": cached['data'], "cached": True}
        
        items = await fetch_ark_wiki_items()
        
        if items:
            await db.blueprints.update_one(
                {"type": "items_cache"},
                {"$set": {"data": items, "updated_at": datetime.now()}},
                upsert=True
            )
        
        return {"items": items, "cached": False}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/wiki/structures")
async def get_structures():
    """Get structures"""
    try:
        cached = await db.blueprints.find_one({"type": "structures_cache"}, {"_id": 0})
        
        if cached and cached.get('data'):
            return {"structures": cached['data'], "cached": True}
        
        structures = await fetch_ark_wiki_structures()
        
        if structures:
            await db.blueprints.update_one(
                {"type": "structures_cache"},
                {"$set": {"data": structures, "updated_at": datetime.now()}},
                upsert=True
            )
        
        return {"structures": structures, "cached": False}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/wiki/sync")
async def sync_wiki_data():
    """Sync all data from wiki"""
    try:
        # Fetch all data types
        creatures = await fetch_ark_wiki_creatures()
        items = await fetch_ark_wiki_items()
        structures = await fetch_ark_wiki_structures()
        
        # Update cache
        await db.blueprints.update_one(
            {"type": "creatures_cache"},
            {"$set": {"data": creatures, "updated_at": datetime.now()}},
            upsert=True
        )
        await db.blueprints.update_one(
            {"type": "items_cache"},
            {"$set": {"data": items, "updated_at": datetime.now()}},
            upsert=True
        )
        await db.blueprints.update_one(
            {"type": "structures_cache"},
            {"$set": {"data": structures, "updated_at": datetime.now()}},
            upsert=True
        )
        
        return {
            "success": True,
            "message": "Wiki data synced successfully",
            "counts": {
                "creatures": len(creatures),
                "items": len(items),
                "structures": len(structures)
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/blueprints/search")
async def search_blueprints(query: SearchQuery):
    """Search blueprints"""
    try:
        search_types = [query.type] if query.type else ['creatures_cache', 'items_cache', 'structures_cache']
        results = []
        
        for cache_type in search_types:
            cached = await db.blueprints.find_one({"type": cache_type}, {"_id": 0})
            if cached and cached.get('data'):
                data = cached['data']
                # Simple search
                filtered = [
                    item for item in data
                    if query.query.lower() in item.get('name', '').lower() or
                       query.query.lower() in item.get('blueprint_path', '').lower()
                ]
                results.extend(filtered[:query.limit])
        
        return {"results": results[:query.limit]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)