import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import BlueprintSelector from '../components/BlueprintSelector';

const Rewards = () => {
  const [config, setConfig] = useState({});
  const [loading, setLoading] = useState(true);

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

  const renderRewardTier = (category, tier) => {
    const rewards = config[category]?.[tier] || [];
    
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{tier}</h3>
          <Button
            onClick={() => addReward(category, tier)}
            size="sm"
            data-testid={`add-${category}-${tier}-btn`}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Reward
          </Button>
        </div>

        <div className="space-y-3">
          {rewards.map((reward, index) => (
            <div key={index} className="flex gap-2">
              <BlueprintSelector
                value={reward}
                onChange={(value) => updateReward(category, tier, index, value)}
                type={category === 'RandomDinoRewards' ? 'dino' : 'item'}
                placeholder="Select or paste blueprint path..."
              />
              <Button
                variant="destructive"
                size="icon"
                onClick={() => deleteReward(category, tier, index)}
                data-testid={`delete-reward-${index}-btn`}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
          {rewards.length === 0 && (
            <p className="text-sm text-muted-foreground">No rewards in this tier. Click "Add Reward" to start.</p>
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
          <h1 className="text-4xl font-bold tracking-tight">Rewards</h1>
          <p className="text-sm text-muted-foreground mt-2">Manage dino, item, and stackable rewards</p>
        </div>
        <Button onClick={saveConfig} data-testid="save-rewards-btn">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="dino" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="dino">Dino Rewards</TabsTrigger>
          <TabsTrigger value="item">Item Rewards</TabsTrigger>
          <TabsTrigger value="stackable">Stackable Items</TabsTrigger>
        </TabsList>

        <TabsContent value="dino" className="space-y-6 mt-6">
          <div className="rounded-xl border border-border bg-surface p-6 space-y-6">
            <h2 className="text-2xl font-semibold">Random Dino Rewards</h2>
            {renderRewardTier('RandomDinoRewards', 'Tier1')}
            {renderRewardTier('RandomDinoRewards', 'Tier2')}
            {renderRewardTier('RandomDinoRewards', 'Tier3')}
          </div>
        </TabsContent>

        <TabsContent value="item" className="space-y-6 mt-6">
          <div className="rounded-xl border border-border bg-surface p-6 space-y-6">
            <h2 className="text-2xl font-semibold">Random Item Rewards</h2>
            {renderRewardTier('RandomItemRewards', 'Tier1')}
            {renderRewardTier('RandomItemRewards', 'Tier2')}
            {renderRewardTier('RandomItemRewards', 'Tier3')}
          </div>
        </TabsContent>

        <TabsContent value="stackable" className="space-y-6 mt-6">
          <div className="rounded-xl border border-border bg-surface p-6 space-y-6">
            <h2 className="text-2xl font-semibold">Random Stackable Item Rewards</h2>
            {renderRewardTier('RandomStackableItemRewards', 'Tier1')}
            {renderRewardTier('RandomStackableItemRewards', 'Tier2')}
            {renderRewardTier('RandomStackableItemRewards', 'Tier3')}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Rewards;