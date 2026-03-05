import React, { useState } from 'react';
import { Plus, Trash2, Edit2, ChevronDown, ChevronRight, Package, Bug, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Switch } from '../components/ui/switch';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../components/ui/collapsible';
import BlueprintSelector from '../components/BlueprintSelector';
import { extractNameFromBlueprint, DINOS, ITEMS } from '../data/arkData';

const Rewards = ({ config, setConfig }) => {
  const [renamingTier, setRenamingTier] = useState(null);
  const [newTierName, setNewTierName] = useState('');
  const [expandedTiers, setExpandedTiers] = useState({});

  const addTier = (category) => {
    const existingTiers = Object.keys(config[category] || {});
    let tierNumber = 1;
    while (existingTiers.includes(`Tier${tierNumber}`)) {
      tierNumber++;
    }
    const tierName = `Tier${tierNumber}`;
    
    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig[category]) newConfig[category] = {};
      newConfig[category][tierName] = [];
      return newConfig;
    });
    
    // Yeni tier'ı aç
    setExpandedTiers(prev => ({ ...prev, [`${category}-${tierName}`]: true }));
    toast.success(`${tierName} eklendi`);
  };

  const renameTier = (category, oldName, newName) => {
    if (!newName || newName === oldName) {
      setRenamingTier(null);
      return;
    }
    
    setConfig(prev => {
      const newConfig = { ...prev };
      const tierData = newConfig[category][oldName];
      delete newConfig[category][oldName];
      newConfig[category][newName] = tierData;
      return newConfig;
    });
    
    setRenamingTier(null);
    toast.success(`Tier "${newName}" olarak yeniden adlandırıldı`);
  };

  const deleteTier = (category, tierName) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      delete newConfig[category][tierName];
      return newConfig;
    });
    toast.success(`${tierName} silindi`);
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

  const toggleTier = (key) => {
    setExpandedTiers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Blueprint kartı render fonksiyonu
  const renderBlueprintCard = (blueprint, category, tierName, index, type) => {
    const displayName = extractNameFromBlueprint(blueprint);
    const isDino = type === 'dino';
    
    // Dino veya item bul
    const found = isDino 
      ? DINOS.find(d => blueprint.includes(d.blueprintId))
      : ITEMS.find(i => blueprint.includes(i.blueprintId));

    return (
      <div 
        key={index}
        className="group relative flex flex-col p-3 rounded-lg border border-border bg-card hover:border-primary/50 transition-all"
      >
        {/* İkon */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-md bg-accent/30 flex items-center justify-center flex-shrink-0">
            {isDino ? (
              <Bug className="w-5 h-5 text-primary" />
            ) : (
              <Package className="w-5 h-5 text-primary" />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="font-medium text-sm truncate" title={displayName}>
              {found?.name || displayName}
            </div>
            <div className="text-xs text-muted-foreground truncate font-mono" title={blueprint}>
              {blueprint ? blueprint.substring(0, 40) + '...' : 'Boş'}
            </div>
            {found?.category && (
              <span className="inline-block mt-1 text-xs px-1.5 py-0.5 rounded bg-primary/10 text-primary capitalize">
                {found.category}
              </span>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 text-destructive hover:text-destructive"
            onClick={() => deleteReward(category, tierName, index)}
            data-testid={`delete-reward-${index}`}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>

        {/* Edit input - hover'da görünür */}
        <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <BlueprintSelector
            value={blueprint}
            onChange={(value) => updateReward(category, tierName, index, value)}
            type={type}
            showPreview={false}
            placeholder="Blueprint düzenle..."
          />
        </div>
      </div>
    );
  };

  const renderRewardCategory = (category, title, type = 'dino') => {
    const tiers = config[category] || {};
    const tierNames = Object.keys(tiers);

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">{title}</h2>
          <Button
            onClick={() => addTier(category)}
            size="sm"
            data-testid={`add-tier-${category}-btn`}
          >
            <Plus className="w-4 h-4 mr-2" />
            Tier Ekle
          </Button>
        </div>

        {tierNames.length === 0 && (
          <div className="text-center py-12 text-muted-foreground border border-dashed border-border rounded-lg">
            <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Henüz tier yok</p>
            <p className="text-sm">Tier ekleyerek başlayın</p>
          </div>
        )}

        <div className="space-y-3">
          {tierNames.map((tierName) => {
            const rewards = tiers[tierName] || [];
            const key = `${category}-${tierName}`;
            const isExpanded = expandedTiers[key] !== false;

            return (
              <Collapsible
                key={tierName}
                open={isExpanded}
                onOpenChange={() => toggleTier(key)}
                className="rounded-xl border border-border bg-surface overflow-hidden"
              >
                <CollapsibleTrigger asChild>
                  <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-accent/10 transition-colors">
                    <div className="flex items-center gap-3">
                      {isExpanded ? (
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      )}
                      
                      {renamingTier === key ? (
                        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                          <Input
                            value={newTierName}
                            onChange={(e) => setNewTierName(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') renameTier(category, tierName, newTierName);
                              if (e.key === 'Escape') setRenamingTier(null);
                            }}
                            className="w-32 h-8"
                            autoFocus
                          />
                          <Button size="sm" variant="ghost" onClick={() => renameTier(category, tierName, newTierName)}>
                            Kaydet
                          </Button>
                        </div>
                      ) : (
                        <>
                          <h3 className="text-lg font-semibold text-primary">{tierName}</h3>
                          <span className="text-xs text-muted-foreground bg-accent/30 px-2 py-0.5 rounded">
                            {rewards.length} item
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      {!renamingTier && (
                        <>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setRenamingTier(key);
                              setNewTierName(tierName);
                            }}
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-destructive hover:text-destructive"
                            onClick={() => deleteTier(category, tierName)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CollapsibleTrigger>

                <CollapsibleContent>
                  <div className="p-4 pt-0 space-y-4">
                    <div className="flex justify-end">
                      <Button
                        onClick={() => addReward(category, tierName)}
                        size="sm"
                        variant="outline"
                        data-testid={`add-reward-${category}-${tierName}-btn`}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Blueprint Ekle
                      </Button>
                    </div>

                    {rewards.length === 0 ? (
                      <div className="text-center py-6 text-muted-foreground border border-dashed border-border rounded-lg">
                        <p className="text-sm">Bu tier'da henüz item yok</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {rewards.map((reward, index) => 
                          renderBlueprintCard(reward, category, tierName, index, type)
                        )}
                      </div>
                    )}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            );
          })}
        </div>
      </div>
    );
  };

  const renderGenericRewards = () => {
    const genericSettings = config.GenericRewards || {
      PreventDuplicateRewards: true,
      MinRewards: 1,
      MaxRewards: 4,
      Items: []
    };

    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Generic Rewards</h2>

        <div className="p-6 rounded-xl border border-border bg-card space-y-6">
          <h3 className="text-lg font-medium">Ayarlar</h3>
          
          <div className="flex items-center justify-between">
            <Label>Tekrar Ödülleri Engelle</Label>
            <Switch
              checked={genericSettings.PreventDuplicateRewards}
              onCheckedChange={(checked) => {
                setConfig(prev => ({
                  ...prev,
                  GenericRewards: { ...genericSettings, PreventDuplicateRewards: checked }
                }));
              }}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Min Ödül</Label>
              <Input
                type="number"
                value={genericSettings.MinRewards}
                onChange={(e) => {
                  setConfig(prev => ({
                    ...prev,
                    GenericRewards: { ...genericSettings, MinRewards: parseInt(e.target.value) || 1 }
                  }));
                }}
              />
            </div>
            <div className="space-y-2">
              <Label>Max Ödül</Label>
              <Input
                type="number"
                value={genericSettings.MaxRewards}
                onChange={(e) => {
                  setConfig(prev => ({
                    ...prev,
                    GenericRewards: { ...genericSettings, MaxRewards: parseInt(e.target.value) || 4 }
                  }));
                }}
              />
            </div>
          </div>
        </div>

        <div className="p-6 rounded-xl border border-border bg-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Ödül Itemları</h3>
            <Button
              size="sm"
              onClick={() => {
                setConfig(prev => ({
                  ...prev,
                  GenericRewards: {
                    ...genericSettings,
                    Items: [...(genericSettings.Items || []), { Type: 'item', Blueprint: '', Amount: 1 }]
                  }
                }));
              }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Ödül Ekle
            </Button>
          </div>

          {(genericSettings.Items || []).length === 0 ? (
            <div className="text-center py-8 text-muted-foreground border border-dashed border-border rounded-lg">
              <p>Henüz ödül yok</p>
            </div>
          ) : (
            <div className="space-y-3">
              {(genericSettings.Items || []).map((item, index) => (
                <div key={index} className="flex gap-3 items-start p-3 rounded-lg border border-border bg-accent/10">
                  <div className="flex-1 space-y-2">
                    <BlueprintSelector
                      value={typeof item === 'string' ? item : item.Blueprint}
                      onChange={(value) => {
                        const newItems = [...genericSettings.Items];
                        if (typeof newItems[index] === 'string') {
                          newItems[index] = value;
                        } else {
                          newItems[index] = { ...newItems[index], Blueprint: value };
                        }
                        setConfig(prev => ({
                          ...prev,
                          GenericRewards: { ...genericSettings, Items: newItems }
                        }));
                      }}
                      type="all"
                    />
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive"
                    onClick={() => {
                      const newItems = [...genericSettings.Items];
                      newItems.splice(index, 1);
                      setConfig(prev => ({
                        ...prev,
                        GenericRewards: { ...genericSettings, Items: newItems }
                      }));
                    }}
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
  };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Rewards</h1>
        <p className="text-sm text-muted-foreground mt-1">Ödül havuzlarını ve tier'ları yönetin</p>
      </div>

      <Tabs defaultValue="dino" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="dino">Dino Ödülleri</TabsTrigger>
          <TabsTrigger value="item">Item Ödülleri</TabsTrigger>
          <TabsTrigger value="stackable">Stackable</TabsTrigger>
          <TabsTrigger value="command">Command</TabsTrigger>
          <TabsTrigger value="generic">Generic</TabsTrigger>
        </TabsList>

        <TabsContent value="dino" className="mt-6">
          {renderRewardCategory('RandomDinoRewards', 'Random Dino Rewards', 'dino')}
        </TabsContent>

        <TabsContent value="item" className="mt-6">
          {renderRewardCategory('RandomItemRewards', 'Random Item Rewards', 'item')}
        </TabsContent>

        <TabsContent value="stackable" className="mt-6">
          {renderRewardCategory('RandomStackableItemRewards', 'Random Stackable Item Rewards', 'item')}
        </TabsContent>

        <TabsContent value="command" className="mt-6">
          {renderRewardCategory('RandomCommandRewards', 'Random Command Rewards', 'command')}
        </TabsContent>

        <TabsContent value="generic" className="mt-6">
          {renderGenericRewards()}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Rewards;
