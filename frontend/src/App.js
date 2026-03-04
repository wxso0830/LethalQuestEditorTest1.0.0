import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { 
  Home, Settings, Gift, Target, Activity, MessageSquare, 
  Database, Upload, Moon, Sun, Menu, X 
} from 'lucide-react';
import { Toaster } from './components/ui/sonner';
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

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
  }, []);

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
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                  LG
                </div>
                <div>
                  <h1 className="text-lg font-bold text-primary">Legendary Gaming</h1>
                  <p className="text-xs text-muted-foreground">Lethal Quests</p>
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
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="h-16 border-b border-border bg-surface flex items-center justify-between px-6">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              data-testid="sidebar-toggle"
              className="p-2 hover:bg-accent rounded-md transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              onClick={toggleTheme}
              data-testid="theme-toggle"
              className="p-2 hover:bg-accent rounded-md transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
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
        </div>
      </div>
    </Router>
  );
};

export default App;