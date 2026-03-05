import React, { useState } from 'react';
import { Plus, Trash2, Copy, ChevronDown, ChevronRight, Target, Calendar, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Switch } from '../components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../components/ui/collapsible';
import BlueprintSelector from '../components/BlueprintSelector';
import { STAT_NAMES, REWARD_TYPES } from '../data/arkData';

const Quests = ({ config, setConfig }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingQuest, setEditingQuest] = useState(null);
  const [currentTab, setCurrentTab] = useState('Quests');
  const [expandedQuests, setExpandedQuests] = useState({});

  const emptyQuest = {
    ID: Date.now(),
    Name: '',
    Description: '',
    PriorQuestID: 0,
    PermissionGroup: 'Default',
    Requirements: {},
    Rewards: {
      UseGenericRewards: false,
      PreventDuplicateRewards: true,
      MinRewards: 1,
      MaxRewards: 3,
      Items: []
    }
  };

  const emptyRewardItem = {
    Type: 'item',
    Blueprint: '',
    Amount: 1,
    MinAmount: 1,
    MaxAmount: 1,
    ForceBlueprint: false,
    MinQuality: 0,
    MaxQuality: 0
  };

  const openAddQuestModal = () => {
    setEditingQuest({ ...emptyQuest, ID: Date.now(), questType: currentTab });
    setShowModal(true);
  };

  const openEditQuestModal = (quest, questType) => {
    setEditingQuest({ ...quest, questType });
    setShowModal(true);
  };

  const saveQuest = () => {
    if (!editingQuest.Name) {
      toast.error('Görev ismi gerekli');
      return;
    }

    const questType = editingQuest.questType;
    const questToSave = { ...editingQuest };
    delete questToSave.questType;

    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig[questType]) newConfig[questType] = [];
      
      const existingIndex = newConfig[questType].findIndex(q => q.ID === editingQuest.ID);
      if (existingIndex >= 0) {
        newConfig[questType][existingIndex] = questToSave;
      } else {
        newConfig[questType].push(questToSave);
      }
      
      return newConfig;
    });

    setShowModal(false);
    setEditingQuest(null);
    toast.success('Görev kaydedildi');
  };

  const duplicateQuest = (quest, type) => {
    const newQuest = {
      ...JSON.parse(JSON.stringify(quest)),
      ID: Date.now(),
      Name: `${quest.Name} (Kopya)`
    };
    
    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig[type]) newConfig[type] = [];
      newConfig[type].push(newQuest);
      return newConfig;
    });
    
    toast.success('Görev kopyalandı');
  };

  const deleteQuest = (questId, type) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig[type] = newConfig[type].filter(q => q.ID !== questId);
      return newConfig;
    });
    toast.success('Görev silindi');
  };

  const toggleQuest = (key) => {
    setExpandedQuests(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Reward item güncelleme
  const updateRewardItem = (index, field, value) => {
    setEditingQuest(prev => {
      const newItems = [...(prev.Rewards?.Items || [])];
      if (!newItems[index]) newItems[index] = { ...emptyRewardItem };
      newItems[index] = { ...newItems[index], [field]: value };
      return {
        ...prev,
        Rewards: { ...prev.Rewards, Items: newItems }
      };
    });
  };

  const addRewardItem = () => {
    setEditingQuest(prev => ({
      ...prev,
      Rewards: {
        ...prev.Rewards,
        Items: [...(prev.Rewards?.Items || []), { ...emptyRewardItem }]
      }
    }));
  };

  const deleteRewardItem = (index) => {
    setEditingQuest(prev => ({
      ...prev,
      Rewards: {
        ...prev.Rewards,
        Items: prev.Rewards.Items.filter((_, i) => i !== index)
      }
    }));
  };

  // Requirement güncelleme
  const updateRequirement = (key, value) => {
    setEditingQuest(prev => ({
      ...prev,
      Requirements: {
        ...prev.Requirements,
        [key]: parseInt(value) || 0
      }
    }));
  };

  const addRequirement = (statKey) => {
    if (!statKey || editingQuest.Requirements?.[statKey] !== undefined) return;
    setEditingQuest(prev => ({
      ...prev,
      Requirements: {
        ...prev.Requirements,
        [statKey]: 1
      }
    }));
  };

  const deleteRequirement = (key) => {
    setEditingQuest(prev => {
      const newReqs = { ...prev.Requirements };
      delete newReqs[key];
      return { ...prev, Requirements: newReqs };
    });
  };

  const renderQuestCard = (quest, type) => {
    const key = `${type}-${quest.ID}`;
    const isExpanded = expandedQuests[key];
    const reqCount = Object.keys(quest.Requirements || {}).length;
    const rewardCount = quest.Rewards?.Items?.length || 0;

    return (
      <Collapsible
        key={quest.ID}
        open={isExpanded}
        onOpenChange={() => toggleQuest(key)}
        className="rounded-xl border border-border bg-card overflow-hidden hover:border-primary/50 transition-colors"
      >
        <CollapsibleTrigger asChild>
          <div className="flex items-center justify-between p-4 cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {isExpanded ? (
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                )}
                <Target className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">{quest.Name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-1">{quest.Description}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex gap-2 text-xs">
                <span className="bg-accent/30 px-2 py-1 rounded">
                  {reqCount} gereksinim
                </span>
                <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                  {rewardCount} ödül
                </span>
              </div>
            </div>
          </div>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <div className="px-4 pb-4 space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">ID:</span>
                <span className="ml-2 font-mono">{quest.ID}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Prior Quest:</span>
                <span className="ml-2">{quest.PriorQuestID || 'Yok'}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Grup:</span>
                <span className="ml-2">{quest.PermissionGroup}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Generic Rewards:</span>
                <span className="ml-2">{quest.Rewards?.UseGenericRewards ? 'Evet' : 'Hayır'}</span>
              </div>
            </div>

            {/* Requirements preview */}
            {reqCount > 0 && (
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Gereksinimler</Label>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(quest.Requirements || {}).map(([key, value]) => (
                    <span key={key} className="text-xs bg-accent/20 px-2 py-1 rounded">
                      {STAT_NAMES[key] || key}: {value}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-2 pt-2 border-t border-border" onClick={(e) => e.stopPropagation()}>
              <Button size="sm" onClick={() => openEditQuestModal(quest, type)}>
                Düzenle
              </Button>
              <Button size="sm" variant="outline" onClick={() => duplicateQuest(quest, type)}>
                <Copy className="w-4 h-4 mr-2" />
                Kopyala
              </Button>
              <Button 
                size="sm" 
                variant="ghost" 
                className="text-destructive hover:text-destructive ml-auto"
                onClick={() => deleteQuest(quest.ID, type)}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Sil
              </Button>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    );
  };

  const renderQuestList = (type, title, icon) => {
    const quests = config[type] || [];
    const Icon = icon;

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-semibold">{title}</h2>
            <span className="text-sm text-muted-foreground">({quests.length})</span>
          </div>
          <Button onClick={openAddQuestModal} size="sm" data-testid={`add-quest-${type}-btn`}>
            <Plus className="w-4 h-4 mr-2" />
            Görev Ekle
          </Button>
        </div>

        {quests.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground border border-dashed border-border rounded-lg">
            <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Henüz görev yok</p>
            <p className="text-sm">Görev ekleyerek başlayın</p>
          </div>
        ) : (
          <div className="space-y-3">
            {quests.map(quest => renderQuestCard(quest, type))}
          </div>
        )}
      </div>
    );
  };

  const renderRewardItemEditor = (item, index) => {
    const itemType = item?.Type || 'item';

    return (
      <div key={index} className="p-4 rounded-lg border border-border bg-accent/10 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Ödül #{index + 1}</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-destructive hover:text-destructive"
            onClick={() => deleteRewardItem(index)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label>Tip</Label>
            <Select
              value={itemType}
              onValueChange={(value) => updateRewardItem(index, 'Type', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {REWARD_TYPES.map(type => (
                  <SelectItem key={type.id} value={type.id}>{type.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {itemType === 'points' && (
            <div className="space-y-2">
              <Label>Puan</Label>
              <Input
                type="number"
                value={item?.Amount || 0}
                onChange={(e) => updateRewardItem(index, 'Amount', parseInt(e.target.value) || 0)}
              />
            </div>
          )}

          {itemType === 'dino' && (
            <>
              <div className="space-y-2">
                <Label>Min Level</Label>
                <Input
                  type="number"
                  value={item?.MinLevel || 1}
                  onChange={(e) => updateRewardItem(index, 'MinLevel', parseInt(e.target.value) || 1)}
                />
              </div>
              <div className="space-y-2">
                <Label>Max Level</Label>
                <Input
                  type="number"
                  value={item?.MaxLevel || 150}
                  onChange={(e) => updateRewardItem(index, 'MaxLevel', parseInt(e.target.value) || 150)}
                />
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={item?.Neutered || false}
                  onCheckedChange={(checked) => updateRewardItem(index, 'Neutered', checked)}
                />
                <Label>Neutered</Label>
              </div>
            </>
          )}

          {itemType === 'item' && (
            <>
              <div className="space-y-2">
                <Label>Min Miktar</Label>
                <Input
                  type="number"
                  value={item?.MinAmount || item?.Amount || 1}
                  onChange={(e) => updateRewardItem(index, 'MinAmount', parseInt(e.target.value) || 1)}
                />
              </div>
              <div className="space-y-2">
                <Label>Max Miktar</Label>
                <Input
                  type="number"
                  value={item?.MaxAmount || item?.Amount || 1}
                  onChange={(e) => updateRewardItem(index, 'MaxAmount', parseInt(e.target.value) || 1)}
                />
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={item?.ForceBlueprint || false}
                  onCheckedChange={(checked) => updateRewardItem(index, 'ForceBlueprint', checked)}
                />
                <Label>Blueprint Zorla</Label>
              </div>
            </>
          )}
        </div>

        {(itemType === 'item' || itemType === 'dino') && (
          <div className="space-y-2">
            <Label>Blueprint</Label>
            <BlueprintSelector
              value={item?.Blueprint || ''}
              onChange={(value) => updateRewardItem(index, 'Blueprint', value)}
              type={itemType === 'dino' ? 'dino' : 'all'}
              placeholder="Wiki'den seç veya RandomItemRewards:Tier1 gibi referans gir..."
            />
            <p className="text-xs text-muted-foreground">
              Random pool kullanmak için: RandomItemRewards:Tier1, RandomDinoRewards:Tier2 vb.
            </p>
          </div>
        )}

        {itemType === 'item' && (
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Min Kalite</Label>
              <Input
                type="number"
                value={item?.MinQuality || 0}
                onChange={(e) => updateRewardItem(index, 'MinQuality', parseInt(e.target.value) || 0)}
              />
            </div>
            <div className="space-y-2">
              <Label>Max Kalite</Label>
              <Input
                type="number"
                value={item?.MaxQuality || 0}
                onChange={(e) => updateRewardItem(index, 'MaxQuality', parseInt(e.target.value) || 0)}
              />
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="p-6 md:p-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Görevler</h1>
          <p className="text-sm text-muted-foreground mt-1">Ana, günlük ve haftalık görevleri yönetin</p>
        </div>

        <Tabs defaultValue="main" className="w-full" onValueChange={(value) => {
          if (value === 'main') setCurrentTab('Quests');
          if (value === 'daily') setCurrentTab('DailyQuests');
          if (value === 'weekly') setCurrentTab('WeeklyQuests');
        }}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="main" className="gap-2">
              <Target className="w-4 h-4" />
              Ana Görevler
            </TabsTrigger>
            <TabsTrigger value="daily" className="gap-2">
              <Calendar className="w-4 h-4" />
              Günlük
            </TabsTrigger>
            <TabsTrigger value="weekly" className="gap-2">
              <Clock className="w-4 h-4" />
              Haftalık
            </TabsTrigger>
          </TabsList>

          <TabsContent value="main" className="mt-6">
            {renderQuestList('Quests', 'Ana Görevler', Target)}
          </TabsContent>

          <TabsContent value="daily" className="mt-6">
            {renderQuestList('DailyQuests', 'Günlük Görevler', Calendar)}
          </TabsContent>

          <TabsContent value="weekly" className="mt-6">
            {renderQuestList('WeeklyQuests', 'Haftalık Görevler', Clock)}
          </TabsContent>
        </Tabs>
      </div>

      {/* Quest Edit Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingQuest?.ID && config[editingQuest.questType]?.find(q => q.ID === editingQuest.ID) 
                ? 'Görevi Düzenle' 
                : 'Yeni Görev'}
            </DialogTitle>
          </DialogHeader>

          {editingQuest && (
            <div className="space-y-6">
              {/* Temel Bilgiler */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>ID</Label>
                  <Input
                    type="number"
                    value={editingQuest.ID}
                    onChange={(e) => setEditingQuest({ ...editingQuest, ID: parseInt(e.target.value) || Date.now() })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Prior Quest ID</Label>
                  <Input
                    type="number"
                    value={editingQuest.PriorQuestID || 0}
                    onChange={(e) => setEditingQuest({ ...editingQuest, PriorQuestID: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>İsim *</Label>
                <Input
                  value={editingQuest.Name}
                  onChange={(e) => setEditingQuest({ ...editingQuest, Name: e.target.value })}
                  placeholder="Görev ismi..."
                />
              </div>

              <div className="space-y-2">
                <Label>Açıklama</Label>
                <Textarea
                  value={editingQuest.Description}
                  onChange={(e) => setEditingQuest({ ...editingQuest, Description: e.target.value })}
                  placeholder="Görev açıklaması..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Permission Group</Label>
                <Input
                  value={editingQuest.PermissionGroup || 'Default'}
                  onChange={(e) => setEditingQuest({ ...editingQuest, PermissionGroup: e.target.value })}
                />
              </div>

              {/* Gereksinimler */}
              <div className="space-y-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <Label className="text-base font-semibold">Gereksinimler</Label>
                  <Select onValueChange={addRequirement}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Gereksinim ekle..." />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(STAT_NAMES).map(([key, name]) => (
                        <SelectItem key={key} value={key} disabled={editingQuest.Requirements?.[key] !== undefined}>
                          {name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {Object.keys(editingQuest.Requirements || {}).length === 0 ? (
                  <p className="text-sm text-muted-foreground">Henüz gereksinim eklenmedi</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {Object.entries(editingQuest.Requirements || {}).map(([key, value]) => (
                      <div key={key} className="flex items-center gap-2 p-3 rounded-lg border border-border bg-accent/10">
                        <div className="flex-1">
                          <Label className="text-xs text-muted-foreground">{STAT_NAMES[key] || key}</Label>
                          <Input
                            type="number"
                            value={value}
                            onChange={(e) => updateRequirement(key, e.target.value)}
                            className="mt-1"
                          />
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => deleteRequirement(key)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Ödüller */}
              <div className="space-y-4 pt-4 border-t border-border">
                <Label className="text-base font-semibold">Ödül Ayarları</Label>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={editingQuest.Rewards?.UseGenericRewards || false}
                      onCheckedChange={(checked) => setEditingQuest({
                        ...editingQuest,
                        Rewards: { ...editingQuest.Rewards, UseGenericRewards: checked }
                      })}
                    />
                    <Label>Generic Rewards</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={editingQuest.Rewards?.PreventDuplicateRewards ?? true}
                      onCheckedChange={(checked) => setEditingQuest({
                        ...editingQuest,
                        Rewards: { ...editingQuest.Rewards, PreventDuplicateRewards: checked }
                      })}
                    />
                    <Label>Tekrar Engelle</Label>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Min Ödül</Label>
                    <Input
                      type="number"
                      value={editingQuest.Rewards?.MinRewards || 1}
                      onChange={(e) => setEditingQuest({
                        ...editingQuest,
                        Rewards: { ...editingQuest.Rewards, MinRewards: parseInt(e.target.value) || 1 }
                      })}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Max Ödül</Label>
                    <Input
                      type="number"
                      value={editingQuest.Rewards?.MaxRewards || 3}
                      onChange={(e) => setEditingQuest({
                        ...editingQuest,
                        Rewards: { ...editingQuest.Rewards, MaxRewards: parseInt(e.target.value) || 3 }
                      })}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Ödül Itemları</Label>
                    <Button onClick={addRewardItem} size="sm" variant="outline">
                      <Plus className="w-4 h-4 mr-2" />
                      Ödül Ekle
                    </Button>
                  </div>

                  {(editingQuest.Rewards?.Items || []).length === 0 ? (
                    <p className="text-sm text-muted-foreground">Henüz ödül eklenmedi</p>
                  ) : (
                    <div className="space-y-3">
                      {(editingQuest.Rewards?.Items || []).map((item, index) => 
                        renderRewardItemEditor(item, index)
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t border-border">
                <Button variant="outline" onClick={() => setShowModal(false)}>
                  İptal
                </Button>
                <Button onClick={saveQuest}>
                  Kaydet
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Quests;
