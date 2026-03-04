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
    """Fetch creatures from Ark Wiki"""
    url = "https://ark.wiki.gg/wiki/Creature_IDs"
    try:
        async with aiohttp.ClientSession() as session:
            async with session.get(url, timeout=aiohttp.ClientTimeout(total=30)) as response:
                if response.status == 200:
                    html = await response.text()
                    soup = BeautifulSoup(html, 'html.parser')
                    
                    creatures = []
                    # Parse the wiki table
                    tables = soup.find_all('table', class_='wikitable')
                    
                    for table in tables:
                        rows = table.find_all('tr')[1:]  # Skip header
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
                                        'category': 'creature'
                                    })
                    
                    return creatures
    except Exception as e:
                        print(f"Error fetching creatures: {e}")
                        return []
    return []

async def fetch_ark_wiki_items():
    """Fetch items from Ark Wiki"""
    # Simplified - returns common items with blueprint paths
    items = [
        {
            'name': 'Metal Ingot',
            'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_MetalIngot.PrimalItemResource_MetalIngot'",
            'type': 'item',
            'category': 'resource'
        },
        {
            'name': 'Stone',
            'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Stone.PrimalItemResource_Stone'",
            'type': 'item',
            'category': 'resource'
        },
        {
            'name': 'Wood',
            'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Wood.PrimalItemResource_Wood'",
            'type': 'item',
            'category': 'resource'
        },
        {
            'name': 'Fiber',
            'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Fibers.PrimalItemResource_Fibers'",
            'type': 'item',
            'category': 'resource'
        },
        {
            'name': 'Cryopod',
            'blueprint_path': "Blueprint'/Game/Extinction/CoreBlueprints/Weapons/PrimalItem_WeaponEmptyCryopod.PrimalItem_WeaponEmptyCryopod'",
            'type': 'item',
            'category': 'tool'
        }
    ]
    return items

async def fetch_ark_wiki_structures():
    """Fetch structures from Ark Wiki"""
    structures = [
        {
            'name': 'Tek Generator',
            'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_TekGenerator.PrimalItemStructure_TekGenerator'",
            'type': 'structure',
            'category': 'tek'
        },
        {
            'name': 'Heavy Turret',
            'blueprint_path': "Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Structures/Misc/PrimalItemStructure_HeavyTurret.PrimalItemStructure_HeavyTurret'",
            'type': 'structure',
            'category': 'defense'
        }
    ]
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