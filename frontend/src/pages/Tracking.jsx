import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import BlueprintSelector from '../components/BlueprintSelector';

const Tracking = () => {
  const [config, setConfig] = useState({});
  const [loading, setLoading] = useState(true);
  const [renamingEntry, setRenamingEntry] = useState(null);
  const [newEntryName, setNewEntryName] = useState('');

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

  const addEntry = (categoryId) => {
    const entryName = prompt('Entry name:');
    if (!entryName) return;

    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig.CustomTracking) newConfig.CustomTracking = {};
      if (!newConfig.CustomTracking[categoryId]) newConfig.CustomTracking[categoryId] = {};
      newConfig.CustomTracking[categoryId][entryName] = [];
      return newConfig;
    });
    toast.success('Entry added');
  };

  const renameEntry = (categoryId, oldName, newName) => {
    if (!newName || newName === oldName) return;
    
    setConfig(prev => {
      const newConfig = { ...prev };
      const entryData = newConfig.CustomTracking[categoryId][oldName];
      delete newConfig.CustomTracking[categoryId][oldName];
      newConfig.CustomTracking[categoryId][newName] = entryData;
      return newConfig;
    });
    
    setRenamingEntry(null);
    toast.success('Entry renamed');
  };

  const deleteEntry = (categoryId, entryName) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      delete newConfig.CustomTracking[categoryId][entryName];
      return newConfig;
    });
    toast.success('Entry deleted');
  };

  const addBlueprint = (categoryId, entryName) => {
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

  const renderCategory = (category) => {
    const entries = config.CustomTracking?.[category.id] || {};
    const entryCount = Object.keys(entries).length;

    return (
      <div
        className="p-4 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors cursor-pointer"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{category.name}</h3>
          <span className="text-xs text-muted-foreground">{entryCount} entries</span>
        </div>
      </div>
    );
  };

  const renderEntries = (categoryId, categoryName, type) => {
    const entries = config.CustomTracking?.[categoryId] || {};

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">{categoryName}</h2>
          <Button onClick={() => addEntry(categoryId)} data-testid={`add-entry-${categoryId}-btn`}>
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
              <div className="flex items-center gap-2">
                {renamingEntry === `${categoryId}-${entryName}` ? (
                  <div className="flex items-center gap-2">
                    <Input
                      value={newEntryName}
                      onChange={(e) => setNewEntryName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          renameEntry(categoryId, entryName, newEntryName);
                        }
                      }}
                      className="w-40"
                      autoFocus
                    />
                    <Button size="sm" onClick={() => renameEntry(categoryId, entryName, newEntryName)}>
                      Save
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setRenamingEntry(null)}>
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-lg font-semibold text-primary">{entryName}</h3>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setRenamingEntry(`${categoryId}-${entryName}`);
                        setNewEntryName(entryName);
                      }}
                    >
                      Rename
                    </Button>
                  </>
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => addBlueprint(categoryId, entryName)}
                >
                  + Add Blueprint
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => deleteEntry(categoryId, entryName)}
                >
                  Delete
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              {blueprints.map((bp, index) => (
                <div key={index} className="flex gap-2">
                  <BlueprintSelector
                    value={bp}
                    onChange={(value) => updateBlueprint(categoryId, entryName, index, value)}
                    type={type}
                    placeholder="Blueprint path or Entity ID..."
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => deleteBlueprint(categoryId, entryName, index)}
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
    );
  };

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return (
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

        <TabsContent value="custom" className="mt-6 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trackingCategories.map((cat) => renderCategory(cat))}
          </div>

          <div className="rounded-xl border border-border bg-surface p-6">
            {trackingCategories.map((cat) => (
              <Tabs key={cat.id} defaultValue={cat.id} className="w-full">
                <TabsContent value={cat.id}>
                  {renderEntries(cat.id, cat.name, cat.type)}
                </TabsContent>
              </Tabs>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Tracking;