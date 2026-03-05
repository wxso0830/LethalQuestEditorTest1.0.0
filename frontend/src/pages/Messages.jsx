import React, { useState } from 'react';
import { MessageSquare, ChevronDown, ChevronRight, Info } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Switch } from '../components/ui/switch';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../components/ui/collapsible';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useLanguage } from '../i18n/LanguageContext';

const Messages = ({ config, setConfig }) => {
  const { t } = useLanguage();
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

  const messageGroups = {
    system: {
      title: t('messages.system'),
      messages: [
        { key: 'Sender', label: t('messages.sender'), hasOnlyMessage: true },
        { key: 'ExpReward', label: t('messages.expReward') },
        { key: 'ItemReward', label: t('messages.itemReward') },
        { key: 'CommandReward', label: t('messages.commandReward') },
        { key: 'CryoReward', label: t('messages.cryoReward') },
        { key: 'CryoRewardDescription', label: t('messages.cryoRewardDescription') },
      ]
    },
    pvp: {
      title: t('messages.pvp'),
      messages: [
        { key: 'KilledByPlayer', label: t('messages.killedByPlayer'), hasNotification: true },
        { key: 'KilledByPlayerHeadshot', label: t('messages.killedByPlayerHeadshot'), hasNotification: true },
        { key: 'KilledByPlayerDiscord', label: t('messages.killedByPlayerDiscord') },
        { key: 'KilledByPlayerHeadshotDiscord', label: t('messages.killedByPlayerHeadshotDiscord') },
        { key: 'KilledByDino', label: t('messages.killedByDino'), hasNotification: true },
        { key: 'KilledByDinoHeadshot', label: t('messages.killedByDinoHeadshot'), hasNotification: true },
        { key: 'KilledByDinoDiscord', label: t('messages.killedByDinoDiscord') },
        { key: 'KilledByDinoHeadshotDiscord', label: t('messages.killedByDinoHeadshotDiscord') },
      ]
    },
    honor: {
      title: t('messages.honorMessages'),
      messages: [
        { key: 'KillerNoHonor', label: t('messages.killerNoHonor'), hasNotification: true },
        { key: 'VictimNoHonor', label: t('messages.victimNoHonor'), hasNotification: true },
      ]
    },
    quest: {
      title: t('messages.questMessages'),
      messages: [
        { key: 'QuestCompleted', label: t('messages.questCompleted'), hasNotification: true },
        { key: 'DailyQuestCompleted', label: t('messages.dailyQuestCompleted'), hasNotification: true },
        { key: 'WeeklyQuestCompleted', label: t('messages.weeklyQuestCompleted'), hasNotification: true },
        { key: 'QuestDetail', label: t('messages.questDetail'), hasNotification: true },
        { key: 'DoesNotHaveQuest', label: t('messages.doesNotHaveQuest') },
      ]
    },
    reward: {
      title: t('messages.rewardMessages'),
      messages: [
        { key: 'UnclaimedRewards', label: t('messages.unclaimedRewards'), hasNotification: true },
        { key: 'ClaimedRewards', label: t('messages.claimedRewards'), hasNotification: true },
      ]
    },
    display: {
      title: t('messages.display'),
      messages: [
        { key: 'Stats', label: t('messages.stats') },
        { key: 'Quests', label: t('messages.questsDisplay'), hasNotification: true },
        { key: 'QuestsCompleted', label: t('messages.questsCompleted'), hasNotification: true },
        { key: 'DailyQuest', label: t('messages.dailyQuest'), hasNotification: true },
        { key: 'WeeklyQuest', label: t('messages.weeklyQuest'), hasNotification: true },
        { key: 'LinkDiscord', label: t('messages.linkDiscord') },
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
              <Label>{t('messages.message')}</Label>
              <Textarea
                value={message.Message || ''}
                onChange={(e) => updateMessage(messageKey, 'Message', e.target.value)}
                placeholder={t('messages.message')}
                rows={3}
                className="font-mono text-sm"
              />
              <p className="text-xs text-muted-foreground">
                {t('messages.variablesDesc')}
              </p>
            </div>

            {!hasOnlyMessage && (
              <>
                {hasNotification && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label>{t('messages.notificationType')}</Label>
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
                      <Label>{t('messages.color')}</Label>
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
                      <Label>{t('messages.scale')}</Label>
                      <Input
                        type="number"
                        step="0.1"
                        value={message.Scale || 1.8}
                        onChange={(e) => updateMessage(messageKey, 'Scale', parseFloat(e.target.value) || 1.8)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>{t('messages.duration')}</Label>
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
                      <Label>{t('messages.backgroundColor')}</Label>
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
                      <Label>{t('messages.transparentBackground')}</Label>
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
        <h1 className="text-3xl font-bold tracking-tight">{t('messages.title')}</h1>
        <p className="text-sm text-muted-foreground mt-1">{t('messages.subtitle')}</p>
      </div>

      <div className="p-4 rounded-lg border border-primary/30 bg-primary/5 flex items-start gap-3">
        <Info className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
        <div className="text-sm">
          <p className="font-medium">{t('messages.variablesInfo')}</p>
          <p className="text-muted-foreground mt-1">
            {t('messages.variablesDesc')}
          </p>
        </div>
      </div>

      <Tabs defaultValue="system" className="w-full">
        <TabsList className="flex flex-wrap h-auto gap-1">
          <TabsTrigger value="system">{t('messages.system')}</TabsTrigger>
          <TabsTrigger value="pvp">{t('messages.pvp')}</TabsTrigger>
          <TabsTrigger value="honor">{t('messages.honorMessages')}</TabsTrigger>
          <TabsTrigger value="quest">{t('messages.questMessages')}</TabsTrigger>
          <TabsTrigger value="reward">{t('messages.rewardMessages')}</TabsTrigger>
          <TabsTrigger value="display">{t('messages.display')}</TabsTrigger>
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
