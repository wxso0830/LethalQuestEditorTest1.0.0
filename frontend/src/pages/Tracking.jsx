import React, { useState } from 'react';
import { Plus, Trash2, Edit2, ChevronDown, ChevronRight, Package, Bug, Target, Crosshair } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../components/ui/collapsible';
import BlueprintSelector from '../components/BlueprintSelector';
import { extractNameFromBlueprint, DINOS, ITEMS } from '../data/arkData';

const Tracking = ({ config, setConfig }) => {
  const [activeCategory, setActiveCategory] = useState('DinoKills');
  const [showAddModal, setShowAddModal] = useState(false);
  const [modalCategory, setModalCategory] = useState('DinoKills');
  const [newEntry, setNewEntry] = useState({ name: '', blueprints: [''] });
  const [expandedEntries, setExpandedEntries] = useState({});

  const trackingCategories = [
    { id: 'DinoKills', name: 'Dino Öldürme', type: 'dino', icon: Crosshair },
    { id: 'DinoTaming', name: 'Dino Evcilleştirme', type: 'dino', icon: Bug },
    { id: 'ResourceGathering', name: 'Kaynak Toplama', type: 'item', icon: Package },
    { id: 'Crafted', name: 'Üretim', type: 'item', icon: Target },
    { id: 'AutoBases', name: 'Auto Bases', type: 'structure', icon: Target },
    { id: 'ServerEvents', name: 'Server Events', type: 'custom', icon: Target },
    { id: 'StructuresDestroyed', name: 'Yapı Yıkım', type: 'structure', icon: Target },
    { id: 'KillsByWeaponTypeDistance', name: 'Silah Mesafe Kill', type: 'custom', icon: Crosshair }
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
      toast.error('Entry ismi gerekli');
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
    toast.success('Entry eklendi');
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
    toast.success('Entry silindi');
  };

  const toggleEntry = (key) => {
    setExpandedEntries(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Blueprint kartı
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
            {blueprint ? blueprint.substring(0, 35) + '...' : 'Boş'}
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
        {/* Kategori seçimi */}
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
                  <span className="text-xs text-muted-foreground">{count} entry</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Entry listesi */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">{currentCategory?.name}</h2>
            <Button 
              onClick={() => openAddEntryModal(activeCategory)} 
              size="sm"
              data-testid={`add-entry-${activeCategory}-btn`}
            >
              <Plus className="w-4 h-4 mr-2" />
              Entry Ekle
            </Button>
          </div>

          {Object.keys(entries).length === 0 ? (
            <div className="text-center py-12 text-muted-foreground border border-dashed border-border rounded-lg">
              <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Henüz entry yok</p>
              <p className="text-sm">Entry ekleyerek başlayın</p>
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
                            {blueprints.length} blueprint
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
                            Blueprint yok
                          </p>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {blueprints.map((bp, index) => 
                              renderBlueprintCard(bp, activeCategory, entryName, index, currentType)
                            )}
                          </div>
                        )}
                        
                        {/* Yeni blueprint ekleme */}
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
                            placeholder="Yeni blueprint ekle..."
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
            Ekle
          </Button>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground border border-dashed border-border rounded-lg">
            <p>Liste boş</p>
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
                      {item || 'Boş'}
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

        {/* Yeni item ekle */}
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
            placeholder="Wiki'den seç veya manuel gir..."
          />
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="p-6 md:p-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tracking</h1>
          <p className="text-sm text-muted-foreground mt-1">Özel takip konfigürasyonu</p>
        </div>

        <Tabs defaultValue="custom" className="w-full">
          <TabsList className="flex flex-wrap h-auto gap-1">
            <TabsTrigger value="custom">Custom Tracking</TabsTrigger>
            <TabsTrigger value="boss">Boss Dinolar</TabsTrigger>
            <TabsTrigger value="tamed">Tamed Ignore</TabsTrigger>
            <TabsTrigger value="harvest">Harvest Ignore</TabsTrigger>
            <TabsTrigger value="wildkill">Wild Kill Ignore</TabsTrigger>
            <TabsTrigger value="killlevel">Kill Level Ignore</TabsTrigger>
            <TabsTrigger value="tamelevel">Tame Level Ignore</TabsTrigger>
          </TabsList>

          <TabsContent value="custom" className="mt-6">
            {renderCustomTracking()}
          </TabsContent>

          <TabsContent value="boss" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('BossDinos', 'Boss Dinolar', 'dino')}
          </TabsContent>

          <TabsContent value="tamed" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('TamedDinosIgnoreList', 'Tamed Dinos Ignore List', 'dino')}
          </TabsContent>

          <TabsContent value="harvest" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('HarvestDinosIgnoreList', 'Harvest Dinos Ignore List', 'dino')}
          </TabsContent>

          <TabsContent value="wildkill" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('WildDinosKillIgnoreList', 'Wild Kill Ignore List', 'dino')}
          </TabsContent>

          <TabsContent value="killlevel" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('KillingMinimumLevelIngoreList', 'Kill Level Ignore List', 'dino')}
          </TabsContent>

          <TabsContent value="tamelevel" className="mt-6 rounded-xl border border-border bg-surface p-6">
            {renderSimpleList('TamingMinimumLevelIngoreList', 'Tame Level Ignore List', 'dino')}
          </TabsContent>
        </Tabs>
      </div>

      {/* Add Entry Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              Entry Ekle - {trackingCategories.find(c => c.id === modalCategory)?.name}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Entry İsmi</Label>
              <Input
                value={newEntry.name}
                onChange={(e) => setNewEntry({ ...newEntry, name: e.target.value })}
                placeholder="örn: RexKill, AlphaRaptor, MetalGathering..."
                data-testid="new-entry-name-input"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Blueprint Path'ler</Label>
                <Button onClick={addBlueprintToNewEntry} size="sm" variant="outline">
                  <Plus className="w-4 h-4 mr-2" />
                  Blueprint Ekle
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
                İptal
              </Button>
              <Button onClick={saveNewEntry} data-testid="save-entry-btn">
                Kaydet
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Tracking;
