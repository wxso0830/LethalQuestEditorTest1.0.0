import React, { useState } from 'react';
import { MessageSquare, ChevronDown, ChevronRight, Info } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Switch } from '../components/ui/switch';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../components/ui/collapsible';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const Messages = ({ config, setConfig }) => {
  const [expandedMessages, setExpandedMessages] = useState({});

  const updateMessage = (key, field, value) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig.Messages) newConfig.Messages = {};
      if (!newConfig.Messages[key]) newConfig.Messages[key] = {};
      newConfig.Messages[key][field] = value;
      return newConfig;
    });
  };

  const toggleMessage = (key) => {
    setExpandedMessages(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const notificationTypes = ['Chat', 'Top', 'Center', 'Bottom'];
  const colors = ['Blue', 'Red', 'Green', 'Yellow', 'White', 'Black', 'Orange', 'Purple'];

  // Mesaj grupları
  const messageGroups = {
    system: {
      title: 'Sistem Mesajları',
      messages: [
        { key: 'Sender', label: 'Sender', hasOnlyMessage: true },
        { key: 'ExpReward', label: 'XP Ödülü' },
        { key: 'ItemReward', label: 'Item Ödülü' },
        { key: 'CommandReward', label: 'Komut Ödülü' },
        { key: 'CryoReward', label: 'Cryo Ödülü' },
        { key: 'CryoRewardDescription', label: 'Cryo Ödülü Açıklama' },
      ]
    },
    pvp: {
      title: 'PVP Mesajları',
      messages: [
        { key: 'KilledByPlayer', label: 'Oyuncu Öldürme', hasNotification: true },
        { key: 'KilledByPlayerHeadshot', label: 'Oyuncu Headshot', hasNotification: true },
        { key: 'KilledByPlayerDiscord', label: 'Oyuncu Kill (Discord)' },
        { key: 'KilledByPlayerHeadshotDiscord', label: 'Headshot (Discord)' },
        { key: 'KilledByDino', label: 'Dino ile Öldürme', hasNotification: true },
        { key: 'KilledByDinoHeadshot', label: 'Dino Headshot', hasNotification: true },
        { key: 'KilledByDinoDiscord', label: 'Dino Kill (Discord)' },
        { key: 'KilledByDinoHeadshotDiscord', label: 'Dino Headshot (Discord)' },
      ]
    },
    honor: {
      title: 'Honor Mesajları',
      messages: [
        { key: 'KillerNoHonor', label: 'Katil Honorless', hasNotification: true },
        { key: 'VictimNoHonor', label: 'Kurban Honorless', hasNotification: true },
      ]
    },
    quest: {
      title: 'Görev Mesajları',
      messages: [
        { key: 'QuestCompleted', label: 'Görev Tamamlandı', hasNotification: true },
        { key: 'DailyQuestCompleted', label: 'Günlük Görev Tamamlandı', hasNotification: true },
        { key: 'WeeklyQuestCompleted', label: 'Haftalık Görev Tamamlandı', hasNotification: true },
        { key: 'QuestDetail', label: 'Görev Detayı', hasNotification: true },
        { key: 'DoesNotHaveQuest', label: 'Görev Yok' },
      ]
    },
    reward: {
      title: 'Ödül Mesajları',
      messages: [
        { key: 'UnclaimedRewards', label: 'Alınmamış Ödüller', hasNotification: true },
        { key: 'ClaimedRewards', label: 'Ödüller Alındı', hasNotification: true },
      ]
    },
    display: {
      title: 'Görüntüleme Mesajları',
      messages: [
        { key: 'Stats', label: 'İstatistikler' },
        { key: 'Quests', label: 'Görevler', hasNotification: true },
        { key: 'QuestsCompleted', label: 'Tamamlanan Görevler', hasNotification: true },
        { key: 'DailyQuest', label: 'Günlük Görev', hasNotification: true },
        { key: 'WeeklyQuest', label: 'Haftalık Görev', hasNotification: true },
        { key: 'LinkDiscord', label: 'Discord Bağla' },
      ]
    }
  };

  const renderMessageEditor = (messageKey, config_msg, options = {}) => {
    const { hasNotification = false, hasOnlyMessage = false } = options;
    const message = config?.Messages?.[messageKey] || {};
    const isExpanded = expandedMessages[messageKey] !== false;

    return (
      <Collapsible
        key={messageKey}
        open={isExpanded}
        onOpenChange={() => toggleMessage(messageKey)}
        className="rounded-lg border border-border bg-card overflow-hidden"
      >
        <CollapsibleTrigger asChild>
          <div className="flex items-center justify-between p-3 cursor-pointer hover:bg-accent/10 transition-colors">
            <div className="flex items-center gap-2">
              {isExpanded ? (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              )}
              <span className="font-medium">{config_msg.label}</span>
              <span className="text-xs text-muted-foreground bg-accent/30 px-2 py-0.5 rounded font-mono">
                {messageKey}
              </span>
            </div>
          </div>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <div className="p-4 pt-0 space-y-4">
            <div className="space-y-2">
              <Label>Mesaj</Label>
              <Textarea
                value={message.Message || ''}
                onChange={(e) => updateMessage(messageKey, 'Message', e.target.value)}
                placeholder="Mesaj metni..."
                rows={3}
                className="font-mono text-sm"
              />
              <p className="text-xs text-muted-foreground">
                Değişkenler: {'{0}'}, {'{1}'}, {'{KillerName}'}, {'{VictimName}'}, vb.
              </p>
            </div>

            {!hasOnlyMessage && (
              <>
                {hasNotification && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label>Bildirim Tipi</Label>
                      <Select
                        value={message.NotificationType || 'Chat'}
                        onValueChange={(value) => updateMessage(messageKey, 'NotificationType', value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {notificationTypes.map(type => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Renk</Label>
                      <Select
                        value={message.Color || 'Blue'}
                        onValueChange={(value) => updateMessage(messageKey, 'Color', value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {colors.map(color => (
                            <SelectItem key={color} value={color}>{color}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Ölçek</Label>
                      <Input
                        type="number"
                        step="0.1"
                        value={message.Scale || 1.8}
                        onChange={(e) => updateMessage(messageKey, 'Scale', parseFloat(e.target.value) || 1.8)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Süre (sn)</Label>
                      <Input
                        type="number"
                        value={message.DisplayTime || 10}
                        onChange={(e) => updateMessage(messageKey, 'DisplayTime', parseInt(e.target.value) || 10)}
                      />
                    </div>
                  </div>
                )}

                {hasNotification && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Arka Plan Rengi</Label>
                      <Select
                        value={message.BackgroundColor || 'Black'}
                        onValueChange={(value) => updateMessage(messageKey, 'BackgroundColor', value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {colors.map(color => (
                            <SelectItem key={color} value={color}>{color}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between">
                      <Label>Şeffaf Arka Plan</Label>
                      <Switch
                        checked={message.BackgroundTransparent || false}
                        onCheckedChange={(checked) => updateMessage(messageKey, 'BackgroundTransparent', checked)}
                      />
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </CollapsibleContent>
      </Collapsible>
    );
  };

  const renderMessageGroup = (groupKey, group) => {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-border">
          <MessageSquare className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold">{group.title}</h2>
        </div>

        <div className="space-y-3">
          {group.messages.map(msg => 
            renderMessageEditor(msg.key, msg, {
              hasNotification: msg.hasNotification,
              hasOnlyMessage: msg.hasOnlyMessage
            })
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mesajlar</h1>
        <p className="text-sm text-muted-foreground mt-1">Tüm oyun içi mesaj şablonları</p>
      </div>

      <div className="p-4 rounded-lg border border-primary/30 bg-primary/5 flex items-start gap-3">
        <Info className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
        <div className="text-sm">
          <p className="font-medium">Değişkenler Hakkında</p>
          <p className="text-muted-foreground mt-1">
            Mesajlarda değişkenler kullanabilirsiniz: {'{0}'}, {'{1}'} (sıralı), 
            veya {'{KillerName}'}, {'{VictimName}'}, {'{WeaponName}'}, {'{Distance}'}, 
            {'{KillerLevel}'}, {'{VictimLevel}'}, {'{KillerDinoName}'} gibi isimli değişkenler.
          </p>
        </div>
      </div>

      <Tabs defaultValue="system" className="w-full">
        <TabsList className="flex flex-wrap h-auto gap-1">
          <TabsTrigger value="system">Sistem</TabsTrigger>
          <TabsTrigger value="pvp">PVP</TabsTrigger>
          <TabsTrigger value="honor">Honor</TabsTrigger>
          <TabsTrigger value="quest">Görevler</TabsTrigger>
          <TabsTrigger value="reward">Ödüller</TabsTrigger>
          <TabsTrigger value="display">Görüntüleme</TabsTrigger>
        </TabsList>

        {Object.entries(messageGroups).map(([key, group]) => (
          <TabsContent key={key} value={key} className="mt-6">
            <div className="rounded-xl border border-border bg-surface p-6">
              {renderMessageGroup(key, group)}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default Messages;
