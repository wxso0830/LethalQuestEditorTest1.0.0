import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { 
  Home, Settings, Gift, Target, Activity, MessageSquare, 
  Database, Upload, Moon, Sun, Menu, X, Save, Check, FolderOpen, FileText 
} from 'lucide-react';
import { Toaster, toast } from './components/ui/sonner';
import { Switch } from './components/ui/switch';
import { Label } from './components/ui/label';
import { Button } from './components/ui/button';
import './App.css';

// Pages
import Dashboard from './pages/Dashboard';
import GeneralSettings from './pages/GeneralSettings';
import Rewards from './pages/Rewards';
import Quests from './pages/Quests';
import Tracking from './pages/Tracking';
import Messages from './pages/Messages';
import SettingsPage from './pages/SettingsPage';
import ImportExport from './pages/ImportExport';

// Check if running in Electron
const isElectron = window.electronAPI !== undefined;

const App = () => {
  const [theme, setTheme] = useState('dark');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [autoSave, setAutoSave] = useState(false);
  const [config, setConfig] = useState({});
  const [lastSaved, setLastSaved] = useState(null);
  const [saving, setSaving] = useState(false);
  const [currentFilePath, setCurrentFilePath] = useState(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    
    const savedAutoSave = localStorage.getItem('autoSave') === 'true';
    setAutoSave(savedAutoSave);
  }, []);

  useEffect(() => {
    if (autoSave && isElectron) {
      const interval = setInterval(() => {
        saveConfig();
      }, 10000);
      return () => clearInterval(interval);
    }
  }, [autoSave, config]);

  const openConfigFile = async () => {
    if (!isElectron) {
      toast.error('File operations only available in desktop app');
      return;
    }

    try {
      const result = await window.electronAPI.openConfig();
      if (result.success) {
        setConfig(result.data);
        setCurrentFilePath(result.path);
        toast.success(`Opened: ${result.path}`);
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      toast.error('Failed to open file');
    }
  };

  const saveConfig = async () => {
    if (!isElectron) {
      toast.error('Save only available in desktop app');
      return;
    }

    try {
      setSaving(true);
      const result = await window.electronAPI.saveConfig(config);
      if (result.success) {
        setLastSaved(new Date());
        setCurrentFilePath(result.path);
        toast.success('Configuration saved');
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      toast.error('Failed to save configuration');
    } finally {
      setSaving(false);
    }
  };

  const saveConfigAs = async () => {
    if (!isElectron) {
      toast.error('Save only available in desktop app');
      return;
    }

    try {
      setSaving(true);
      const result = await window.electronAPI.saveConfigAs(config);
      if (result.success) {
        setLastSaved(new Date());
        setCurrentFilePath(result.path);
        toast.success('Configuration saved');
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      toast.error('Failed to save configuration');
    } finally {
      setSaving(false);
    }
  };

  const newConfig = async () => {
    if (!isElectron) return;
    
    const result = await window.electronAPI.newConfig();
    if (result.success) {
      setConfig({});
      setCurrentFilePath(null);
      toast.success('New configuration created');
    }
  };

  const toggleAutoSave = () => {
    const newValue = !autoSave;
    setAutoSave(newValue);
    localStorage.setItem('autoSave', newValue.toString());
    toast.success(newValue ? 'Auto-save enabled' : 'Auto-save disabled');
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const navigation = [
    { name: 'Dashboard', path: '/', icon: Home, requiresConfig: true },
    { name: 'General', path: '/general', icon: Settings, requiresConfig: true },
    { name: 'Rewards', path: '/rewards', icon: Gift, requiresConfig: true },
    { name: 'Quests', path: '/quests', icon: Target, requiresConfig: true },
    { name: 'Tracking', path: '/tracking', icon: Activity, requiresConfig: true },
    { name: 'Messages', path: '/messages', icon: MessageSquare, requiresConfig: true },
    { name: 'Settings', path: '/settings', icon: Database, requiresConfig: true },
    { name: 'Import/Export', path: '/import-export', icon: Upload, requiresConfig: false },
  ];

  return (
    <Router>
      <div className="flex h-screen bg-background text-foreground">
        <Toaster position="top-right" />
        
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 bg-surface border-r border-border flex-shrink-0 overflow-hidden`}>
          <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-center">
                <div className="text-6xl font-bold text-primary" style={{ fontFamily: 'Arial, sans-serif' }}>
                  𝙻𝙶 ✦
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  data-testid={`nav-${item.name.toLowerCase().replace(/\\s+/g, '-')}`}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary/10 text-primary hover:bg-primary/20'
                        : 'hover:bg-accent hover:text-accent-foreground'
                    }`
                  }
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </NavLink>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          {/* Header */}
          <header className="h-16 border-b border-border bg-surface flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                data-testid="sidebar-toggle"
                className="p-2 hover:bg-accent rounded-md transition-colors"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              {isElectron && (
                <div className="flex items-center gap-2 border-l border-border pl-4">
                  <Button onClick={newConfig} variant="ghost" size="sm">
                    <FileText className="w-4 h-4 mr-2" />
                    New
                  </Button>
                  <Button onClick={openConfigFile} variant="ghost" size="sm">
                    <FolderOpen className="w-4 h-4 mr-2" />
                    Open
                  </Button>
                  <Button onClick={saveConfigAs} variant="ghost" size="sm">
                    Save As
                  </Button>
                </div>
              )}

              {currentFilePath && (
                <span className="text-xs text-muted-foreground truncate max-w-md">
                  {currentFilePath}
                </span>
              )}
            </div>

            <div className="flex items-center gap-4">
              {isElectron && (
                <>
                  <div className="flex items-center gap-2">
                    <Switch
                      id="auto-save"
                      checked={autoSave}
                      onCheckedChange={toggleAutoSave}
                    />
                    <Label htmlFor="auto-save" className="text-sm cursor-pointer">
                      Auto Save
                    </Label>
                  </div>

                  <Button
                    onClick={saveConfig}
                    variant="default"
                    size="sm"
                    disabled={saving || !currentFilePath}
                    data-testid="global-save-btn"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                </>
              )}

              <button
                onClick={toggleTheme}
                data-testid="theme-toggle"
                className="p-2 hover:bg-accent rounded-md transition-colors"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard config={config} />} />
              <Route path="/general" element={<GeneralSettings config={config} setConfig={setConfig} />} />
              <Route path="/rewards" element={<Rewards config={config} setConfig={setConfig} />} />
              <Route path="/quests" element={<Quests config={config} setConfig={setConfig} />} />
              <Route path="/tracking" element={<Tracking config={config} setConfig={setConfig} />} />
              <Route path="/messages" element={<Messages config={config} setConfig={setConfig} />} />
              <Route path="/settings" element={<SettingsPage config={config} setConfig={setConfig} />} />
              <Route path="/import-export" element={<ImportExport config={config} setConfig={setConfig} />} />
            </Routes>
          </main>

          {/* Auto Save Indicator - Fixed Bottom Right (Small Badge) */}
          {autoSave && isElectron && (
            <div className="fixed bottom-4 right-4 z-50">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-surface border border-border shadow-lg text-xs">
                {saving ? (
                  <>
                    <div className="w-3 h-3 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    <span className="text-muted-foreground">Saving...</span>
                  </>
                ) : lastSaved ? (
                  <>
                    <Check className="w-3 h-3 text-status-success" />
                    <span className="text-muted-foreground">Saved {lastSaved.toLocaleTimeString()}</span>
                  </>
                ) : (
                  <span className="text-muted-foreground">Auto-save active</span>
                )}
              </div>
            </div>
          )}

          {/* No File Open Warning */}
          {isElectron && !currentFilePath && (
            <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 flex items-center justify-center">
              <div className="max-w-md p-8 rounded-xl border border-border bg-surface shadow-2xl text-center space-y-4">
                <FolderOpen className="w-16 h-16 text-primary mx-auto" />
                <h2 className="text-2xl font-bold">Welcome to Lethal Quests Editor</h2>
                <p className="text-muted-foreground">
                  Open an existing config.json file or create a new one to get started.
                </p>
                <div className="flex gap-3 justify-center pt-4">
                  <Button onClick={newConfig} size="lg">
                    <FileText className="w-5 h-5 mr-2" />
                    New Config
                  </Button>
                  <Button onClick={openConfigFile} variant="outline" size="lg">
                    <FolderOpen className="w-5 h-5 mr-2" />
                    Open Config
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Router>
  );
};

export default App;
