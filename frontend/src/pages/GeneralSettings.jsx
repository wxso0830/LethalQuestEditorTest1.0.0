import React, { useState, useEffect } from 'react';
import { Save, HelpCircle } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import { Switch } from '../components/ui/switch';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const GeneralSettings = () => {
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
      toast.success('Configuration saved successfully');
    } catch (error) {
      toast.error('Failed to save configuration');
    }
  };

  const updateConfig = (path, value) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      const keys = path.split('.');
      let current = newConfig;
      
      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {};
        current = current[keys[i]];
      }
      
      current[keys[keys.length - 1]] = value;
      return newConfig;
    });
  };

  const addForcedKillRangeDino = () => {
    const dino = prompt('Enter dino blueprint path or entity ID:');
    if (!dino) return;

    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig.General) newConfig.General = {};
      if (!newConfig.General.ForcedKillRangeDinos) newConfig.General.ForcedKillRangeDinos = [];
      newConfig.General.ForcedKillRangeDinos.push(dino);
      return newConfig;
    });
    toast.success('Dino added');
  };

  const deleteForcedKillRangeDino = (index) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig.General.ForcedKillRangeDinos.splice(index, 1);
      return newConfig;
    });
  };

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">General Settings</h1>
          <p className="text-sm text-muted-foreground mt-2">License, Commands, and Core Settings</p>
        </div>
        <Button onClick={saveConfig} data-testid="save-config-btn">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="commands" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="license">License & Root</TabsTrigger>
          <TabsTrigger value="commands">Commands</TabsTrigger>
          <TabsTrigger value="general">General Settings</TabsTrigger>
          <TabsTrigger value="honor">Honor System</TabsTrigger>
        </TabsList>

        <TabsContent value="license" className="space-y-6 mt-6">
          <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
            <h2 className="text-2xl font-semibold">License & Root Settings</h2>
            
            <div className="space-y-2">
              <Label htmlFor="account-key" className="flex items-center gap-2">
                Account Key
                <HelpCircle className="w-4 h-4 text-muted-foreground" />
              </Label>
              <Input
                id="account-key"
                data-testid="account-key-input"
                value={config.AccountKey || ''}
                onChange={(e) => updateConfig('AccountKey', e.target.value)}
                placeholder="Enter your account key"
                className="font-mono text-xs"
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="auto-renew">Auto Renew License</Label>
              <Switch
                id="auto-renew"
                data-testid="auto-renew-toggle"
                checked={config.AutoRenewLicense || false}
                onCheckedChange={(checked) => updateConfig('AutoRenewLicense', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="host-license">Host License</Label>
              <Switch
                id="host-license"
                data-testid="host-license-toggle"
                checked={config.HostLicense || false}
                onCheckedChange={(checked) => updateConfig('HostLicense', checked)}
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="commands" className="space-y-6 mt-6">
          <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
            <h2 className="text-2xl font-semibold">Commands Configuration</h2>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cmd-stats">Check Stats</Label>
                <Input
                  id="cmd-stats"
                  data-testid="command-stats-input"
                  value={config.Commands?.CheckStats || '/stats'}
                  onChange={(e) => updateConfig('Commands.CheckStats', e.target.value)}
                  placeholder="/stats"
                  className="font-mono"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cmd-rewards">Claim Reward</Label>
                <Input
                  id="cmd-rewards"
                  data-testid="command-rewards-input"
                  value={config.Commands?.ClaimReward || '/rewards'}
                  onChange={(e) => updateConfig('Commands.ClaimReward', e.target.value)}
                  placeholder="/rewards"
                  className="font-mono"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cmd-quests">Check Quests</Label>
                <Input
                  id="cmd-quests"
                  data-testid="command-quests-input"
                  value={config.Commands?.CheckQuests || '/quests'}
                  onChange={(e) => updateConfig('Commands.CheckQuests', e.target.value)}
                  placeholder="/quests"
                  className="font-mono"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cmd-quest-details">Quest Details</Label>
                <Input
                  id="cmd-quest-details"
                  data-testid="command-quest-details-input"
                  value={config.Commands?.QuestDetails || '/quest'}
                  onChange={(e) => updateConfig('Commands.QuestDetails', e.target.value)}
                  placeholder="/quest"
                  className="font-mono"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cmd-completed">Check Completed Quests</Label>
                <Input
                  id="cmd-completed"
                  data-testid="command-completed-input"
                  value={config.Commands?.CheckCompletedQuests || '/completed'}
                  onChange={(e) => updateConfig('Commands.CheckCompletedQuests', e.target.value)}
                  placeholder="/completed"
                  className="font-mono"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cmd-discord">Link Discord</Label>
                <Input
                  id="cmd-discord"
                  data-testid="command-discord-input"
                  value={config.Commands?.LinkDiscord || '/linkdiscord'}
                  onChange={(e) => updateConfig('Commands.LinkDiscord', e.target.value)}
                  placeholder="/linkdiscord"
                  className="font-mono"
                />
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="general" className="space-y-6 mt-6">
          <div className="rounded-xl border border-border bg-surface p-6 space-y-6">
            <h2 className="text-2xl font-semibold">General Settings</h2>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="auto-claim">Auto Claim Rewards</Label>
              <Switch
                id="auto-claim"
                checked={config.General?.AutoClaimRewards || false}
                onCheckedChange={(checked) => updateConfig('General.AutoClaimRewards', checked)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cryo-expiration">Cryo Pod Expiration Time</Label>
              <Input
                id="cryo-expiration"
                type="number"
                value={config.General?.CryoPodExpirationTime || 1}
                onChange={(e) => updateConfig('General.CryoPodExpirationTime', parseInt(e.target.value))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cryo-bp">Cryo BP</Label>
              <Input
                id="cryo-bp"
                value={config.General?.CryoBP || "Blueprint'/Game/Extinction/CoreBlueprints/Weapons/PrimalItem_WeaponEmptyCryopod.PrimalItem_WeaponEmptyCryopod'"}
                onChange={(e) => updateConfig('General.CryoBP', e.target.value)}
                className="font-mono text-xs"
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="auto-wipe">Daily Weekly Auto Wipe</Label>
              <Switch
                id="auto-wipe"
                checked={config.General?.DailyWeeklyAutoWipe || false}
                onCheckedChange={(checked) => updateConfig('General.DailyWeeklyAutoWipe', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="pvp-notif">PVP Kill Notification</Label>
              <Switch
                id="pvp-notif"
                checked={config.General?.PVPKillNotification || false}
                onCheckedChange={(checked) => updateConfig('General.PVPKillNotification', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="simple-spawner">Simple Spawner Resources</Label>
              <Switch
                id="simple-spawner"
                checked={config.General?.SimpleSpawnerResources || false}
                onCheckedChange={(checked) => updateConfig('General.SimpleSpawnerResources', checked)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="primary-map">Primary Map Name</Label>
              <Input
                id="primary-map"
                value={config.General?.PrimaryMapName || ''}
                onChange={(e) => updateConfig('General.PrimaryMapName', e.target.value)}
                placeholder="TheIsland"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="osd-range">OSD Event Completion Range</Label>
              <Input
                id="osd-range"
                type="number"
                value={config.General?.OSDEventCompletionRange || 60}
                onChange={(e) => updateConfig('General.OSDEventCompletionRange', parseInt(e.target.value))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="element-range">Element Vein Event Completion Range</Label>
              <Input
                id="element-range"
                type="number"
                value={config.General?.ElementVeinEventCompletionRange || 60}
                onChange={(e) => updateConfig('General.ElementVeinEventCompletionRange', parseInt(e.target.value))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="taming-range">Taming Event Range</Label>
              <Input
                id="taming-range"
                type="number"
                value={config.General?.TamingEventRange || 60}
                onChange={(e) => updateConfig('General.TamingEventRange', parseInt(e.target.value))}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="headshot">Enable Headshot Detection</Label>
              <Switch
                id="headshot"
                checked={config.General?.EnableHeadshotDetection || false}
                onCheckedChange={(checked) => updateConfig('General.EnableHeadshotDetection', checked)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="event-tracking-range">Event Tracking Range</Label>
              <Input
                id="event-tracking-range"
                type="number"
                value={config.General?.EventTrackingRange || 33}
                onChange={(e) => updateConfig('General.EventTrackingRange', parseInt(e.target.value))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dino-kill-range">Dino Kill Range</Label>
              <Input
                id="dino-kill-range"
                type="number"
                value={config.General?.DinoKillRange || 15}
                onChange={(e) => updateConfig('General.DinoKillRange', parseInt(e.target.value))}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="force-kill-range">Force Kill Range For All</Label>
              <Switch
                id="force-kill-range"
                checked={config.General?.ForceKillRangeForAll || false}
                onCheckedChange={(checked) => updateConfig('General.ForceKillRangeForAll', checked)}
              />
            </div>

            <div className="border-t border-border pt-6 mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Forced Kill Range Dinos</h3>
                <Button onClick={addForcedKillRangeDino} size="sm">
                  + Add
                </Button>
              </div>

              <div className="space-y-2">
                {(config.General?.ForcedKillRangeDinos || []).map((dino, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border bg-card">
                    <span className="font-mono text-sm">{dino}</span>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteForcedKillRangeDino(index)}
                    >
                      Delete
                    </Button>
                  </div>
                ))}
                {(config.General?.ForcedKillRangeDinos || []).length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No dinos added. Click &quot;+ Add&quot; to add one.
                  </p>
                )}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="honor" className="space-y-6 mt-6">
          <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
            <h2 className="text-2xl font-semibold">Honor System</h2>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="honor-enabled">Enable Honor System</Label>
              <Switch
                id="honor-enabled"
                checked={config.HonorSystem?.Enabled || false}
                onCheckedChange={(checked) => updateConfig('HonorSystem.Enabled', checked)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="honorless-time">Honorless Time (seconds)</Label>
              <Input
                id="honorless-time"
                type="number"
                value={config.HonorSystem?.HonorlessTime || 1800}
                onChange={(e) => updateConfig('HonorSystem.HonorlessTime', parseInt(e.target.value))}
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default GeneralSettings;