import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Save, Edit2 } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Switch } from '../components/ui/switch';
import BlueprintSelector from '../components/BlueprintSelector';

const Rewards = () => {
  const [config, setConfig] = useState({});
  const [loading, setLoading] = useState(true);
  const [renamingTier, setRenamingTier] = useState(null);
  const [newTierName, setNewTierName] = useState('');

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
      toast.success('Rewards saved successfully');
    } catch (error) {
      toast.error('Failed to save rewards');
    }
  };

  const addTier = (category) => {
    const existingTiers = Object.keys(config[category] || {});
    let tierNumber = 1;
    while (existingTiers.includes(`Tier${tierNumber}`)) {
      tierNumber++;
    }
    const newTierName = `Tier${tierNumber}`;
    
    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig[category]) newConfig[category] = {};
      newConfig[category][newTierName] = [];
      return newConfig;
    });
    toast.success(`${newTierName} added`);
  };

  const renameTier = (category, oldName, newName) => {
    if (!newName || newName === oldName) return;
    
    setConfig(prev => {
      const newConfig = { ...prev };
      const tierData = newConfig[category][oldName];
      delete newConfig[category][oldName];
      newConfig[category][newName] = tierData;
      return newConfig;
    });
    
    setRenamingTier(null);
    toast.success(`Tier renamed to ${newName}`);
  };

  const deleteTier = (category, tierName) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      delete newConfig[category][tierName];
      return newConfig;
    });
    toast.success(`${tierName} deleted`);
  };

  const addReward = (category, tier) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig[category]) newConfig[category] = {};
      if (!newConfig[category][tier]) newConfig[category][tier] = [];
      newConfig[category][tier].push('');
      return newConfig;
    });
  };

  const updateReward = (category, tier, index, value) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig[category][tier][index] = value;
      return newConfig;
    });
  };

  const deleteReward = (category, tier, index) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig[category][tier].splice(index, 1);
      return newConfig;
    });
  };

  const renderRewardCategory = (category, title, type = 'dino') => {
    const tiers = config[category] || {};
    const tierNames = Object.keys(tiers);

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">{title}</h2>
          <Button
            onClick={() => addTier(category)}
            data-testid={`add-tier-${category}-btn`}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Tier
          </Button>
        </div>

        {tierNames.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-8">
            No tiers yet. Click "Add Tier" to create one.
          </p>
        )}

        {tierNames.map((tierName) => {
          const rewards = tiers[tierName] || [];
          
          return (
            <div key={tierName} className="p-6 rounded-xl border border-border bg-card space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {renamingTier === `${category}-${tierName}` ? (
                    <div className="flex items-center gap-2">
                      <Input
                        value={newTierName}
                        onChange={(e) => setNewTierName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            renameTier(category, tierName, newTierName);
                          }
                        }}
                        className="w-40"
                        autoFocus
                      />
                      <Button
                        size="sm"
                        onClick={() => renameTier(category, tierName, newTierName)}
                      >
                        Save
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setRenamingTier(null)}
                      >
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <>
                      <h3 className="text-lg font-semibold text-primary">{tierName}</h3>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setRenamingTier(`${category}-${tierName}`);
                          setNewTierName(tierName);
                        }}
                        data-testid={`rename-tier-${tierName}-btn`}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                    </>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => addReward(category, tierName)}
                    size="sm"
                    data-testid={`add-reward-${category}-${tierName}-btn`}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Blueprint Path
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => deleteTier(category, tierName)}
                    data-testid={`delete-tier-${tierName}-btn`}
                  >
                    Delete Tier
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                {rewards.map((reward, index) => (
                  <div key={index} className="flex gap-2">
                    <BlueprintSelector
                      value={reward}
                      onChange={(value) => updateReward(category, tierName, index, value)}
                      type={type}
                      placeholder="Select or paste blueprint path..."
                    />
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => deleteReward(category, tierName, index)}
                      data-testid={`delete-reward-${index}-btn`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                {rewards.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    No items in {tierName}. Click "Add Blueprint Path" to add one.
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderGenericRewards = () => {
    const genericSettings = config.GenericRewards || {
      PreventDuplicateRewards: true,
      MinRewards: 1,
      MaxRewards: 3,
      Items: []
    };

    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Generic Rewards</h2>

        <div className="p-6 rounded-xl border border-border bg-card space-y-4">
          <h3 className="text-lg font-semibold">Settings</h3>
          
          <div className="flex items-center justify-between">
            <Label>Prevent Duplicate Rewards</Label>
            <Switch
              checked={genericSettings.PreventDuplicateRewards}
              onCheckedChange={(checked) => {
                setConfig(prev => ({
                  ...prev,
                  GenericRewards: { ...genericSettings, PreventDuplicateRewards: checked }
                }));
              }}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Min Rewards</Label>
              <Input
                type="number"
                value={genericSettings.MinRewards}
                onChange={(e) => {
                  setConfig(prev => ({
                    ...prev,
                    GenericRewards: { ...genericSettings, MinRewards: parseInt(e.target.value) }
                  }));
                }}
              />
            </div>
            <div className="space-y-2">
              <Label>Max Rewards</Label>
              <Input
                type="number"
                value={genericSettings.MaxRewards}
                onChange={(e) => {
                  setConfig(prev => ({
                    ...prev,
                    GenericRewards: { ...genericSettings, MaxRewards: parseInt(e.target.value) }
                  }));
                }}
              />
            </div>
          </div>
        </div>

        <div className="p-6 rounded-xl border border-border bg-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Reward Items</h3>
            <Button
              onClick={() => {
                setConfig(prev => ({
                  ...prev,
                  GenericRewards: {
                    ...genericSettings,
                    Items: [...(genericSettings.Items || []), '']
                  }
                }));
              }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Reward
            </Button>
          </div>

          <div className="space-y-3">
            {(genericSettings.Items || []).map((item, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  value={item}
                  onChange={(e) => {
                    const newItems = [...genericSettings.Items];
                    newItems[index] = e.target.value;
                    setConfig(prev => ({
                      ...prev,
                      GenericRewards: { ...genericSettings, Items: newItems }
                    }));
                  }}
                  placeholder="Item: random x1 or Dino: random uv100-150"
                  className="font-mono text-xs"
                />
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => {
                    const newItems = [...genericSettings.Items];
                    newItems.splice(index, 1);
                    setConfig(prev => ({
                      ...prev,
                      GenericRewards: { ...genericSettings, Items: newItems }
                    }));
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Rewards</h1>
          <p className="text-sm text-muted-foreground mt-2">Manage all reward types and tiers</p>
        </div>
        <Button onClick={saveConfig} data-testid="save-rewards-btn">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="dino" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="dino">Dino Rewards</TabsTrigger>
          <TabsTrigger value="item">Item Rewards</TabsTrigger>
          <TabsTrigger value="stackable">Stackable Rewards</TabsTrigger>
          <TabsTrigger value="command">Command Rewards</TabsTrigger>
          <TabsTrigger value="generic">Generic Rewards</TabsTrigger>
        </TabsList>

        <TabsContent value="dino" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderRewardCategory('RandomDinoRewards', 'Random Dino Rewards', 'dino')}
          </div>
        </TabsContent>

        <TabsContent value="item" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderRewardCategory('RandomItemRewards', 'Random Item Rewards', 'item')}
          </div>
        </TabsContent>

        <TabsContent value="stackable" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderRewardCategory('RandomStackableItemRewards', 'Random Stackable Item Rewards', 'item')}
          </div>
        </TabsContent>

        <TabsContent value="command" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderRewardCategory('RandomCommandRewards', 'Random Command Rewards', 'command')}
          </div>
        </TabsContent>

        <TabsContent value="generic" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderGenericRewards()}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Rewards;
