import React, { useState, useEffect } from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './ui/command';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Input } from './ui/input';
import axios from 'axios';

const BlueprintSelector = ({ value, onChange, type = 'dino', placeholder = 'Select blueprint...' }) => {
  const [open, setOpen] = useState(false);
  const [blueprints, setBlueprints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [manualInput, setManualInput] = useState(value || '');

  useEffect(() => {
    fetchBlueprints();
  }, [type]);

  useEffect(() => {
    setManualInput(value || '');
  }, [value]);

  const fetchBlueprints = async () => {
    try {
      setLoading(true);
      let endpoint = '/api/wiki/creatures';
      if (type === 'item') endpoint = '/api/wiki/items';
      if (type === 'structure') endpoint = '/api/wiki/structures';

      const response = await axios.get(`${process.env.REACT_APP_BACKEND_URL}${endpoint}`);
      const data = response.data[type === 'dino' ? 'creatures' : type === 'item' ? 'items' : 'structures'] || [];
      setBlueprints(data);
    } catch (error) {
      console.error('Error fetching blueprints:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleManualChange = (e) => {
    const newValue = e.target.value;
    setManualInput(newValue);
    onChange(newValue);
  };

  const selectedBlueprint = blueprints.find((bp) => bp.blueprint_path === value);

  return (
    <div className="flex gap-2">
      {/* Manual Input */}
      <Input
        value={manualInput}
        onChange={handleManualChange}
        placeholder="Paste blueprint path or entity ID..."
        className="flex-1 font-mono text-xs"
        data-testid="blueprint-manual-input"
      />

      {/* Selector Dropdown */}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-[200px] justify-between"
            data-testid="blueprint-selector"
          >
            <span className="truncate">Browse...</span>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[600px] p-0">
          <Command>
            <CommandInput placeholder={`Search ${type}s...`} />
            <CommandList>
              <CommandEmpty>
                {loading ? 'Loading...' : 'No results found.'}
              </CommandEmpty>
              <CommandGroup>
                {blueprints.map((bp) => (
                  <CommandItem
                    key={bp.blueprint_path}
                    value={bp.name}
                    onSelect={() => {
                      onChange(bp.blueprint_path);
                      setManualInput(bp.blueprint_path);
                      setOpen(false);
                    }}
                  >
                    <Check
                      className={cn(
                        'mr-2 h-4 w-4',
                        value === bp.blueprint_path ? 'opacity-100' : 'opacity-0'
                      )}
                    />
                    <div className="flex flex-col">
                      <span className="font-medium">{bp.name}</span>
                      <span className="text-xs text-muted-foreground font-mono truncate">
                        {bp.blueprint_path}
                      </span>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default BlueprintSelector;