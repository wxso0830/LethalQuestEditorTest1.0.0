import React, { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronRight, Package, Bug, Target, Crosshair } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../components/ui/collapsible';
import BlueprintSelector from '../components/BlueprintSelector';
import { extractNameFromBlueprint, DINOS, ITEMS } from '../data/arkData';
import { useLanguage } from '../i18n/LanguageContext';

const Tracking = ({ config, setConfig }) => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('DinoKills');
  const [showAddModal, setShowAddModal] = useState(false);
  const [modalCategory, setModalCategory] = useState('DinoKills');
  const [newEntry, setNewEntry] = useState({ name: '', blueprints: [''] });
  const [expandedEntries, setExpandedEntries] = useState({});

  const trackingCategories = [
    { id: 'DinoKills', name: t('tracking.dinoKills'), type: 'dino', icon: Crosshair },
    { id: 'DinoTaming', name: t('tracking.dinoTaming'), type: 'dino', icon: Bug },
    { id: 'ResourceGathering', name: t('tracking.resourceGathering'), type: 'item', icon: Package },
    { id: 'Crafted', name: t('tracking.crafted'), type: 'item', icon: Target },
    { id: 'AutoBases', name: t('tracking.autoBases'), type: 'structure', icon: Target },
    { id: 'ServerEvents', name: t('tracking.serverEvents'), type: 'custom', icon: Target },
    { id: 'StructuresDestroyed', name: t('tracking.structuresDestroyed'), type: 'structure', icon: Target },
    { id: 'KillsByWeaponTypeDistance', name: t('tracking.killsByWeaponDistance'), type: 'custom', icon: Crosshair }
  ];

  const openAddEntryModal = (categoryId) => {
    setModalCategory(categoryId);
    setNewEntry({ name: '', blueprints: [''] });
    setShowAddModal(true);
  };

  const addBlueprintToNewEntry = () => {
    setNewEntry(prev => ({
      ...prev,
      blueprints: [...prev.blueprints, '']
    }));
  };

  const updateNewEntryBlueprint = (index, value) => {
    setNewEntry(prev => ({
      ...prev,
      blueprints: prev.blueprints.map((bp, i) => i === index ? value : bp)
    }));
  };

  const deleteNewEntryBlueprint = (index) => {
    if (newEntry.blueprints.length <= 1) return;
    setNewEntry(prev => ({
      ...prev,
      blueprints: prev.blueprints.filter((_, i) => i !== index)
    }));
  };

  const saveNewEntry = () => {
    if (!newEntry.name.trim()) {
      toast.error(t('toast.required'));
      return;
    }

    const filteredBlueprints = newEntry.blueprints.filter(bp => bp.trim() !== '');

    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig.CustomTracking) newConfig.CustomTracking = {};
      if (!newConfig.CustomTracking[modalCategory]) newConfig.CustomTracking[modalCategory] = {};
      newConfig.CustomTracking[modalCategory][newEntry.name] = filteredBlueprints;
      return newConfig;
    });

    setShowAddModal(false);
    setExpandedEntries(prev => ({ ...prev, [`${modalCategory}-${newEntry.name}`]: true }));
    toast.success(t('tracking.entryAdded'));
  };

  const addBlueprintToEntry = (categoryId, entryName) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      if (!newConfig.CustomTracking[categoryId][entryName]) {
        newConfig.CustomTracking[categoryId][entryName] = [];
      }
      newConfig.CustomTracking[categoryId][entryName].push('');
      return newConfig;
    });
  };

  const updateBlueprint = (categoryId, entryName, index, value) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig.CustomTracking[categoryId][entryName][index] = value;
      return newConfig;
    });
  };

  const deleteBlueprint = (categoryId, entryName, index) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig.CustomTracking[categoryId][entryName].splice(index, 1);
      return newConfig;
    });
  };

  const deleteEntry = (categoryId, entryName) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      delete newConfig.CustomTracking[categoryId][entryName];
      return newConfig;
    });
    toast.success(t('tracking.entryDeleted'));
  };

  const toggleEntry = (key) => {
    setExpandedEntries(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const renderBlueprintCard = (blueprint, categoryId, entryName, index, type) => {
    const displayName = extractNameFromBlueprint(blueprint);
    const isDino = type === 'dino';
    
    const found = isDino 
      ? DINOS.find(d => blueprint.includes(d.blueprintId))
      : ITEMS.find(i => blueprint.includes(i.blueprintId));

    return (
      <div 
        key={index}
        className="group relative flex items-center gap-3 p-2 rounded-lg border border-border bg-card hover:border-primary/50 transition-all"
      >
        <div className="w-8 h-8 rounded bg-accent/30 flex items-center justify-center flex-shrink-0">
          {isDino ? (
            <Bug className="w-4 h-4 text-primary" />
          ) : (
            <Package className="w-4 h-4 text-primary" />
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium truncate">
            {found?.name || displayName}
          </div>
          <div className="text-xs text-muted-foreground truncate font-mono">
            {blueprint ? blueprint.substring(0, 35) + '...' : t('common.empty')}
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive"
          onClick={() => deleteBlueprint(categoryId, entryName, index)}
        >
          <Trash2 className="w-3 h-3" />
        </Button>
      </div>
    );
  };

  const renderCustomTracking = () => {
    const entries = config.CustomTracking?.[activeCategory] || {};
    const currentCategory = trackingCategories.find(c => c.id === activeCategory);
    const currentType = currentCategory?.type || 'dino';

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {trackingCategories.map((cat) => {
            const Icon = cat.icon;
            const count = Object.keys(config.CustomTracking?.[cat.id] || {}).length;
            
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`p-3 rounded-lg border transition-colors text-left flex items-start gap-3 ${
                  activeCategory === cat.id
                    ? 'border-primary bg-primary/10'
                    : 'border-border bg-card hover:border-primary/50'
                }`}
              >
                <Icon className={`w-5 h-5 mt-0.5 ${activeCategory === cat.id ? 'text-primary' : 'text-muted-foreground'}`} />
                <div>
                  <h3 className="font-medium text-sm">{cat.name}</h3>
                  <span className="text-xs text-muted-foreground">{count} {t('tracking.entry')}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">{currentCategory?.name}</h2>
            <Button 
              onClick={() => openAddEntryModal(activeCategory)} 
              size="sm"
              data-testid={`add-entry-${activeCategory}-btn`}
            >
              <Plus className="w-4 h-4 mr-2" />
              {t('tracking.addEntry')}
            </Button>
          </div>

          {Object.keys(entries).length === 0 ? (
            <div className="text-center py-12 text-muted-foreground border border-dashed border-border rounded-lg">
              <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>{t('tracking.noEntries')}</p>
              <p className="text-sm">{t('tracking.noEntriesDesc')}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {Object.entries(entries).map(([entryName, blueprints]) => {
                const key = `${activeCategory}-${entryName}`;
                const isExpanded = expandedEntries[key] !== false;

                return (
                  <Collapsible
                    key={entryName}
                    open={isExpanded}
                    onOpenChange={() => toggleEntry(key)}
                    className="rounded-lg border border-border bg-surface overflow-hidden"
                  >
                    <CollapsibleTrigger asChild>
                      <div className="flex items-center justify-between p-3 cursor-pointer hover:bg-accent/10 transition-colors">
                        <div className="flex items-center gap-3">
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4 text-muted-foreground" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-muted-foreground" />
                          )}
                          <h3 className="font-medium text-primary">{entryName}</h3>
                          <span className="text-xs text-muted-foreground bg-accent/30 px-2 py-0.5 rounded">
                            {blueprints.length} {t('tracking.blueprint')}
                          </span>
                        </div>

                        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 w-7 p-0"
                            onClick={() => addBlueprintToEntry(activeCategory, entryName)}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 w-7 p-0 text-destructive hover:text-destructive"
                            onClick={() => deleteEntry(activeCategory, entryName)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                      <div className="p-3 pt-0 space-y-3">
                        {blueprints.length === 0 ? (
                          <p className="text-sm text-muted-foreground text-center py-4">
                            {t('tracking.noBlueprints')}
                          </p>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {blueprints.map((bp, index) => 
                              renderBlueprintCard(bp, activeCategory, entryName, index, currentType)
                            )}
                          </div>
                        )}
                        
                        <div className="pt-2 border-t border-border">
                          <BlueprintSelector
                            value=""
                            onChange={(value) => {
                              if (value) {
                                setConfig(prev => {
                                  const newConfig = { ...prev };
                                  newConfig.CustomTracking[activeCategory][entryName].push(value);
                                  return newConfig;
                                });
                              }
                            }}
                            type={currentType}
                            showPreview={false}
                            placeholder={t('tracking.addNewBlueprint')}
                          />
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderSimpleList = (listKey, title, type = 'dino') => {
    const items = config[listKey] || [];

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">{title}</h2>
          <Button
            size="sm"
            onClick={() => {
              setConfig(prev => ({
                ...prev,
                [listKey]: [...(prev[listKey] || []), '']
              }));
            }}
          >
            <Plus className="w-4 h-4 mr-2" />
            {t('common.add')}
          </Button>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground border border-dashed border-border rounded-lg">
            <p>{t('tracking.listEmpty')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {items.map((item, index) => {
              const displayName = extractNameFromBlueprint(item);
              const found = type === 'dino'
                ? DINOS.find(d => item.includes(d.blueprintId))
                : ITEMS.find(i => item.includes(i.blueprintId));

              return (
                <div 
                  key={index}
                  className="group flex items-center gap-3 p-3 rounded-lg border border-border bg-card"
                >
                  <div className="w-8 h-8 rounded bg-accent/30 flex items-center justify-center">
                    {type === 'dino' ? (
                      <Bug className="w-4 h-4 text-primary" />
                    ) : (
                      <Package className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">
                      {found?.name || displayName}
                    </div>
                    <div className="text-xs text-muted-foreground truncate font-mono">
                      {item || t('common.empty')}
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 opacity-0 group-hover:opacity-100 text-destructive hover:text-destructive"
                    onClick={() => {
                      setConfig(prev => {
                        const newConfig = { ...prev };
                        newConfig[listKey].splice(index, 1);
                        return newConfig;
                      });
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              );
            })}
          </div>
        )}

        <div className="pt-4 border-t border-border">
          <BlueprintSelector
            value=""
            onChange={(value) => {
              if (value) {
                setConfig(prev => ({
                  ...prev,
                  [listKey]: [...(prev[listKey] || []), value]
                }));
              }
            }}
            type={type}
            showPreview={false}
            placeholder={t('wiki.searchPlaceholder')}
          />
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="p-6 md:p-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('tracking.title')}</h1>
          <p className="text-sm text-muted-foreground mt-1">{t('tracking.subtitle')}</p>
        </div>

        <Tabs defaultValue="custom" className="w-full">
          <TabsList className="flex flex-wrap h-auto gap-1">
            <TabsTrigger value="custom">{t('tracking.customTracking')}</TabsTrigger>
            <TabsTrigger value="boss">{t('tracking.bossDinos')}</TabsTrigger>
            <TabsTrigger value="tamed">{t('tracking.tamedIgnore')}</TabsTrigger>
            <TabsTrigger value="harvest">{t('tracking.harvestIgnore')}</TabsTrigger>
            <TabsTrigger value="wildkill">{t('tracking.wildKillIgnore')}</TabsTrigger>
            <TabsTrigger value="killlevel">{t('tracking.killLevelIgnore')}</TabsTrigger>
            <TabsTrigger value="tamelevel">{t('tracking.tameLevelIgnore')}</TabsTrigger>
          </TabsList>

          <TabsContent value="custom" className="mt-6">
            {renderCustomTracking()}
          </TabsContent>

          <TabsContent value="boss" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('BossDinos', t('tracking.bossDinos'), 'dino')}
          </TabsContent>

          <TabsContent value="tamed" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('TamedDinosIgnoreList', t('tracking.tamedIgnore'), 'dino')}
          </TabsContent>

          <TabsContent value="harvest" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('HarvestDinosIgnoreList', t('tracking.harvestIgnore'), 'dino')}
          </TabsContent>

          <TabsContent value="wildkill" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('WildDinosKillIgnoreList', t('tracking.wildKillIgnore'), 'dino')}
          </TabsContent>

          <TabsContent value="killlevel" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('KillingMinimumLevelIngoreList', t('tracking.killLevelIgnore'), 'dino')}
          </TabsContent>

          <TabsContent value="tamelevel" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('TamingMinimumLevelIngoreList', t('tracking.tameLevelIgnore'), 'dino')}
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {t('tracking.addEntry')} - {trackingCategories.find(c => c.id === modalCategory)?.name}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label>{t('tracking.entryName')}</Label>
              <Input
                value={newEntry.name}
                onChange={(e) => setNewEntry({ ...newEntry, name: e.target.value })}
                placeholder={t('tracking.entryNamePlaceholder')}
                data-testid="new-entry-name-input"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>{t('tracking.blueprintPaths')}</Label>
                <Button onClick={addBlueprintToNewEntry} size="sm" variant="outline">
                  <Plus className="w-4 h-4 mr-2" />
                  {t('tracking.addBlueprintPath')}
                </Button>
              </div>

              <div className="space-y-3">
                {newEntry.blueprints.map((bp, index) => (
                  <div key={index} className="flex gap-2">
                    <BlueprintSelector
                      value={bp}
                      onChange={(value) => updateNewEntryBlueprint(index, value)}
                      type={trackingCategories.find(c => c.id === modalCategory)?.type}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteNewEntryBlueprint(index)}
                      disabled={newEntry.blueprints.length === 1}
                      className="flex-shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-4 border-t border-border">
              <Button variant="outline" onClick={() => setShowAddModal(false)}>
                {t('common.cancel')}
              </Button>
              <Button onClick={saveNewEntry} data-testid="save-entry-btn">
                {t('common.save')}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Tracking;
