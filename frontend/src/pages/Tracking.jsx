import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import BlueprintSelector from '../components/BlueprintSelector';

const Tracking = () => {
  const [config, setConfig] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('DinoKills');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEntry, setNewEntry] = useState({ name: '', blueprints: [''] });

  const trackingCategories = [
    { id: 'DinoKills', name: 'Dino Kills', type: 'dino' },
    { id: 'DinoTaming', name: 'Dino Taming', type: 'dino' },
    { id: 'ResourceGathering', name: 'Resource Gathering', type: 'item' },
    { id: 'Crafted', name: 'Crafted', type: 'item' },
    { id: 'AutoBases', name: 'Auto Bases', type: 'structure' },
    { id: 'ServerEvents', name: 'Server Events', type: 'custom' },
    { id: 'StructuresDestroyed', name: 'Structures Destroyed', type: 'structure' },
    { id: 'KillsByWeaponTypeDistance', name: 'Kills By Weapon Type Distance', type: 'custom' }
  ];

  useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/config`);
      setConfig(response.data.data || {});
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load configuration');
      setLoading(false);
    }
  };

  const saveConfig = async () => {
    try {
      await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/config`, config);
      toast.success('Configuration saved');
    } catch (error) {
      toast.error('Failed to save');
    }
  };

  const openAddEntryModal = (categoryId) => {
    setActiveCategory(categoryId);
    setNewEntry({ name: '', blueprints: [''] });
    setShowAddModal(true);
  };

  const addBlueprintToNewEntry = () => {
    setNewEntry(prev => ({
      ...prev,
      blueprints: [...prev.blueprints, '']
    }));
  };

  const updateNewEntryBlueprint = (index, value) => {
    setNewEntry(prev => ({
      ...prev,
      blueprints: prev.blueprints.map((bp, i) => i === index ? value : bp)
    }));
  };

  const deleteNewEntryBlueprint = (index) => {
    setNewEntry(prev => ({
      ...prev,
      blueprints: prev.blueprints.filter((_, i) => i !== index)
    }));
  };

  const saveNewEntry = () => {
    if (!newEntry.name) {
      toast.error('Entry name is required');
      return;
    }

    const filteredBlueprints = newEntry.blueprints.filter(bp => bp.trim() !== '');

    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig.CustomTracking) newConfig.CustomTracking = {};
      if (!newConfig.CustomTracking[activeCategory]) newConfig.CustomTracking[activeCategory] = {};
      newConfig.CustomTracking[activeCategory][newEntry.name] = filteredBlueprints;
      return newConfig;
    });

    setShowAddModal(false);
    toast.success('Entry added');
    saveConfig();
  };

  const addBlueprintToEntry = (categoryId, entryName) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig.CustomTracking[categoryId][entryName].push('');
      return newConfig;
    });
  };

  const updateBlueprint = (categoryId, entryName, index, value) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig.CustomTracking[categoryId][entryName][index] = value;
      return newConfig;
    });
  };

  const deleteBlueprint = (categoryId, entryName, index) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig.CustomTracking[categoryId][entryName].splice(index, 1);
      return newConfig;
    });
  };

  const deleteEntry = (categoryId, entryName) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      delete newConfig.CustomTracking[categoryId][entryName];
      return newConfig;
    });
    toast.success('Entry deleted');
    saveConfig();
  };

  const addItemToList = async (listKey) => {
    const item = prompt('Enter blueprint path or entity ID:');
    if (!item) return;

    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig[listKey]) newConfig[listKey] = [];
      newConfig[listKey].push(item);
      return newConfig;
    });
    toast.success('Item added');
    await saveConfig();
  };

  const deleteItemFromList = async (listKey, index) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig[listKey].splice(index, 1);
      return newConfig;
    });
    await saveConfig();
  };

  const renderCustomTracking = () => {
    const entries = config.CustomTracking?.[activeCategory] || {};
    const currentCategoryType = trackingCategories.find(c => c.id === activeCategory)?.type;

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trackingCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`p-4 rounded-lg border transition-colors text-left ${
                activeCategory === cat.id
                  ? 'border-primary bg-primary/10'
                  : 'border-border bg-card hover:border-primary/50'
              }`}
            >
              <h3 className="font-semibold">{cat.name}</h3>
              <span className="text-xs text-muted-foreground">
                {Object.keys(config.CustomTracking?.[cat.id] || {}).length} entries
              </span>
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">
              {trackingCategories.find(c => c.id === activeCategory)?.name}
            </h2>
            <Button onClick={() => openAddEntryModal(activeCategory)} data-testid="add-entry-btn">
              <Plus className="w-4 h-4 mr-2" />
              Add Entry
            </Button>
          </div>

          {Object.keys(entries).length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-12">
              No entries. Click &quot;+ Add Entry&quot; to create one.
            </p>
          )}

          {Object.entries(entries).map(([entryName, blueprints]) => (
            <div key={entryName} className="p-6 rounded-xl border border-border bg-card space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-primary">{entryName}</h3>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => addBlueprintToEntry(activeCategory, entryName)}>
                    + Add Blueprint
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => {}}>Rename</Button>
                  <Button size="sm" variant="outline" onClick={() => deleteEntry(activeCategory, entryName)}>
                    Delete
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                {blueprints.map((bp, index) => (
                  <div key={index} className="flex gap-2">
                    <BlueprintSelector
                      value={bp}
                      onChange={(value) => updateBlueprint(activeCategory, entryName, index, value)}
                      type={currentCategoryType}
                      placeholder="Select from wiki or paste blueprint path..."
                    />
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => deleteBlueprint(activeCategory, entryName, index)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                {blueprints.length === 0 && (
                  <p className="text-xs text-muted-foreground">
                    No blueprints. Click &quot;+ Add Blueprint&quot; above.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderSimpleList = (listKey, title) => {
    const items = config[listKey] || [];

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">{title}</h2>
          <Button onClick={() => addItemToList(listKey)}>
            + Add
          </Button>
        </div>

        {items.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-12">
            No items. Click &quot;+ Add&quot; to create one.
          </p>
        )}

        <div className="space-y-2">
          {items.map((item, index) => (
            <div key={index} className="p-4 rounded-lg border border-border bg-card flex items-center justify-between">
              <span className="font-mono text-sm">{item}</span>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => deleteItemFromList(listKey, index)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <>
      <div className="p-6 md:p-8 space-y-6">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Tracking</h1>
          <p className="text-sm text-muted-foreground mt-2">Custom tracking configuration</p>
        </div>

        <Tabs defaultValue="custom" className="w-full">
          <TabsList className="inline-flex">
            <TabsTrigger value="custom">Custom Tracking</TabsTrigger>
            <TabsTrigger value="boss">Boss Dinos</TabsTrigger>
            <TabsTrigger value="tamed">Tamed Dinos Ignore</TabsTrigger>
            <TabsTrigger value="harvest">Harvest Dinos Ignore</TabsTrigger>
            <TabsTrigger value="wildkill">Wild Kill Ignore</TabsTrigger>
            <TabsTrigger value="killlevel">Kill Level Ignore</TabsTrigger>
            <TabsTrigger value="tamelevel">Tame Level Ignore</TabsTrigger>
            <TabsTrigger value="structures">Structures Ignore</TabsTrigger>
          </TabsList>

          <TabsContent value="custom" className="mt-6">
            {renderCustomTracking()}
          </TabsContent>

          <TabsContent value="boss" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('BossDinos', 'Boss Dinos')}
          </TabsContent>

          <TabsContent value="tamed" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('TamedDinosIgnore', 'Tamed Dinos Ignore List')}
          </TabsContent>

          <TabsContent value="harvest" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('HarvestDinosIgnore', 'Harvest Dinos Ignore')}
          </TabsContent>

          <TabsContent value="wildkill" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('WildKillIgnore', 'Wild Kill Ignore')}
          </TabsContent>

          <TabsContent value="killlevel" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('KillLevelIgnore', 'Kill Level Ignore')}
          </TabsContent>

          <TabsContent value="tamelevel" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('TameLevelIgnore', 'Tame Level Ignore')}
          </TabsContent>

          <TabsContent value="structures" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('StructuresIgnore', 'Structures Ignore')}
          </TabsContent>
        </Tabs>
      </div>

      {/* Add Entry Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add Entry - {trackingCategories.find(c => c.id === activeCategory)?.name}</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Entry Name</Label>
              <Input
                value={newEntry.name}
                onChange={(e) => setNewEntry({ ...newEntry, name: e.target.value })}
                placeholder="e.g., RexKill, AlphaRaptor, MetalGathering..."
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-base">Blueprint Paths</Label>
                <Button onClick={addBlueprintToNewEntry} size="sm" variant="outline">
                  + Add Blueprint
                </Button>
              </div>

              <div className="space-y-2">
                {newEntry.blueprints.map((bp, index) => (
                  <div key={index} className="flex gap-2">
                    <BlueprintSelector
                      value={bp}
                      onChange={(value) => updateNewEntryBlueprint(index, value)}
                      type={trackingCategories.find(c => c.id === activeCategory)?.type}
                      placeholder="Select from wiki or paste blueprint path..."
                    />
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => deleteNewEntryBlueprint(index)}
                      disabled={newEntry.blueprints.length === 1}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-4">
              <Button variant="outline" onClick={() => setShowAddModal(false)}>
                Cancel
              </Button>
              <Button onClick={saveNewEntry}>
                <Save className="w-4 h-4 mr-2" />
                Save Entry
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Tracking;
