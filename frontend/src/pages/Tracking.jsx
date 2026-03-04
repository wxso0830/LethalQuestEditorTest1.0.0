import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const Tracking = () => {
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
      toast.success('Tracking configuration saved successfully');
    } catch (error) {
      toast.error('Failed to save tracking configuration');
    }
  };

  const addTrackingItem = (category, key) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig.CustomTracking) newConfig.CustomTracking = {};
      if (!newConfig.CustomTracking[category]) newConfig.CustomTracking[category] = {};
      if (!newConfig.CustomTracking[category][key]) newConfig.CustomTracking[category][key] = [];
      newConfig.CustomTracking[category][key].push('');
      return newConfig;
    });
  };

  const updateTrackingItem = (category, key, index, value) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig.CustomTracking[category][key][index] = value;
      return newConfig;
    });
  };

  const deleteTrackingItem = (category, key, index) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig.CustomTracking[category][key].splice(index, 1);
      return newConfig;
    });
  };

  const renderTrackingCategory = (category, title) => {
    const items = config.CustomTracking?.[category] || {};

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
        </div>

        {Object.keys(items).length === 0 && (
          <p className="text-sm text-muted-foreground">No tracking items configured.</p>
        )}

        {Object.entries(items).map(([key, values]) => (
          <div key={key} className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-base">{key}</Label>
              <Button
                onClick={() => addTrackingItem(category, key)}
                size="sm"
                data-testid={`add-${category}-${key}-btn`}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Item
              </Button>
            </div>

            <div className="space-y-2">
              {values.map((value, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={value}
                    onChange={(e) => updateTrackingItem(category, key, index, e.target.value)}
                    placeholder="Blueprint path or Entity ID..."
                    className="font-mono text-xs"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => deleteTrackingItem(category, key, index)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Tracking</h1>
          <p className="text-sm text-muted-foreground mt-2">Custom tracking configuration</p>
        </div>
        <Button onClick={saveConfig} data-testid="save-tracking-btn">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="dino-kills" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="dino-kills">Dino Kills</TabsTrigger>
          <TabsTrigger value="dino-taming">Dino Taming</TabsTrigger>
          <TabsTrigger value="resource">Resource Gathering</TabsTrigger>
          <TabsTrigger value="other">Other</TabsTrigger>
        </TabsList>

        <TabsContent value="dino-kills" className="space-y-6 mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderTrackingCategory('DinoKills', 'Dino Kills Tracking')}
          </div>
        </TabsContent>

        <TabsContent value="dino-taming" className="space-y-6 mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderTrackingCategory('DinoTaming', 'Dino Taming Tracking')}
          </div>
        </TabsContent>

        <TabsContent value="resource" className="space-y-6 mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderTrackingCategory('ResourceGathering', 'Resource Gathering Tracking')}
          </div>
        </TabsContent>

        <TabsContent value="other" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-border bg-surface p-6">
              {renderTrackingCategory('Crafted', 'Crafted Items')}
            </div>
            <div className="rounded-xl border border-border bg-surface p-6">
              {renderTrackingCategory('StructuresDestroyed', 'Structures Destroyed')}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Tracking;