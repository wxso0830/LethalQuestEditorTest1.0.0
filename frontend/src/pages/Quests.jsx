import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Save, Edit } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';

const Quests = () => {
  const [config, setConfig] = useState({});
  const [loading, setLoading] = useState(true);
  const [editingQuest, setEditingQuest] = useState(null);
  const [questType, setQuestType] = useState('Quests');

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

  const addQuest = (type) => {
    const newQuest = {
      ID: Date.now(),
      Name: 'New Quest',
      Description: 'Quest description',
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

    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig[type]) newConfig[type] = [];
      newConfig[type].push(newQuest);
      return newConfig;
    });

    setEditingQuest({ ...newQuest, type });
  };

  const updateQuest = (type, index, updatedQuest) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig[type][index] = updatedQuest;
      return newConfig;
    });
  };

  const deleteQuest = (type, index) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig[type].splice(index, 1);
      return newConfig;
    });
    toast.success('Quest deleted');
  };

  const renderQuestList = (type) => {
    const quests = config[type] || [];

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">
            {type === 'Quests' ? 'Main Quests' : type === 'DailyQuests' ? 'Daily Quests' : 'Weekly Quests'}
          </h2>
          <Button
            onClick={() => addQuest(type)}
            data-testid={`add-${type}-btn`}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Quest
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {quests.map((quest, index) => (
            <div
              key={quest.ID}
              className="p-4 rounded-lg border border-border bg-surface hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{quest.Name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{quest.Description}</p>
                  <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                    <span>ID: {quest.ID}</span>
                    <span>Requirements: {Object.keys(quest.Requirements || {}).length}</span>
                    <span>Rewards: {quest.Rewards?.Items?.length || 0}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setEditingQuest({ ...quest, type, index })}
                        data-testid={`edit-quest-${index}-btn`}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Edit Quest: {editingQuest?.Name}</DialogTitle>
                      </DialogHeader>
                      {editingQuest && (
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label>Quest Name</Label>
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
                            <Label>Quest ID</Label>
                            <Input
                              type="number"
                              value={editingQuest.ID}
                              onChange={(e) => setEditingQuest({ ...editingQuest, ID: parseInt(e.target.value) })}
                            />
                          </div>
                          <Button
                            onClick={() => {
                              updateQuest(editingQuest.type, editingQuest.index, editingQuest);
                              toast.success('Quest updated');
                            }}
                            className="w-full"
                          >
                            Save Quest
                          </Button>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => deleteQuest(type, index)}
                    data-testid={`delete-quest-${index}-btn`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
          {quests.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-8">No quests yet. Click "Add Quest" to create one.</p>
          )}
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
          <h1 className="text-4xl font-bold tracking-tight">Quests</h1>
          <p className="text-sm text-muted-foreground mt-2">Manage main, daily, and weekly quests</p>
        </div>
        <Button onClick={saveConfig} data-testid="save-quests-btn">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="main" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="main" onClick={() => setQuestType('Quests')}>Main Quests</TabsTrigger>
          <TabsTrigger value="daily" onClick={() => setQuestType('DailyQuests')}>Daily Quests</TabsTrigger>
          <TabsTrigger value="weekly" onClick={() => setQuestType('WeeklyQuests')}>Weekly Quests</TabsTrigger>
        </TabsList>

        <TabsContent value="main" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderQuestList('Quests')}
          </div>
        </TabsContent>

        <TabsContent value="daily" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderQuestList('DailyQuests')}
          </div>
        </TabsContent>

        <TabsContent value="weekly" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderQuestList('WeeklyQuests')}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Quests;