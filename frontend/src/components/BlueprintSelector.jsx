import React, { useState } from 'react';
import { Search, X, Package, Bug } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import WikiBrowser from './WikiBrowser';
import { extractNameFromBlueprint, getImageForBlueprint, DINOS, ITEMS } from '../data/arkData';

const BlueprintSelector = ({ 
  value, 
  onChange, 
  type = 'all', // 'dino', 'item', 'all'
  placeholder = 'Blueprint path girin veya wiki\'den seçin...',
  showPreview = true
}) => {
  const [showWiki, setShowWiki] = useState(false);

  // Blueprint'ten bilgi çıkar
  const getDisplayInfo = (blueprint) => {
    if (!blueprint) return null;
    
    // Random tier referansı mı kontrol et
    if (blueprint.includes(':')) {
      const [pool, tier] = blueprint.split(':');
      return {
        name: `${pool} - ${tier}`,
        isReference: true,
        icon: 'random'
      };
    }

    // Dino mu item mı kontrol et
    const dino = DINOS.find(d => blueprint.includes(d.blueprintId));
    if (dino) {
      return {
        name: dino.name,
        category: dino.category,
        isDino: true,
        image: dino.image
      };
    }

    const item = ITEMS.find(i => blueprint.includes(i.blueprintId));
    if (item) {
      return {
        name: item.name,
        category: item.category,
        isDino: false,
        image: item.image
      };
    }

    // Bilinmeyen blueprint
    return {
      name: extractNameFromBlueprint(blueprint),
      unknown: true
    };
  };

  const displayInfo = value ? getDisplayInfo(value) : null;

  return (
    <div className="flex-1 space-y-2">
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Input
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="font-mono text-xs pr-8"
            data-testid="blueprint-input"
          />
          {value && (
            <button
              onClick={() => onChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => setShowWiki(true)}
          className="gap-2 whitespace-nowrap"
          data-testid="open-wiki-btn"
        >
          <Search className="w-4 h-4" />
          Wiki
        </Button>
      </div>

      {/* Preview */}
      {showPreview && displayInfo && (
        <div className="flex items-center gap-2 p-2 rounded-md bg-accent/20 border border-border">
          <div className="w-8 h-8 rounded bg-accent/30 flex items-center justify-center flex-shrink-0">
            {displayInfo.isReference ? (
              <span className="text-xs font-bold text-primary">R</span>
            ) : displayInfo.isDino ? (
              <Bug className="w-4 h-4 text-primary" />
            ) : (
              <Package className="w-4 h-4 text-primary" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">{displayInfo.name}</div>
            {displayInfo.category && (
              <div className="text-xs text-muted-foreground capitalize">{displayInfo.category}</div>
            )}
            {displayInfo.isReference && (
              <div className="text-xs text-muted-foreground">Random pool referansı</div>
            )}
            {displayInfo.unknown && (
              <div className="text-xs text-muted-foreground">Manuel giriş</div>
            )}
          </div>
        </div>
      )}

      <WikiBrowser
        open={showWiki}
        onOpenChange={setShowWiki}
        onSelect={onChange}
        type={type}
        title={type === 'dino' ? 'Dino Seç' : type === 'item' ? 'Item Seç' : 'Wiki Browser'}
      />
    </div>
  );
};

export default BlueprintSelector;
