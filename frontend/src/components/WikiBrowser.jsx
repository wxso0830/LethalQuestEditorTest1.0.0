import React, { useState, useMemo } from 'react';
import { Search, X, ChevronDown, ChevronRight, Package, Bug } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { DINOS, ITEMS, CATEGORIES, extractNameFromBlueprint } from '../data/arkData';

const WikiBrowser = ({ 
  open, 
  onOpenChange, 
  onSelect, 
  type = 'all', // 'dino', 'item', 'all'
  title = 'Wiki Browser'
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState(type === 'item' ? 'item' : 'dino');
  const [expandedCategories, setExpandedCategories] = useState({});

  // Filtreleme
  const filteredDinos = useMemo(() => {
    return DINOS.filter(dino => {
      const matchesSearch = searchQuery === '' || 
        dino.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dino.blueprint.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || dino.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const filteredItems = useMemo(() => {
    return ITEMS.filter(item => {
      const matchesSearch = searchQuery === '' || 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.blueprint.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Kategorilere göre grupla
  const groupedDinos = useMemo(() => {
    const groups = {};
    filteredDinos.forEach(dino => {
      if (!groups[dino.category]) groups[dino.category] = [];
      groups[dino.category].push(dino);
    });
    return groups;
  }, [filteredDinos]);

  const groupedItems = useMemo(() => {
    const groups = {};
    filteredItems.forEach(item => {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    });
    return groups;
  }, [filteredItems]);

  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  const handleSelect = (item) => {
    onSelect(item.blueprint);
    onOpenChange(false);
    setSearchQuery('');
  };

  const getCategoryName = (categoryId, type) => {
    const categories = CATEGORIES[type] || [];
    const cat = categories.find(c => c.id === categoryId);
    return cat ? cat.name : categoryId;
  };

  const renderItem = (item, isDino = false) => (
    <button
      key={item.blueprintId}
      onClick={() => handleSelect(item)}
      className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-primary/10 transition-colors text-left group"
      data-testid={`wiki-item-${item.blueprintId}`}
    >
      <div className="w-10 h-10 rounded-md bg-accent/30 flex items-center justify-center flex-shrink-0 overflow-hidden">
        {isDino ? (
          <Bug className="w-5 h-5 text-primary" />
        ) : (
          <Package className="w-5 h-5 text-primary" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium text-sm truncate group-hover:text-primary transition-colors">
          {item.name}
        </div>
        <div className="text-xs text-muted-foreground truncate font-mono">
          {item.blueprint.substring(0, 50)}...
        </div>
      </div>
    </button>
  );

  const renderGroupedList = (groups, categories, isDino = false) => {
    const categoryIds = Object.keys(groups);
    
    if (categoryIds.length === 0) {
      return (
        <div className="text-center py-12 text-muted-foreground">
          <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Sonuç bulunamadı</p>
          <p className="text-sm">Farklı bir arama terimi deneyin</p>
        </div>
      );
    }

    // Kategorilere göre grupla ama flat liste göster (arama varsa)
    if (searchQuery) {
      const allItems = Object.values(groups).flat();
      return (
        <div className="space-y-1 p-2">
          {allItems.map(item => renderItem(item, isDino))}
        </div>
      );
    }

    // Kategorilere göre gruplu görünüm
    return (
      <div className="space-y-2 p-2">
        {categoryIds.map(categoryId => {
          const items = groups[categoryId];
          const isExpanded = expandedCategories[categoryId] !== false; // Default açık
          const categoryName = getCategoryName(categoryId, isDino ? 'dino' : 'item');

          return (
            <div key={categoryId} className="rounded-lg border border-border overflow-hidden">
              <button
                onClick={() => toggleCategory(categoryId)}
                className="w-full flex items-center justify-between p-3 bg-accent/20 hover:bg-accent/30 transition-colors"
              >
                <div className="flex items-center gap-2">
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                  <span className="font-medium">{categoryName}</span>
                </div>
                <span className="text-xs text-muted-foreground bg-background px-2 py-0.5 rounded">
                  {items.length}
                </span>
              </button>
              
              {isExpanded && (
                <div className="p-2 space-y-1 bg-card/50">
                  {items.map(item => renderItem(item, isDino))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh] flex flex-col p-0">
        <DialogHeader className="p-4 pb-0 flex-shrink-0">
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        <div className="px-4 py-2 flex-shrink-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Dino veya item ara..."
              className="pl-9 pr-9"
              data-testid="wiki-search-input"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {type === 'all' ? (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
            <TabsList className="mx-4 grid grid-cols-2">
              <TabsTrigger value="dino" className="gap-2">
                <Bug className="w-4 h-4" />
                Dinolar ({filteredDinos.length})
              </TabsTrigger>
              <TabsTrigger value="item" className="gap-2">
                <Package className="w-4 h-4" />
                Itemlar ({filteredItems.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="dino" className="flex-1 min-h-0 mt-2">
              <ScrollArea className="h-[50vh]">
                {renderGroupedList(groupedDinos, CATEGORIES.dino, true)}
              </ScrollArea>
            </TabsContent>

            <TabsContent value="item" className="flex-1 min-h-0 mt-2">
              <ScrollArea className="h-[50vh]">
                {renderGroupedList(groupedItems, CATEGORIES.item, false)}
              </ScrollArea>
            </TabsContent>
          </Tabs>
        ) : type === 'dino' ? (
          <ScrollArea className="flex-1 min-h-0">
            {renderGroupedList(groupedDinos, CATEGORIES.dino, true)}
          </ScrollArea>
        ) : (
          <ScrollArea className="flex-1 min-h-0">
            {renderGroupedList(groupedItems, CATEGORIES.item, false)}
          </ScrollArea>
        )}

        <div className="p-4 border-t border-border flex-shrink-0">
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              {type === 'all' 
                ? `${filteredDinos.length + filteredItems.length} sonuç`
                : type === 'dino' 
                  ? `${filteredDinos.length} dino`
                  : `${filteredItems.length} item`
              }
            </p>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Kapat
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WikiBrowser;
