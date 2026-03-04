import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { 
  Home, Settings, Gift, Target, Activity, MessageSquare, 
  Database, Upload, Moon, Sun, Menu, X, Save, Check 
} from 'lucide-react';
import { Toaster, toast } from './components/ui/sonner';
import { Switch } from './components/ui/switch';
import { Label } from './components/ui/label';
import { Button } from './components/ui/button';
import axios from 'axios';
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

const App = () => {
  const [theme, setTheme] = useState('dark');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [autoSave, setAutoSave] = useState(false);
  const [config, setConfig] = useState({});
  const [lastSaved, setLastSaved] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    
    const savedAutoSave = localStorage.getItem('autoSave') === 'true';
    setAutoSave(savedAutoSave);
    
    fetchConfig();
  }, []);

  useEffect(() => {
    if (autoSave) {
      const interval = setInterval(() => {
        saveConfig();
      }, 10000);
      return () => clearInterval(interval);
    }
  }, [autoSave, config]);

  const fetchConfig = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/config`);
      setConfig(response.data.data || {});
    } catch (error) {
      console.error('Error fetching config:', error);
    }
  };

  const saveConfig = async () => {
    try {
      setSaving(true);
      await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/config`, config);
      setLastSaved(new Date());
      toast.success('Configuration saved');
    } catch (error) {
      toast.error('Failed to save configuration');
    } finally {
      setSaving(false);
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
    { name: 'Dashboard', path: '/', icon: Home },
    { name: 'General', path: '/general', icon: Settings },
    { name: 'Rewards', path: '/rewards', icon: Gift },
    { name: 'Quests', path: '/quests', icon: Target },
    { name: 'Tracking', path: '/tracking', icon: Activity },
    { name: 'Messages', path: '/messages', icon: MessageSquare },
    { name: 'Settings', path: '/settings', icon: Database },
    { name: 'Import/Export', path: '/import-export', icon: Upload },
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
                  data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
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
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              data-testid="sidebar-toggle"
              className="p-2 hover:bg-accent rounded-md transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-4">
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
                disabled={saving}
                data-testid="global-save-btn"
              >
                <Save className="w-4 h-4 mr-2" />
                Save
              </Button>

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
              <Route path="/" element={<Dashboard />} />
              <Route path="/general" element={<GeneralSettings />} />
              <Route path="/rewards" element={<Rewards />} />
              <Route path="/quests" element={<Quests />} />
              <Route path="/tracking" element={<Tracking />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/import-export" element={<ImportExport />} />
            </Routes>
          </main>

          {/* Auto Save Indicator - Fixed Bottom Right (Small Badge) */}
          {autoSave && (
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
        </div>
      </div>
    </Router>
  );
};

export default App;