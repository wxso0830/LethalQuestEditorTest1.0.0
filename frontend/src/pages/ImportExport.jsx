import React, { useState } from 'react';
import { Upload, Download, FileJson, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';

const ImportExport = () => {
  const [jsonData, setJsonData] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchConfig = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/config`);
      setJsonData(JSON.stringify(response.data.data || {}, null, 2));
      toast.success('Config loaded');
    } catch (error) {
      toast.error('Failed to load config');
    } finally {
      setLoading(false);
    }
  };

  const importConfig = async () => {
    try {
      const parsed = JSON.parse(jsonData);
      await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/config`, parsed);
      toast.success('Config imported successfully');
    } catch (error) {
      toast.error('Invalid JSON or import failed');
    }
  };

  const exportConfig = () => {
    try {
      const blob = new Blob([jsonData], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `config_${Date.now()}.json`;
      a.click();
      toast.success('Config exported');
    } catch (error) {
      toast.error('Export failed');
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setJsonData(e.target.result);
        toast.success('File loaded');
      };
      reader.readAsText(file);
    }
  };

  const syncWikiData = async () => {
    try {
      setLoading(true);
      const response = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/wiki/sync`);
      toast.success(`Synced: ${response.data.counts.creatures} creatures, ${response.data.counts.items} items`);
    } catch (error) {
      toast.error('Wiki sync failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Import / Export</h1>
        <p className="text-sm text-muted-foreground mt-2">Manage configuration files</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
          <h2 className="text-2xl font-semibold">Quick Actions</h2>
          
          <Button
            onClick={fetchConfig}
            disabled={loading}
            className="w-full"
            data-testid="load-config-btn"
          >
            <FileJson className="w-4 h-4 mr-2" />
            Load Current Config
          </Button>

          <Button
            onClick={importConfig}
            disabled={!jsonData}
            className="w-full"
            data-testid="import-config-btn"
          >
            <Upload className="w-4 h-4 mr-2" />
            Import Config
          </Button>

          <Button
            onClick={exportConfig}
            disabled={!jsonData}
            className="w-full"
            data-testid="export-config-btn"
          >
            <Download className="w-4 h-4 mr-2" />
            Export Config
          </Button>

          <div>
            <label
              htmlFor="file-upload"
              className="flex items-center justify-center gap-2 w-full px-4 py-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-md cursor-pointer transition-colors"
            >
              <Upload className="w-4 h-4" />
              Upload JSON File
            </label>
            <input
              id="file-upload"
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="hidden"
              data-testid="file-upload-input"
            />
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
          <h2 className="text-2xl font-semibold">Wiki Data</h2>
          
          <p className="text-sm text-muted-foreground">
            Sync blueprint data from Ark Wiki to enable autocomplete features.
          </p>

          <Button
            onClick={syncWikiData}
            disabled={loading}
            className="w-full"
            data-testid="sync-wiki-btn"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Sync Wiki Data
          </Button>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
        <h2 className="text-2xl font-semibold">JSON Editor</h2>
        <Textarea
          value={jsonData}
          onChange={(e) => setJsonData(e.target.value)}
          placeholder="Paste your config JSON here or load from file..."
          className="font-mono text-xs min-h-[400px]"
          data-testid="json-editor"
        />
      </div>
    </div>
  );
};

export default ImportExport;