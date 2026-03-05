import React from 'react';
import { Plus, Trash2, Settings, Terminal, Shield, Zap } from 'lucide-react';
import { Switch } from '../components/ui/switch';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import BlueprintSelector from '../components/BlueprintSelector';

const GeneralSettings = ({ config, setConfig }) => {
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
          <h2 className="text-xl font-semibold">Lisans & Root Ayarları</h2>
          <p className="text-sm text-muted-foreground">Plugin lisans yapılandırması</p>
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="account-key">Account Key</Label>
          <Input
            id="account-key"
            data-testid="account-key-input"
            value={config.AccountKey || ''}
            onChange={(e) => updateConfig('AccountKey', e.target.value)}
            placeholder="Hesap anahtarınızı girin"
            className="font-mono text-xs"
          />
          <p className="text-xs text-muted-foreground">Plugin aktivasyonu için gerekli</p>
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg border border-border">
          <div>
            <Label htmlFor="auto-renew">Otomatik Lisans Yenileme</Label>
            <p className="text-xs text-muted-foreground">Lisansı otomatik olarak yenile</p>
          </div>
          <Switch
            id="auto-renew"
            checked={config.AutoRenewLicense || false}
            onCheckedChange={(checked) => updateConfig('AutoRenewLicense', checked)}
          />
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg border border-border">
          <div>
            <Label htmlFor="host-license">Host Lisansı</Label>
            <p className="text-xs text-muted-foreground">Sunucu bazlı lisans</p>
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
          <h2 className="text-xl font-semibold">Komutlar</h2>
          <p className="text-sm text-muted-foreground">Oyun içi komut yapılandırması</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="cmd-stats">İstatistikleri Kontrol Et</Label>
          <Input
            id="cmd-stats"
            value={config.Commands?.CheckStats || '/stats'}
            onChange={(e) => updateConfig('Commands.CheckStats', e.target.value)}
            placeholder="/stats"
            className="font-mono"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cmd-rewards">Ödül Al</Label>
          <Input
            id="cmd-rewards"
            value={config.Commands?.ClaimReward || '/rewards'}
            onChange={(e) => updateConfig('Commands.ClaimReward', e.target.value)}
            placeholder="/rewards"
            className="font-mono"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cmd-quests">Görevleri Kontrol Et</Label>
          <Input
            id="cmd-quests"
            value={config.Commands?.CheckQuests || '/quests'}
            onChange={(e) => updateConfig('Commands.CheckQuests', e.target.value)}
            placeholder="/quests"
            className="font-mono"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cmd-quest-details">Görev Detayları</Label>
          <Input
            id="cmd-quest-details"
            value={config.Commands?.QuestDetails || '/quest'}
            onChange={(e) => updateConfig('Commands.QuestDetails', e.target.value)}
            placeholder="/quest"
            className="font-mono"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cmd-completed">Tamamlanan Görevler</Label>
          <Input
            id="cmd-completed"
            value={config.Commands?.CheckCompletedQuests || '/completed'}
            onChange={(e) => updateConfig('Commands.CheckCompletedQuests', e.target.value)}
            placeholder="/completed"
            className="font-mono"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cmd-discord">Discord Bağla</Label>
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
          <h2 className="text-xl font-semibold">Genel Ayarlar</h2>
          <p className="text-sm text-muted-foreground">Temel plugin ayarları</p>
        </div>
      </div>

      {/* Toggle Ayarlar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { key: 'AutoClaimRewards', label: 'Otomatik Ödül Al', desc: 'Ödülleri otomatik olarak ver' },
          { key: 'DailyWeeklyAutoWipe', label: 'Günlük/Haftalık Auto Wipe', desc: 'Görevleri otomatik sıfırla' },
          { key: 'PVPKillNotification', label: 'PVP Kill Bildirimi', desc: 'Öldürmeleri bildir' },
          { key: 'SimpleSpawnerResources', label: 'Basit Spawner Kaynakları', desc: 'Basitleştirilmiş kaynak spawner' },
          { key: 'EnableHeadshotDetection', label: 'Headshot Algılama', desc: 'Kafa vuruşlarını algıla' },
          { key: 'ForceKillRangeForAll', label: 'Tüm Kill Range Zorla', desc: 'Tüm dinolar için kill range' },
        ].map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between p-4 rounded-lg border border-border">
            <div>
              <Label>{label}</Label>
              <p className="text-xs text-muted-foreground">{desc}</p>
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
          <Label>Cryo Pod Süresi (sn)</Label>
          <Input
            type="number"
            value={config.General?.CryoPodExpirationTime || 0}
            onChange={(e) => updateConfig('General.CryoPodExpirationTime', parseInt(e.target.value) || 0)}
          />
        </div>

        <div className="space-y-2">
          <Label>OSD Event Range</Label>
          <Input
            type="number"
            value={config.General?.OSDEventCompletionRange || 60}
            onChange={(e) => updateConfig('General.OSDEventCompletionRange', parseInt(e.target.value) || 60)}
          />
        </div>

        <div className="space-y-2">
          <Label>Element Vein Range</Label>
          <Input
            type="number"
            value={config.General?.ElementVeinEventCompletionRange || 60}
            onChange={(e) => updateConfig('General.ElementVeinEventCompletionRange', parseInt(e.target.value) || 60)}
          />
        </div>

        <div className="space-y-2">
          <Label>Taming Event Range</Label>
          <Input
            type="number"
            value={config.General?.TamingEventRange || 60}
            onChange={(e) => updateConfig('General.TamingEventRange', parseInt(e.target.value) || 60)}
          />
        </div>

        <div className="space-y-2">
          <Label>Event Tracking Range</Label>
          <Input
            type="number"
            value={config.General?.EventTrackingRange || 33}
            onChange={(e) => updateConfig('General.EventTrackingRange', parseInt(e.target.value) || 33)}
          />
        </div>

        <div className="space-y-2">
          <Label>Dino Kill Range</Label>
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
          <Label>Primary Map Name</Label>
          <Input
            value={config.General?.PrimaryMapName || ''}
            onChange={(e) => updateConfig('General.PrimaryMapName', e.target.value)}
            placeholder="TheIsland, Ragnarok, vb."
          />
        </div>

        <div className="space-y-2">
          <Label>Cryo Blueprint</Label>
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
            <h3 className="text-lg font-semibold">Forced Kill Range Dinolar</h3>
            <p className="text-sm text-muted-foreground">Bu dinolar için kill range zorla</p>
          </div>
        </div>

        <BlueprintSelector
          value=""
          onChange={addForcedKillRangeDino}
          type="dino"
          showPreview={false}
          placeholder="Dino seç veya manuel gir..."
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
          <h2 className="text-xl font-semibold">Honor Sistemi</h2>
          <p className="text-sm text-muted-foreground">PVP honor ayarları</p>
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 rounded-lg border border-border">
          <div>
            <Label>Honor Sistemi Aktif</Label>
            <p className="text-xs text-muted-foreground">Honor sistemini etkinleştir</p>
          </div>
          <Switch
            checked={config.HonorSystem?.Enabled || false}
            onCheckedChange={(checked) => updateConfig('HonorSystem.Enabled', checked)}
          />
        </div>

        <div className="space-y-2">
          <Label>Honorless Süresi (saniye)</Label>
          <Input
            type="number"
            value={config.HonorSystem?.HonorlessTime || 1800}
            onChange={(e) => updateConfig('HonorSystem.HonorlessTime', parseInt(e.target.value) || 1800)}
          />
          <p className="text-xs text-muted-foreground">
            Yeni ölen oyuncunun honor'sız kalacağı süre (varsayılan: 1800 = 30 dakika)
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Genel Ayarlar</h1>
        <p className="text-sm text-muted-foreground mt-1">Lisans, komutlar ve temel ayarlar</p>
      </div>

      <Tabs defaultValue="license" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="license">Lisans</TabsTrigger>
          <TabsTrigger value="commands">Komutlar</TabsTrigger>
          <TabsTrigger value="general">Genel</TabsTrigger>
          <TabsTrigger value="honor">Honor</TabsTrigger>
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
