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
          <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
            <h2 className="text-2xl font-semibold">General Settings</h2>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="auto-claim">Auto Claim Rewards</Label>
              <Switch
                id="auto-claim"
                checked={config.General?.AutoClaimRewards || false}
                onCheckedChange={(checked) => updateConfig('General.AutoClaimRewards', checked)}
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

            <div className="space-y-2">
              <Label htmlFor="event-range">Event Tracking Range</Label>
              <Input
                id="event-range"
                type="number"
                value={config.General?.EventTrackingRange || 33}
                onChange={(e) => updateConfig('General.EventTrackingRange', parseInt(e.target.value))}
              />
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