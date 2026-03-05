import React from 'react';
import { Database, Settings, Users, Map, BarChart3 } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Switch } from '../components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Textarea } from '../components/ui/textarea';

const SettingsPage = ({ config, setConfig }) => {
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

  const renderMySQLSettings = () => {
    const mysql = config.Mysql || {};

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-border">
          <Database className="w-6 h-6 text-primary" />
          <div>
            <h2 className="text-xl font-semibold">MySQL Bağlantısı</h2>
            <p className="text-sm text-muted-foreground">Veritabanı bağlantı ayarları</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="mysql-host">Host</Label>
            <Input
              id="mysql-host"
              value={mysql.MysqlHost || 'localhost'}
              onChange={(e) => updateConfig('Mysql.MysqlHost', e.target.value)}
              placeholder="localhost"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="mysql-port">Port</Label>
            <Input
              id="mysql-port"
              type="number"
              value={mysql.MysqlPort || 3306}
              onChange={(e) => updateConfig('Mysql.MysqlPort', parseInt(e.target.value) || 3306)}
              placeholder="3306"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="mysql-user">Kullanıcı Adı</Label>
            <Input
              id="mysql-user"
              value={mysql.MysqlUser || 'root'}
              onChange={(e) => updateConfig('Mysql.MysqlUser', e.target.value)}
              placeholder="root"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="mysql-pass">Şifre</Label>
            <Input
              id="mysql-pass"
              type="password"
              value={mysql.MysqlPass || ''}
              onChange={(e) => updateConfig('Mysql.MysqlPass', e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="mysql-db">Veritabanı Adı</Label>
            <Input
              id="mysql-db"
              value={mysql.MysqlDB || 'arksa_quest'}
              onChange={(e) => updateConfig('Mysql.MysqlDB', e.target.value)}
              placeholder="arksa_quest"
            />
          </div>
        </div>
      </div>
    );
  };

  const renderUISettings = () => {
    const ui = config.UI || {};

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-border">
          <Settings className="w-6 h-6 text-primary" />
          <div>
            <h2 className="text-xl font-semibold">UI Ayarları</h2>
            <p className="text-sm text-muted-foreground">Oyun içi arayüz konfigürasyonu</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="info-title">Bilgi Kutusu Başlığı</Label>
            <Input
              id="info-title"
              value={ui.InformationBoxTitle || 'General Information'}
              onChange={(e) => updateConfig('UI.InformationBoxTitle', e.target.value)}
              placeholder="General Information"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="info-content">Bilgi Kutusu İçeriği</Label>
            <Textarea
              id="info-content"
              value={ui.InformationBoxContent || ''}
              onChange={(e) => updateConfig('UI.InformationBoxContent', e.target.value)}
              placeholder="Bilgi kutusu içeriği..."
              rows={4}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="include-timed">Zamanlı Görevleri Aktif'te Göster</Label>
            <Switch
              id="include-timed"
              checked={ui.IncludeTimedQuestsInActive || false}
              onCheckedChange={(checked) => updateConfig('UI.IncludeTimedQuestsInActive', checked)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="stats-table">Player Stats Table</Label>
              <Input
                id="stats-table"
                value={ui.PlayerStatsTable || ''}
                onChange={(e) => updateConfig('UI.PlayerStatsTable', e.target.value)}
                placeholder="LethalQuestsAscended_stats"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="trackers-table">Player Trackers Table</Label>
              <Input
                id="trackers-table"
                value={ui.PlayerTrackersTable || ''}
                onChange={(e) => updateConfig('UI.PlayerTrackersTable', e.target.value)}
                placeholder="LethalQuestsAscended_stats"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="leaderboard-table">Player Leaderboard Table</Label>
              <Input
                id="leaderboard-table"
                value={ui.PlayerLeaderboardTable || ''}
                onChange={(e) => updateConfig('UI.PlayerLeaderboardTable', e.target.value)}
                placeholder="LethalQuestsAscended_stats"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="show-player-stats">Gösterilecek Player Stats</Label>
            <Input
              id="show-player-stats"
              value={ui.ShowPlayerStats || ''}
              onChange={(e) => updateConfig('UI.ShowPlayerStats', e.target.value)}
              placeholder="TotalDeaths,TamedDinos,WildDinoKills,..."
              className="font-mono text-xs"
            />
            <p className="text-xs text-muted-foreground">Virgülle ayrılmış stat isimleri</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="player-leaderboard-stats">Player Leaderboard Stats</Label>
            <Input
              id="player-leaderboard-stats"
              value={ui.PlayerLeaderboardStats || ''}
              onChange={(e) => updateConfig('UI.PlayerLeaderboardStats', e.target.value)}
              placeholder="TotalDeaths,TamedDinos,..."
              className="font-mono text-xs"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tribe-leaderboard-stats">Tribe Leaderboard Stats</Label>
            <Input
              id="tribe-leaderboard-stats"
              value={ui.TribeLeaderboardStats || ''}
              onChange={(e) => updateConfig('UI.TribeLeaderboardStats', e.target.value)}
              placeholder="TotalDeaths,TamedDinos,..."
              className="font-mono text-xs"
            />
          </div>
        </div>
      </div>
    );
  };

  const renderNameMapping = () => {
    const nameMapping = config.NameMapping || {};

    const defaultMappings = [
      { key: 'PlayerKills', default: 'Killed Players' },
      { key: 'WildDinoKills', default: 'Wild Dinos Killed' },
      { key: 'MinutesPlayed', default: 'Minutes Played' },
      { key: 'TotalDeaths', default: 'Total Deaths' },
      { key: 'TribeScore', default: 'Tribe Score' },
      { key: 'TamedDinos', default: 'Tamed Dinos' },
      { key: 'QuestsCompleted', default: 'Quests Completed' },
      { key: 'DailyQuestsCompleted', default: 'Daily Quests Completed' },
      { key: 'WeeklyQuestsCompleted', default: 'Weekly Quests Completed' },
    ];

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-border">
          <Users className="w-6 h-6 text-primary" />
          <div>
            <h2 className="text-xl font-semibold">İsim Eşleştirme</h2>
            <p className="text-sm text-muted-foreground">Stat isimlerini özelleştirin</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {defaultMappings.map(({ key, default: defaultValue }) => (
            <div key={key} className="space-y-2">
              <Label htmlFor={`name-${key}`} className="text-xs text-muted-foreground">
                {key}
              </Label>
              <Input
                id={`name-${key}`}
                value={nameMapping[key] || defaultValue}
                onChange={(e) => updateConfig(`NameMapping.${key}`, e.target.value)}
                placeholder={defaultValue}
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderDynamicStats = () => {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-border">
          <BarChart3 className="w-6 h-6 text-primary" />
          <div>
            <h2 className="text-xl font-semibold">Dynamic Stats</h2>
            <p className="text-sm text-muted-foreground">Dinamik istatistik ayarları</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="dynamic-stats">Dynamic Stats</Label>
            <Input
              id="dynamic-stats"
              value={config.DynamicStats || ''}
              onChange={(e) => updateConfig('DynamicStats', e.target.value)}
              placeholder="MinutesPlayed,TotalDeaths,PlayerKills"
              className="font-mono text-xs"
            />
            <p className="text-xs text-muted-foreground">Virgülle ayrılmış stat isimleri</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tribe-formula">Tribe Score Formula</Label>
            <Textarea
              id="tribe-formula"
              value={config.TribeScoreFormula || ''}
              onChange={(e) => updateConfig('TribeScoreFormula', e.target.value)}
              placeholder="Tribe puanı hesaplama formülü..."
              rows={3}
              className="font-mono text-xs"
            />
          </div>
        </div>
      </div>
    );
  };

  const renderStatRestrictions = () => {
    const restrictions = config.StatRestrictions || {};

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-border">
          <Settings className="w-6 h-6 text-primary" />
          <div>
            <h2 className="text-xl font-semibold">Stat Kısıtlamaları</h2>
            <p className="text-sm text-muted-foreground">Level ve stat sınırlamaları</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="kill-min-level">Öldürme Min Level</Label>
            <Input
              id="kill-min-level"
              type="number"
              value={restrictions.KillingMinimumLevel || 5}
              onChange={(e) => updateConfig('StatRestrictions.KillingMinimumLevel', parseInt(e.target.value) || 0)}
            />
            <p className="text-xs text-muted-foreground">Minimum oyuncu seviyesi kill sayılması için</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tame-min-level">Evcilleştirme Min Level</Label>
            <Input
              id="tame-min-level"
              type="number"
              value={restrictions.TamingMinimumLevel || 5}
              onChange={(e) => updateConfig('StatRestrictions.TamingMinimumLevel', parseInt(e.target.value) || 0)}
            />
            <p className="text-xs text-muted-foreground">Minimum oyuncu seviyesi tame sayılması için</p>
          </div>

          <div className="flex items-center justify-between md:col-span-2">
            <div>
              <Label htmlFor="wild-babies">Vahşi Yavruları İzin Ver</Label>
              <p className="text-xs text-muted-foreground">Evcilleştirmede vahşi yavruları say</p>
            </div>
            <Switch
              id="wild-babies"
              checked={restrictions.TamingAllowWildBabies || false}
              onCheckedChange={(checked) => updateConfig('StatRestrictions.TamingAllowWildBabies', checked)}
            />
          </div>
        </div>
      </div>
    );
  };

  const renderDiscordLogging = () => {
    const discord = config.DiscordLogging || {};
    const webhookPrefix = discord.WebhookPrefix || {};

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-border">
          <Map className="w-6 h-6 text-primary" />
          <div>
            <h2 className="text-xl font-semibold">Discord Logging</h2>
            <p className="text-sm text-muted-foreground">Discord webhook ayarları</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Label htmlFor="discord-enabled">Discord Logging Aktif</Label>
            <Switch
              id="discord-enabled"
              checked={discord.Enabled || false}
              onCheckedChange={(checked) => updateConfig('DiscordLogging.Enabled', checked)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="killfeed-webhook">Kill Feed Webhook</Label>
            <Input
              id="killfeed-webhook"
              value={discord.KillFeedWebhook || ''}
              onChange={(e) => updateConfig('DiscordLogging.KillFeedWebhook', e.target.value)}
              placeholder="https://discord.com/api/webhooks/..."
              className="font-mono text-xs"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="quests-webhook">Quests Webhook</Label>
            <Input
              id="quests-webhook"
              value={discord.QuestsWebhook || ''}
              onChange={(e) => updateConfig('DiscordLogging.QuestsWebhook', e.target.value)}
              placeholder="https://discord.com/api/webhooks/..."
              className="font-mono text-xs"
            />
          </div>

          <div className="space-y-4">
            <Label>Webhook Prefix (Harita İsimleri)</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {['Ragnarok', 'Valguero_WP', 'Aberration_WP', 'TheCenter', 'TheIsland_WP', 'ScorchedEarth_WP', 'Extinction', 'LostColony_WP'].map((map) => (
                <div key={map} className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground w-32 truncate">{map}</span>
                  <Input
                    value={webhookPrefix[map] || map.replace('_WP', '')}
                    onChange={(e) => updateConfig(`DiscordLogging.WebhookPrefix.${map}`, e.target.value)}
                    className="flex-1"
                    placeholder={map}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Ayarlar</h1>
        <p className="text-sm text-muted-foreground mt-1">Veritabanı, UI ve sistem ayarları</p>
      </div>

      <Tabs defaultValue="mysql" className="w-full">
        <TabsList className="flex flex-wrap h-auto gap-1">
          <TabsTrigger value="mysql">MySQL</TabsTrigger>
          <TabsTrigger value="ui">UI Ayarları</TabsTrigger>
          <TabsTrigger value="discord">Discord</TabsTrigger>
          <TabsTrigger value="names">İsim Mapping</TabsTrigger>
          <TabsTrigger value="stats">Dynamic Stats</TabsTrigger>
          <TabsTrigger value="restrictions">Kısıtlamalar</TabsTrigger>
        </TabsList>

        <TabsContent value="mysql" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderMySQLSettings()}
          </div>
        </TabsContent>

        <TabsContent value="ui" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderUISettings()}
          </div>
        </TabsContent>

        <TabsContent value="discord" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderDiscordLogging()}
          </div>
        </TabsContent>

        <TabsContent value="names" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderNameMapping()}
          </div>
        </TabsContent>

        <TabsContent value="stats" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderDynamicStats()}
          </div>
        </TabsContent>

        <TabsContent value="restrictions" className="mt-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            {renderStatRestrictions()}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SettingsPage;
