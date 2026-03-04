import React, { useState, useEffect } from 'react';
import { Plus, Copy, Trash2, Save, X } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Switch } from '../components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';

const Quests = () => {
  const [config, setConfig] = useState({});
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingQuest, setEditingQuest] = useState(null);
  const [currentTab, setCurrentTab] = useState('Quests');

  const emptyQuest = {
    ID: Date.now(),
    Name: '',
    Description: '',
    PriorQuestID: 0,
    PermissionGroup: 'Default',
    Requirements: {},
    Rewards: {
      PreventDuplicateRewards: true,
      MinRewards: 1,
      MaxRewards: 3,
      Items: []
    }
  };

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
      toast.success('Quests saved successfully');
    } catch (error) {
      toast.error('Failed to save quests');
    }
  };

  const openAddQuestModal = () => {
    setEditingQuest({ ...emptyQuest, type: currentTab });
    setShowModal(true);
  };

  const saveQuest = () => {
    if (!editingQuest.Name) {
      toast.error('Quest name is required');
      return;
    }

    const questType = editingQuest.type;
    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig[questType]) newConfig[questType] = [];
      
      const existingIndex = newConfig[questType].findIndex(q => q.ID === editingQuest.ID);
      if (existingIndex >= 0) {
        newConfig[questType][existingIndex] = { ...editingQuest };
      } else {
        newConfig[questType].push({ ...editingQuest });
      }
      
      return newConfig;
    });

    setShowModal(false);
    setEditingQuest(null);
    toast.success('Quest saved');
    saveConfig();
  };

  const duplicateQuest = (quest, type) => {
    const newQuest = {
      ...quest,
      ID: Date.now(),
      Name: `${quest.Name} (Copy)`
    };
    
    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig[type]) newConfig[type] = [];
      newConfig[type].push(newQuest);
      return newConfig;
    });
    
    toast.success('Quest duplicated');
    saveConfig();
  };

  const deleteQuest = (questId, type) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig[type] = newConfig[type].filter(q => q.ID !== questId);
      return newConfig;
    });
    
    toast.success('Quest deleted');
    saveConfig();
  };

  const addRequirement = () => {
    if (!editingQuest.Requirements) editingQuest.Requirements = {};
    const reqKey = `Requirement${Object.keys(editingQuest.Requirements).length + 1}`;
    setEditingQuest({
      ...editingQuest,
      Requirements: {
        ...editingQuest.Requirements,
        [reqKey]: { Category: 'Built-in Stats', Stat: 'WildDinoKills', Amount: 1 }
      }
    });
  };

  const updateRequirement = (key, field, value) => {
    setEditingQuest({
      ...editingQuest,
      Requirements: {
        ...editingQuest.Requirements,
        [key]: {
          ...editingQuest.Requirements[key],
          [field]: value
        }
      }
    });
  };

  const deleteRequirement = (key) => {
    const newReqs = { ...editingQuest.Requirements };
    delete newReqs[key];
    setEditingQuest({
      ...editingQuest,
      Requirements: newReqs
    });
  };

  const addRewardItem = () => {
    setEditingQuest({
      ...editingQuest,
      Rewards: {
        ...editingQuest.Rewards,
        Items: [...(editingQuest.Rewards?.Items || []), '']
      }
    });
  };

  const updateRewardItem = (index, value) => {
    const newItems = [...editingQuest.Rewards.Items];
    newItems[index] = value;
    setEditingQuest({
      ...editingQuest,
      Rewards: {
        ...editingQuest.Rewards,
        Items: newItems
      }
    });
  };

  const deleteRewardItem = (index) => {
    const newItems = [...editingQuest.Rewards.Items];
    newItems.splice(index, 1);
    setEditingQuest({
      ...editingQuest,
      Rewards: {
        ...editingQuest.Rewards,
        Items: newItems
      }
    });
  };

  const renderQuestList = (type, title) => {
    const quests = config[type] || [];

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">{title}</h2>
          <Button
            onClick={openAddQuestModal}
            data-testid={`add-quest-${type}-btn`}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Quest
          </Button>
        </div>

        {quests.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-12">
            No quests yet. Click &quot;Add Quest&quot; to create one.
          </p>
        )}

        <div className="space-y-4">
          {quests.map((quest) => (
            <div
              key={quest.ID}
              className="p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-primary mb-2">{quest.Name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{quest.Description}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span>ID: {quest.ID}</span>
                    <span>Requirements/ID: {Object.keys(quest.Requirements || {}).length}</span>
                    <span>Rewards: {quest.Rewards?.Items?.length || 0} item</span>
                    <span>Group: {quest.PermissionGroup}</span>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => duplicateQuest(quest, type)}
                    data-testid={`duplicate-quest-${quest.ID}-btn`}
                  >
                    Duplicate
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => deleteQuest(quest.ID, type)}
                    data-testid={`delete-quest-${quest.ID}-btn`}
                  >
                    Delete
                  </Button>
                </div>
              </div>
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Quests</h1>
            <p className="text-sm text-muted-foreground mt-2">Manage main, daily, and weekly quests</p>
          </div>
        </div>

        <Tabs defaultValue="main" className="w-full" onValueChange={(value) => {
          if (value === 'main') setCurrentTab('Quests');
          if (value === 'daily') setCurrentTab('DailyQuests');
          if (value === 'weekly') setCurrentTab('WeeklyQuests');
        }}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="main">Main Quests</TabsTrigger>
            <TabsTrigger value="daily">Daily Quests</TabsTrigger>
            <TabsTrigger value="weekly">Weekly Quests</TabsTrigger>
          </TabsList>

          <TabsContent value="main" className="mt-6">
            <div className="rounded-xl border border-border bg-surface p-6">
              {renderQuestList('Quests', 'Main Quests')}
            </div>
          </TabsContent>

          <TabsContent value="daily" className="mt-6">
            <div className="rounded-xl border border-border bg-surface p-6">
              {renderQuestList('DailyQuests', 'Daily Quests')}
            </div>
          </TabsContent>

          <TabsContent value="weekly" className="mt-6">
            <div className="rounded-xl border border-border bg-surface p-6">
              {renderQuestList('WeeklyQuests', 'Weekly Quests')}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add Quest</DialogTitle>
          </DialogHeader>

          {editingQuest && (
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>ID</Label>
                  <Input
                    type="number"
                    value={editingQuest.ID}
                    onChange={(e) => setEditingQuest({ ...editingQuest, ID: parseInt(e.target.value) })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input
                    value={editingQuest.Name}
                    onChange={(e) => setEditingQuest({ ...editingQuest, Name: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={editingQuest.Description}
                    onChange={(e) => setEditingQuest({ ...editingQuest, Description: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Prior Quest ID</Label>
                  <Input
                    type="number"
                    value={editingQuest.PriorQuestID}
                    onChange={(e) => setEditingQuest({ ...editingQuest, PriorQuestID: parseInt(e.target.value) })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Permission Group</Label>
                  <Input
                    value={editingQuest.PermissionGroup}
                    onChange={(e) => setEditingQuest({ ...editingQuest, PermissionGroup: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-base">Requirements (tracking stat : amount)</Label>
                  <Button onClick={addRequirement} size="sm">
                    + Add
                  </Button>
                </div>

                {Object.entries(editingQuest.Requirements || {}).map(([key, req]) => (
                  <div key={key} className="flex gap-2 items-end">
                    <div className="flex-1 grid grid-cols-3 gap-2">
                      <div className="space-y-1">
                        <Label className="text-xs">Category</Label>
                        <Select
                          value={req.Category}
                          onValueChange={(value) => updateRequirement(key, 'Category', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Built-in Stats">Built-in Stats</SelectItem>
                            <SelectItem value="Custom">Custom</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs">Stat</Label>
                        <Select
                          value={req.Stat}
                          onValueChange={(value) => updateRequirement(key, 'Stat', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="WildDinoKills">WildDinoKills</SelectItem>
                            <SelectItem value="DinoTaming">DinoTaming</SelectItem>
                            <SelectItem value="ResourceGathering">ResourceGathering</SelectItem>
                            <SelectItem value="Crafted">Crafted</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs">Amount</Label>
                        <Input
                          type="number"
                          value={req.Amount || 1}
                          onChange={(e) => updateRequirement(key, 'Amount', parseInt(e.target.value))}
                        />
                      </div>
                    </div>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => deleteRequirement(key)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}

                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">Or type manually</Label>
                  <Input placeholder="Custom stat name..." className="text-sm" />
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-base">Rewards</Label>

                <div className="flex items-center justify-between">
                  <Label>Prevent Duplicates</Label>
                  <Switch
                    checked={editingQuest.Rewards?.PreventDuplicateRewards}
                    onCheckedChange={(checked) => setEditingQuest({
                      ...editingQuest,
                      Rewards: { ...editingQuest.Rewards, PreventDuplicateRewards: checked }
                    })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Min Rewards</Label>
                    <Input
                      type="number"
                      value={editingQuest.Rewards?.MinRewards || 1}
                      onChange={(e) => setEditingQuest({
                        ...editingQuest,
                        Rewards: { ...editingQuest.Rewards, MinRewards: parseInt(e.target.value) }
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Max Rewards</Label>
                    <Input
                      type="number"
                      value={editingQuest.Rewards?.MaxRewards || 3}
                      onChange={(e) => setEditingQuest({
                        ...editingQuest,
                        Rewards: { ...editingQuest.Rewards, MaxRewards: parseInt(e.target.value) }
                      })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Button onClick={addRewardItem} size="sm" variant="outline">
                    + Add Reward Item
                  </Button>
                  
                  {(editingQuest.Rewards?.Items || []).map((item, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={item}
                        onChange={(e) => updateRewardItem(index, e.target.value)}
                        placeholder="Item: random x1 or Dino: random uv100-150"
                        className="font-mono text-xs"
                      />
                      <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => deleteRewardItem(index)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}

                  {(editingQuest.Rewards?.Items || []).length === 0 && (
                    <p className="text-xs text-muted-foreground">No reward items. Add items above.</p>
                  )}
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-4">
                <Button variant="outline" onClick={() => setShowModal(false)}>
                  Cancel
                </Button>
                <Button onClick={saveQuest}>
                  Save
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Quests;
