import React from 'react';
import { Plus, Trash2, Settings, Terminal, Shield, Zap } from 'lucide-react';
import { Switch } from '../components/ui/switch';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import BlueprintSelector from '../components/BlueprintSelector';
import { useLanguage } from '../i18n/LanguageContext';

const GeneralSettings = ({ config, setConfig }) => {
  const { t } = useLanguage();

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

  const addForcedKillRangeDino = (value) => {
    if (!value) return;
    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig.General) newConfig.General = {};
      if (!newConfig.General.ForcedKillRangeDinos) newConfig.General.ForcedKillRangeDinos = [];
      newConfig.General.ForcedKillRangeDinos.push(value);
      return newConfig;
    });
  };

  const deleteForcedKillRangeDino = (index) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig.General.ForcedKillRangeDinos.splice(index, 1);
      return newConfig;
    });
  };

  const renderLicenseSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-border">
        <Shield className="w-6 h-6 text-primary" />
        <div>
          <h2 className="text-xl font-semibold">{t('general.licenseSettings')}</h2>
          <p className="text-sm text-muted-foreground">{t('general.licenseDesc')}</p>
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="account-key">{t('general.accountKey')}</Label>
          <Input
            id="account-key"
            data-testid="account-key-input"
            value={config.AccountKey || ''}
            onChange={(e) => updateConfig('AccountKey', e.target.value)}
            placeholder={t('general.accountKeyPlaceholder')}
            className="font-mono text-xs"
          />
          <p className="text-xs text-muted-foreground">{t('general.accountKeyDesc')}</p>
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg border border-border">
          <div>
            <Label htmlFor="auto-renew">{t('general.autoRenewLicense')}</Label>
            <p className="text-xs text-muted-foreground">{t('general.autoRenewDesc')}</p>
          </div>
          <Switch
            id="auto-renew"
            checked={config.AutoRenewLicense || false}
            onCheckedChange={(checked) => updateConfig('AutoRenewLicense', checked)}
          />
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg border border-border">
          <div>
            <Label htmlFor="host-license">{t('general.hostLicense')}</Label>
            <p className="text-xs text-muted-foreground">{t('general.hostLicenseDesc')}</p>
          </div>
          <Switch
            id="host-license"
            checked={config.HostLicense || false}
            onCheckedChange={(checked) => updateConfig('HostLicense', checked)}
          />
        </div>
      </div>
    </div>
  );

  const renderCommandsSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-border">
        <Terminal className="w-6 h-6 text-primary" />
        <div>
          <h2 className="text-xl font-semibold">{t('general.commandsTitle')}</h2>
          <p className="text-sm text-muted-foreground">{t('general.commandsDesc')}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="cmd-stats">{t('general.cmdCheckStats')}</Label>
          <Input
            id="cmd-stats"
            value={config.Commands?.CheckStats || '/stats'}
            onChange={(e) => updateConfig('Commands.CheckStats', e.target.value)}
            placeholder="/stats"
            className="font-mono"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cmd-rewards">{t('general.cmdClaimReward')}</Label>
          <Input
            id="cmd-rewards"
            value={config.Commands?.ClaimReward || '/rewards'}
            onChange={(e) => updateConfig('Commands.ClaimReward', e.target.value)}
            placeholder="/rewards"
            className="font-mono"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cmd-quests">{t('general.cmdCheckQuests')}</Label>
          <Input
            id="cmd-quests"
            value={config.Commands?.CheckQuests || '/quests'}
            onChange={(e) => updateConfig('Commands.CheckQuests', e.target.value)}
            placeholder="/quests"
            className="font-mono"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cmd-quest-details">{t('general.cmdQuestDetails')}</Label>
          <Input
            id="cmd-quest-details"
            value={config.Commands?.QuestDetails || '/quest'}
            onChange={(e) => updateConfig('Commands.QuestDetails', e.target.value)}
            placeholder="/quest"
            className="font-mono"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cmd-completed">{t('general.cmdCompletedQuests')}</Label>
          <Input
            id="cmd-completed"
            value={config.Commands?.CheckCompletedQuests || '/completed'}
            onChange={(e) => updateConfig('Commands.CheckCompletedQuests', e.target.value)}
            placeholder="/completed"
            className="font-mono"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cmd-discord">{t('general.cmdLinkDiscord')}</Label>
          <Input
            id="cmd-discord"
            value={config.Commands?.LinkDiscord || '/linkstats'}
            onChange={(e) => updateConfig('Commands.LinkDiscord', e.target.value)}
            placeholder="/linkstats"
            className="font-mono"
          />
        </div>
      </div>
    </div>
  );

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-border">
        <Settings className="w-6 h-6 text-primary" />
        <div>
          <h2 className="text-xl font-semibold">{t('general.generalTitle')}</h2>
          <p className="text-sm text-muted-foreground">{t('general.generalDesc')}</p>
        </div>
      </div>

      {/* Toggle Ayarlar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { key: 'AutoClaimRewards', label: t('general.autoClaimRewards'), desc: t('general.autoClaimDesc') },
          { key: 'DailyWeeklyAutoWipe', label: t('general.dailyWeeklyAutoWipe'), desc: t('general.autoWipeDesc') },
          { key: 'PVPKillNotification', label: t('general.pvpKillNotification'), desc: t('general.pvpKillDesc') },
          { key: 'SimpleSpawnerResources', label: t('general.simpleSpawnerResources'), desc: '' },
          { key: 'EnableHeadshotDetection', label: t('general.enableHeadshotDetection'), desc: t('general.headshotDesc') },
          { key: 'ForceKillRangeForAll', label: t('general.forceKillRangeForAll'), desc: t('general.forceKillDesc') },
        ].map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between p-4 rounded-lg border border-border">
            <div>
              <Label>{label}</Label>
              {desc && <p className="text-xs text-muted-foreground">{desc}</p>}
            </div>
            <Switch
              checked={config.General?.[key] || false}
              onCheckedChange={(checked) => updateConfig(`General.${key}`, checked)}
            />
          </div>
        ))}
      </div>

      {/* Sayısal Ayarlar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
        <div className="space-y-2">
          <Label>{t('general.cryoPodExpiration')}</Label>
          <Input
            type="number"
            value={config.General?.CryoPodExpirationTime || 0}
            onChange={(e) => updateConfig('General.CryoPodExpirationTime', parseInt(e.target.value) || 0)}
          />
        </div>

        <div className="space-y-2">
          <Label>{t('general.osdEventRange')}</Label>
          <Input
            type="number"
            value={config.General?.OSDEventCompletionRange || 60}
            onChange={(e) => updateConfig('General.OSDEventCompletionRange', parseInt(e.target.value) || 60)}
          />
        </div>

        <div className="space-y-2">
          <Label>{t('general.elementVeinRange')}</Label>
          <Input
            type="number"
            value={config.General?.ElementVeinEventCompletionRange || 60}
            onChange={(e) => updateConfig('General.ElementVeinEventCompletionRange', parseInt(e.target.value) || 60)}
          />
        </div>

        <div className="space-y-2">
          <Label>{t('general.tamingEventRange')}</Label>
          <Input
            type="number"
            value={config.General?.TamingEventRange || 60}
            onChange={(e) => updateConfig('General.TamingEventRange', parseInt(e.target.value) || 60)}
          />
        </div>

        <div className="space-y-2">
          <Label>{t('general.eventTrackingRange')}</Label>
          <Input
            type="number"
            value={config.General?.EventTrackingRange || 33}
            onChange={(e) => updateConfig('General.EventTrackingRange', parseInt(e.target.value) || 33)}
          />
        </div>

        <div className="space-y-2">
          <Label>{t('general.dinoKillRange')}</Label>
          <Input
            type="number"
            value={config.General?.DinoKillRange || 15}
            onChange={(e) => updateConfig('General.DinoKillRange', parseInt(e.target.value) || 15)}
          />
        </div>
      </div>

      {/* Primary Map & Cryo BP */}
      <div className="space-y-4 pt-4">
        <div className="space-y-2">
          <Label>{t('general.primaryMapName')}</Label>
          <Input
            value={config.General?.PrimaryMapName || ''}
            onChange={(e) => updateConfig('General.PrimaryMapName', e.target.value)}
            placeholder="TheIsland, Ragnarok, vb."
          />
        </div>

        <div className="space-y-2">
          <Label>{t('general.cryoBlueprint')}</Label>
          <Input
            value={config.General?.CryoBP || ''}
            onChange={(e) => updateConfig('General.CryoBP', e.target.value)}
            placeholder="Blueprint'/Game/Extinction/CoreBlueprints/Weapons/PrimalItem_WeaponEmptyCryopod.PrimalItem_WeaponEmptyCryopod'"
            className="font-mono text-xs"
          />
        </div>
      </div>

      {/* Forced Kill Range Dinos */}
      <div className="space-y-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">{t('general.forcedKillRangeDinos')}</h3>
            <p className="text-sm text-muted-foreground">{t('general.forcedKillRangeDesc')}</p>
          </div>
        </div>

        <BlueprintSelector
          value=""
          onChange={addForcedKillRangeDino}
          type="dino"
          showPreview={false}
          placeholder={t('wiki.dinoSelect')}
        />

        {(config.General?.ForcedKillRangeDinos || []).length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {(config.General?.ForcedKillRangeDinos || []).map((dino, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border bg-card">
                <span className="font-mono text-xs truncate flex-1">{dino}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive hover:text-destructive ml-2"
                  onClick={() => deleteForcedKillRangeDino(index)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderHonorSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-border">
        <Zap className="w-6 h-6 text-primary" />
        <div>
          <h2 className="text-xl font-semibold">{t('general.honorSystem')}</h2>
          <p className="text-sm text-muted-foreground">{t('general.honorDesc')}</p>
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 rounded-lg border border-border">
          <div>
            <Label>{t('general.honorEnabled')}</Label>
            <p className="text-xs text-muted-foreground">{t('general.honorEnabledDesc')}</p>
          </div>
          <Switch
            checked={config.HonorSystem?.Enabled || false}
            onCheckedChange={(checked) => updateConfig('HonorSystem.Enabled', checked)}
          />
        </div>

        <div className="space-y-2">
          <Label>{t('general.honorlessTime')}</Label>
          <Input
            type="number"
            value={config.HonorSystem?.HonorlessTime || 1800}
            onChange={(e) => updateConfig('HonorSystem.HonorlessTime', parseInt(e.target.value) || 1800)}
          />
          <p className="text-xs text-muted-foreground">
            {t('general.honorlessTimeDesc')}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('general.title')}</h1>
        <p className="text-sm text-muted-foreground mt-1">{t('general.subtitle')}</p>
      </div>

      <Tabs defaultValue="license" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="license">{t('general.license')}</TabsTrigger>
          <TabsTrigger value="commands">{t('general.commands')}</TabsTrigger>
          <TabsTrigger value="general">{t('general.generalSettings')}</TabsTrigger>
          <TabsTrigger value="honor">{t('general.honor')}</TabsTrigger>
        </TabsList>

        <TabsContent value="license" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderLicenseSettings()}
          </div>
        </TabsContent>

        <TabsContent value="commands" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderCommandsSettings()}
          </div>
        </TabsContent>

        <TabsContent value="general" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderGeneralSettings()}
          </div>
        </TabsContent>

        <TabsContent value="honor" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderHonorSettings()}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default GeneralSettings;
